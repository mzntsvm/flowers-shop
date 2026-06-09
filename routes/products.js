const router = require('express').Router();
const path = require('path');
const fs = require('fs');
const db = require('../db');
const upload = require('../middleware/upload');
const { requireAdmin } = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const { category_id, search, sort, limit = 100, offset = 0 } = req.query;

    let conditions = [];
    let params = [];
    let idx = 1;

    if (category_id) {
      conditions.push(`p.category_id = $${idx++}`);
      params.push(category_id);
    }
    if (search) {
      conditions.push(`(p.name ILIKE $${idx} OR p.description ILIKE $${idx})`);
      params.push(`%${search}%`);
      idx++;
    }

    const where = conditions.length ? 'WHERE ' + conditions.join(' AND ') : '';

    const sortMap = {
      price_asc:  'p.price ASC',
      price_desc: 'p.price DESC',
      name_asc:   'p.name ASC',
      name_desc:  'p.name DESC',
      newest:     'p.id DESC',
    };
    const orderBy = sortMap[sort] || 'p.id ASC';

    const query = `
      SELECT
        p.*,
        c.name AS category_name,
        COALESCE(
          json_agg(DISTINCT jsonb_build_object('id', f.id, 'name', f.name))
          FILTER (WHERE f.id IS NOT NULL), '[]'
        ) AS flowers
      FROM products p
      LEFT JOIN category c ON c.id = p.category_id
      LEFT JOIN product_flowers pf ON pf.products_id = p.id
      LEFT JOIN flowers f ON f.id = pf.flowers_id
      ${where}
      GROUP BY p.id, c.name
      ORDER BY ${orderBy}
      LIMIT $${idx} OFFSET $${idx + 1}
    `;
    params.push(parseInt(limit), parseInt(offset));

    const result = await db.query(query, params);

    const countResult = await db.query(
      `SELECT COUNT(DISTINCT p.id) FROM products p ${where}`,
      params.slice(0, -2)
    );

    res.json({
      success: true,
      data: result.rows,
      total: parseInt(countResult.rows[0].count),
      limit: parseInt(limit),
      offset: parseInt(offset)
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const result = await db.query(
      `SELECT p.*, c.name AS category_name
       FROM products p
       LEFT JOIN category c ON c.id = p.category_id
       WHERE p.id = $1`,
      [req.params.id]
    );
    if (!result.rows.length) {
      return res.status(404).json({ success: false, message: 'Товар не найден' });
    }
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/', requireAdmin, async (req, res) => {
  try {
    const { name, price, description, category_id } = req.body;
    if (!name || !price) {
      return res.status(400).json({ success: false, message: 'Название и цена обязательны' });
    }
    const result = await db.query(
      `INSERT INTO products (name, price, description, category_id) VALUES ($1, $2, $3, $4) RETURNING *`,
      [name.trim(), parseFloat(price), description || '', category_id || null]
    );
    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id', requireAdmin, async (req, res) => {
  try {
    const { name, price, description, category_id } = req.body;
    if (!name || !price) {
      return res.status(400).json({ success: false, message: 'Название и цена обязательны' });
    }
    const result = await db.query(
      `UPDATE products SET name=$1, price=$2, description=$3, category_id=$4 WHERE id=$5 RETURNING *`,
      [name.trim(), parseFloat(price), description || '', category_id || null, req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'Товар не найден' });
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    await db.query('DELETE FROM orders_products WHERE products_id = $1', [req.params.id]);
    await db.query('DELETE FROM products WHERE id = $1', [req.params.id]);
    res.json({ success: true, message: 'Товар удалён' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/:id/photos', requireAdmin, upload.single('photo'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Файл не загружен' });
    }
    const base64 = fs.readFileSync(req.file.path, { encoding: 'base64' });
    const mime = req.file.mimetype;
    const dataUrl = `data:${mime};base64,${base64}`;
    fs.unlinkSync(req.file.path);
    await db.query('UPDATE products SET photos = $1 WHERE id = $2', [[dataUrl], req.params.id]);
    res.json({ success: true, urls: [dataUrl], message: 'Фото сохранено в базе' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.delete('/:id/photos', requireAdmin, async (req, res) => {
  try {
    await db.query('UPDATE products SET photos = NULL WHERE id = $1', [req.params.id]);
    res.json({ success: true, message: 'Фото удалено' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

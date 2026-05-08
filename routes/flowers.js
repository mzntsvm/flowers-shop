const router = require('express').Router();
const db = require('../db');
const { requireAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');
const path = require('path');
const fs = require('fs');

router.get('/', async (req, res) => {
  try {
    const { category_id } = req.query;
    let query = `SELECT f.*, c.name as category_name FROM flowers f LEFT JOIN category c ON c.id = f.category_id`;
    const params = [];
    if (category_id) { query += ' WHERE f.category_id = $1'; params.push(category_id); }
    query += ' ORDER BY f.name';
    const result = await db.query(query, params);
    res.json({ success: true, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const result = await db.query(
      'SELECT f.*, c.name as category_name FROM flowers f LEFT JOIN category c ON c.id = f.category_id WHERE f.id = $1',
      [req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'Цветок не найден' });
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/', requireAdmin, upload.single('photo'), async (req, res) => {
  try {
    const { name, category_id, description } = req.body;
    if (!name || !category_id) return res.status(400).json({ success: false, message: 'Название и категория обязательны' });
    let photo_url = null;
    if (req.file) photo_url = '/uploads/' + req.file.filename;
    let result;
    try {
      result = await db.query(
        'INSERT INTO flowers (name, category_id, description, photo_url) VALUES ($1, $2, $3, $4) RETURNING *',
        [name.trim(), category_id, description || null, photo_url]
      );
    } catch (e) {
      result = await db.query(
        'INSERT INTO flowers (name, category_id) VALUES ($1, $2) RETURNING *',
        [name.trim(), category_id]
      );
    }
    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id', requireAdmin, upload.single('photo'), async (req, res) => {
  try {
    const { name, category_id, description, existing_photo } = req.body;
    if (!name || !category_id) return res.status(400).json({ success: false, message: 'Название и категория обязательны' });
    let photo_url = existing_photo || null;
    if (req.file) photo_url = '/uploads/' + req.file.filename;
    let result;
    try {
      result = await db.query(
        'UPDATE flowers SET name=$1, category_id=$2, description=$3, photo_url=$4 WHERE id=$5 RETURNING *',
        [name.trim(), category_id, description || null, photo_url, req.params.id]
      );
    } catch (e) {
      result = await db.query(
        'UPDATE flowers SET name=$1, category_id=$2 WHERE id=$3 RETURNING *',
        [name.trim(), category_id, req.params.id]
      );
    }
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'Цветок не найден' });
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    try {
      const ex = await db.query('SELECT photo_url FROM flowers WHERE id=$1', [req.params.id]);
      if (ex.rows.length && ex.rows[0].photo_url) {
        const fp = path.join(process.env.UPLOADS_DIR || './uploads', path.basename(ex.rows[0].photo_url));
        if (fs.existsSync(fp)) fs.unlinkSync(fp);
      }
    } catch(e) {}
    await db.query('DELETE FROM product_flowers WHERE flowers_id = $1', [req.params.id]);
    await db.query('DELETE FROM flowers WHERE id = $1', [req.params.id]);
    res.json({ success: true, message: 'Цветок удалён' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
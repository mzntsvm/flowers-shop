const router = require('express').Router();
const db = require('../db');
const { requireAdmin } = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const result = await db.query(
      `SELECT
         c.id,
         c.name,
         COUNT(DISTINCT p.id) AS products_count,
         COUNT(DISTINCT f.id) AS flowers_count
       FROM category c
       LEFT JOIN products p ON p.category_id = c.id
       LEFT JOIN flowers  f ON f.category_id = c.id
       GROUP BY c.id
       ORDER BY c.id`
    );
    res.json({ success: true, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});


router.get('/:id', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM category WHERE id = $1', [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'Категория не найдена' });
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/', requireAdmin, async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, message: 'Название обязательно' });
    }
    const result = await db.query(
      'INSERT INTO category (name) VALUES ($1) RETURNING *',
      [name.trim()]
    );
    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});


router.put('/:id', requireAdmin, async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, message: 'Название обязательно' });
    }
    const result = await db.query(
      'UPDATE category SET name = $1 WHERE id = $2 RETURNING *',
      [name.trim(), req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'Категория не найдена' });
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const check = await db.query('SELECT COUNT(*) FROM products WHERE category_id = $1', [req.params.id]);
    if (parseInt(check.rows[0].count) > 0) {
      return res.status(409).json({
        success: false,
        message: `Нельзя удалить: в категории ${check.rows[0].count} товаров. Сначала переместите или удалите товары.`
      });
    }
    await db.query('DELETE FROM category WHERE id = $1', [req.params.id]);
    res.json({ success: true, message: 'Категория удалена' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

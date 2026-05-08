const router = require('express').Router();
const db = require('../db');
const { requireAdmin } = require('../middleware/auth');

router.get('/', requireAdmin, async (req, res) => {
  try {
    const { search, limit = 100, offset = 0 } = req.query;
    let where = '';
    let params = [];

    if (search) {
      where = `WHERE u.firstname ILIKE $1 OR u.lastname ILIKE $1 OR u.phone ILIKE $1 OR u.email ILIKE $1`;
      params.push(`%${search}%`);
    }

    const result = await db.query(
      `SELECT u.id, u.lastname, u.firstname, u.middlename,
              u.email, u.phone, u.address, u.created_at,
              COUNT(o.id) AS orders_count
       FROM users u
       LEFT JOIN orders o ON o.users_id = u.id
       ${where}
       GROUP BY u.id
       ORDER BY u.id DESC
       LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
      [...params, parseInt(limit), parseInt(offset)]
    );
    const countResult = await db.query(
      `SELECT COUNT(*) FROM users u ${where}`, params
    );
    res.json({ success: true, data: result.rows, total: parseInt(countResult.rows[0].count) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/:id', requireAdmin, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT u.id, u.lastname, u.firstname, u.middlename,
              u.email, u.phone, u.address, u.created_at,
              COUNT(o.id) AS orders_count
       FROM users u LEFT JOIN orders o ON o.users_id = u.id
       WHERE u.id = $1 GROUP BY u.id`,
      [req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'Клиент не найден' });
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/', requireAdmin, async (req, res) => {
  try {
    const { firstname, lastname, middlename, phone, email, address } = req.body;
    if (!firstname || !lastname || !phone) {
      return res.status(400).json({ success: false, message: 'Имя, фамилия и телефон обязательны' });
    }
    const existing = await db.query('SELECT id FROM users WHERE phone = $1', [phone]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ success: false, message: 'Телефон уже используется' });
    }
    const result = await db.query(
      `INSERT INTO users (firstname, lastname, middlename, phone, email, address, password_hash)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id, firstname, lastname, middlename, phone, email, address, created_at`,
      [firstname, lastname, middlename || null, phone, email || null, address || '', 'no-auth']
    );
    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id', requireAdmin, async (req, res) => {
  try {
    const { firstname, lastname, middlename, phone, email, address } = req.body;
    if (!firstname || !lastname || !phone) {
      return res.status(400).json({ success: false, message: 'Имя, фамилия и телефон обязательны' });
    }
    const result = await db.query(
      `UPDATE users SET firstname=$1, lastname=$2, middlename=$3, phone=$4, email=$5, address=$6
       WHERE id=$7
       RETURNING id, firstname, lastname, middlename, phone, email, address, created_at`,
      [firstname, lastname, middlename || null, phone, email || null, address || '', req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'Клиент не найден' });
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    await db.query('DELETE FROM users WHERE id = $1', [req.params.id]);
    res.json({ success: true, message: 'Клиент удалён' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/:id/orders', requireAdmin, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT o.*, os.name AS status_name, COALESCE(SUM(op.price), 0) AS total
       FROM orders o
       LEFT JOIN orders_status os ON os.id = o.orders_status_id
       LEFT JOIN orders_products op ON op.orders_id = o.id
       WHERE o.users_id = $1
       GROUP BY o.id, os.name ORDER BY o.datetime DESC`,
      [req.params.id]
    );
    res.json({ success: true, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

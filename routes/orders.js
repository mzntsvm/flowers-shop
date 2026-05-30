const router = require('express').Router();
const db = require('../db');
const { requireAdmin, requireAuth } = require('../middleware/auth');

router.get('/', requireAdmin, async (req, res) => {
  try {
    const { status_id, search, limit = 100, offset = 0 } = req.query;

    let conditions = [];
    let params = [];
    let idx = 1;

    if (status_id) {
      conditions.push(`o.orders_status_id = $${idx++}`);
      params.push(status_id);
    }
    if (search) {
      conditions.push(`(u.firstname ILIKE $${idx} OR u.lastname ILIKE $${idx} OR u.phone ILIKE $${idx})`);
      params.push(`%${search}%`);
      idx++;
    }

    const where = conditions.length ? 'WHERE ' + conditions.join(' AND ') : '';

    const result = await db.query(
      `SELECT
         o.id,
         o.address,
         o.datetime,
         o.orders_status_id,
         os.name AS status_name,
         o.users_id,
         u.firstname,
         u.lastname,
         u.phone,
         COALESCE(SUM(op.price), 0) AS total,
         COUNT(op.id) AS items_count
       FROM orders o
       LEFT JOIN orders_status os ON os.id = o.orders_status_id
       LEFT JOIN users u ON u.id = o.users_id
       LEFT JOIN orders_products op ON op.orders_id = o.id
       ${where}
       GROUP BY o.id, os.name, u.firstname, u.lastname, u.phone
       ORDER BY o.datetime DESC
       LIMIT $${idx} OFFSET $${idx + 1}`,
      [...params, parseInt(limit), parseInt(offset)]
    );

    const countResult = await db.query(
      `SELECT COUNT(DISTINCT o.id) FROM orders o
       LEFT JOIN users u ON u.id = o.users_id ${where}`,
      params
    );

    res.json({
      success: true,
      data: result.rows,
      total: parseInt(countResult.rows[0].count)
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});


router.get('/statuses', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM orders_status ORDER BY id');
    res.json({ success: true, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});


router.get('/:id', requireAdmin, async (req, res) => {
  try {
    const orderResult = await db.query(
      `SELECT
         o.*,
         os.name AS status_name,
         u.firstname, u.lastname, u.middlename, u.phone, u.email
       FROM orders o
       LEFT JOIN orders_status os ON os.id = o.orders_status_id
       LEFT JOIN users u ON u.id = o.users_id
       WHERE o.id = $1`,
      [req.params.id]
    );

    if (!orderResult.rows.length) {
      return res.status(404).json({ success: false, message: 'Заказ не найден' });
    }

    const itemsResult = await db.query(
      `SELECT op.*, p.name AS product_name, p.description AS product_description
       FROM orders_products op
       LEFT JOIN products p ON p.id = op.products_id
       WHERE op.orders_id = $1`,
      [req.params.id]
    );

    const order = orderResult.rows[0];
    order.items = itemsResult.rows;
    order.total = itemsResult.rows.reduce((sum, item) => sum + parseFloat(item.price), 0);

    res.json({ success: true, data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});


router.post('/', async (req, res) => {
  const client = await db.connect(); 
  try {
    const {
      users_id,
      address,
      items,
      orders_status_id = 1,
      customer_name,
      customer_phone
    } = req.body;

    let userId = users_id;

    // Если указан телефон — ищем или создаём пользователя
    if (customer_phone && !userId) {
    const cleanPhone = customer_phone.replace(/\D/g, '');
console.log('Заказ от:', customer_name, 'телефон:', customer_phone, 'чистый:', cleanPhone);
      const userResult = await client.query(
        'SELECT id FROM users WHERE phone = $1',
[cleanPhone]
      );
      if (userResult.rows.length > 0) {
        userId = userResult.rows[0].id;
      } else {
        const nameParts = (customer_name || 'Клиент').split(' ');
        const newUser = await client.query(
          `INSERT INTO users (firstname, lastname, phone, password_hash, address)
           VALUES ($1, $2, $3, '', $4) RETURNING id`,
          [nameParts[0] || 'Клиент', nameParts[1] || '', customer_phone, address || '']
        );
        userId = newUser.rows[0].id;
      }
    }

    if (!userId) {
      userId = 1; // Гость по умолчанию
    }

    if (!address) {
      return res.status(400).json({ success: false, message: 'Укажите адрес' });
    }
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Добавьте хотя бы один товар' });
    }

    await client.query('BEGIN');

    const orderResult = await client.query(
      `INSERT INTO orders (users_id, orders_status_id, address, datetime, customer_name, customer_phone)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [userId, orders_status_id, address, Math.floor(Date.now() / 1000), customer_name || '', customer_phone || '']
    );
    const order = orderResult.rows[0];

    for (const item of items) {
  if (!item.price) continue;
  const pid = parseInt(item.products_id);
  await client.query(
    'INSERT INTO orders_products (products_id, orders_id, price) VALUES ($1, $2, $3)',
    [isNaN(pid) ? null : pid, order.id, parseFloat(item.price)]
  );
}

    await client.query('COMMIT');

    res.status(201).json({
      success: true,
      data: order,
      message: 'Заказ успешно создан'
    });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Create order error:', err);
    res.status(500).json({ success: false, message: err.message });
  } finally {
    client.release();
  }
});


router.put('/:id', requireAdmin, async (req, res) => {
  const client = await db.connect();
  try {
    const { users_id, orders_status_id, address, items } = req.body;

    await client.query('BEGIN');

    const orderResult = await client.query(
      `UPDATE orders SET users_id=$1, orders_status_id=$2, address=$3
       WHERE id=$4 RETURNING *`,
      [users_id, orders_status_id, address, req.params.id]
    );

    if (!orderResult.rows.length) {
      await client.query('ROLLBACK');
      return res.status(404).json({ success: false, message: 'Заказ не найден' });
    }

    if (items !== undefined) {
      await client.query('DELETE FROM orders_products WHERE orders_id = $1', [req.params.id]);
      for (const item of items) {
        if (!item.products_id || !item.price) continue;
        await client.query(
          'INSERT INTO orders_products (products_id, orders_id, price) VALUES ($1, $2, $3)',
          [item.products_id, req.params.id, parseFloat(item.price)]
        );
      }
    }

    await client.query('COMMIT');
    res.json({ success: true, data: orderResult.rows[0] });
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(500).json({ success: false, message: err.message });
  } finally {
    client.release();
  }
});


router.patch('/:id/status', requireAdmin, async (req, res) => {
  try {
    const { orders_status_id } = req.body;
    if (!orders_status_id) {
      return res.status(400).json({ success: false, message: 'Укажите статус' });
    }
    const result = await db.query(
      'UPDATE orders SET orders_status_id = $1 WHERE id = $2 RETURNING *',
      [orders_status_id, req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'Заказ не найден' });
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});


router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    await db.query('DELETE FROM orders_products WHERE orders_id = $1', [req.params.id]);
    await db.query('DELETE FROM orders WHERE id = $1', [req.params.id]);
    res.json({ success: true, message: 'Заказ удалён' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

const router = require('express').Router();
const jwt = require('jsonwebtoken');

router.post('/admin-login', async (req, res) => {
  try {
    const { login, password } = req.body;
    if (!login || !password) {
      return res.status(400).json({ success: false, message: 'Укажите логин и пароль' });
    }
    const adminLogin    = process.env.ADMIN_LOGIN    || 'admin';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

    if (login !== adminLogin || password !== adminPassword) {
      return res.status(401).json({ success: false, message: 'Неверный логин или пароль' });
    }
    const token = jwt.sign(
      { id: 0, login, role: 'admin' },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '8h' }
    );
    res.json({ success: true, token });
  } catch (err) {
    console.error('LOGIN ERROR:', err.message);
    res.status(500).json({ success: false, message: 'Ошибка сервера' });
  }
});

module.exports = router;

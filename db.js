const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host:     process.env.DB_HOST     || 'localhost',
  port:     process.env.DB_PORT     || 5452,
  database: process.env.DB_NAME     || 'flowershop',
  user:     process.env.DB_USER     || 'postgres',
  password: process.env.DB_PASSWORD || '',
  max: 10,                  
  idleTimeoutMillis: 30000, 
  connectionTimeoutMillis: 2000,
});

pool.connect((err, client, release) => {
  if (err) {
    console.error('❌ Ошибка подключения к PostgreSQL:', err.message);
    console.error('   Проверь настройки в .env файле');
    return;
  }
  release();
  console.log('✅ PostgreSQL подключён успешно');
});

pool.query_safe = async (text, params) => {
  try {
    const result = await pool.query(text, params);
    return result;
  } catch (err) {
    console.error('SQL Error:', err.message);
    console.error('Query:', text);
    console.error('Params:', params);
    throw err;
  }
};

module.exports = pool;

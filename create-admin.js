require('dotenv').config();
const bcrypt = require('bcrypt');
const readline = require('readline');
const { query } = require('./db');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

async function main() {
  console.log('\n🌸  Создание администратора FlowerShop\n');

  const phone    = await ask('Телефон администратора [+70000000000]: ') || '+70000000000';
  const password = await ask('Пароль администратора: ');
  const lastname = await ask('Фамилия [Администратор]: ')               || 'Администратор';
  const firstname= await ask('Имя [Главный]: ')                         || 'Главный';

  if (!password || password.length < 6) {
    console.error('❌  Пароль должен быть не менее 6 символов');
    process.exit(1);
  }

  const hash = await bcrypt.hash(password, 10);

  const existing = await query('SELECT id FROM users WHERE phone=$1', [phone]);
  if (existing.rows.length > 0) {
    // Обновляем пароль
    await query('UPDATE users SET password_hash=$1 WHERE phone=$2', [hash, phone]);
    console.log(`\n✅  Пароль обновлён для ${phone}`);
  } else {
    await query(
      `INSERT INTO users (lastname, firstname, phone, password_hash, address)
       VALUES ($1,$2,$3,$4,'')`,
      [lastname, firstname, phone, hash]
    );
    console.log(`\n✅  Администратор создан: ${lastname} ${firstname}, телефон: ${phone}`);
  }

  console.log(`\n📝  Добавь в .env:\n    ADMIN_PHONE=${phone}\n`);
  process.exit(0);
}

function ask(q) {
  return new Promise(resolve => rl.question(q, resolve));
}

main().catch(err => {
  console.error('Ошибка:', err.message);
  process.exit(1);
});

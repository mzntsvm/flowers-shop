DROP TABLE IF EXISTS product_flowers CASCADE;
DROP TABLE IF EXISTS orders_products CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS flowers CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS orders_status CASCADE;
DROP TABLE IF EXISTS category CASCADE;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS admins CASCADE;

CREATE TABLE admins (
    id SERIAL PRIMARY KEY,
    login VARCHAR(100) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at INTEGER DEFAULT EXTRACT(EPOCH FROM NOW())
);

CREATE TABLE category (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    icon VARCHAR(50) DEFAULT 'fa-fan'
);

CREATE TABLE orders_status (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL
);

INSERT INTO orders_status (id, name) VALUES
(1, 'Новый'),
(2, 'Подтвержден'),
(3, 'В сборке'),
(4, 'В доставке'),
(5, 'Доставлен'),
(6, 'Отменен');

CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    price NUMERIC NOT NULL,
    description TEXT NOT NULL,
    category_id INTEGER REFERENCES category(id),
    status VARCHAR(20) DEFAULT 'active',
    photos TEXT[]
);

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    lastname TEXT NOT NULL DEFAULT '',
    firstname TEXT NOT NULL DEFAULT '',
    middlename TEXT DEFAULT '',
    email TEXT DEFAULT '',
    phone VARCHAR(16) NOT NULL DEFAULT '',
    password_hash TEXT NOT NULL DEFAULT '',
    address TEXT NOT NULL DEFAULT '',
    created_at INTEGER DEFAULT EXTRACT(EPOCH FROM NOW())
);

CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    users_id INTEGER NOT NULL REFERENCES users(id),
    orders_status_id INTEGER NOT NULL DEFAULT 1 REFERENCES orders_status(id),
    address TEXT NOT NULL,
    datetime INTEGER NOT NULL DEFAULT EXTRACT(EPOCH FROM NOW()),
    total NUMERIC DEFAULT 0,
    customer_name TEXT DEFAULT '',
    customer_phone VARCHAR(16) DEFAULT ''
);

CREATE TABLE flowers (
    id SERIAL PRIMARY KEY,
    category_id INTEGER NOT NULL REFERENCES category(id),
    name TEXT NOT NULL,
    description TEXT,
    photo_url VARCHAR(500)
);

CREATE TABLE product_flowers (
    id SERIAL PRIMARY KEY,
    products_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    flowers_id INTEGER NOT NULL REFERENCES flowers(id),
    quantity INTEGER DEFAULT 1
);

CREATE TABLE orders_products (
    id SERIAL PRIMARY KEY,
    products_id INTEGER NOT NULL REFERENCES products(id),
    orders_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    price NUMERIC NOT NULL,
    quantity INTEGER DEFAULT 1
);

INSERT INTO admins (id, login, password_hash) VALUES
(1, 'admin', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');

INSERT INTO category (id, name, icon) VALUES
(1, 'Букеты из роз', 'fa-fan'),
(2, 'Корзины с цветами', 'fa-fan'),
(3, 'Коробки с цветами', 'fa-fan'),
(4, 'Букеты цветов', 'fa-fan'),
(5, 'Композиции из мыльных роз', 'fa-fan'),
(6, 'Корзины с фруктами и цветами', 'fa-fan'),
(7, 'Мишки из роз', 'fa-fan'),
(8, 'Сладкие подарки', 'fa-fan'),
(9, 'Шарики гелиевые', 'fa-fan'),
(10, 'Подарки', 'fa-fan');

INSERT INTO products (id, name, price, description, category_id, status) VALUES
(1, 'Корзина Эйфория', 15000, 'Масштабная композиция из розовых и красных роз в белой корзине.', 2, 'active'),
(2, 'Букет Контраст', 3500, 'Белые хризантемы и красные розы в яркой красной упаковке.', 4, 'active'),
(3, 'Классика с гипсофилой', 3000, 'Красные розы с воздушной гипсофилой в прозрачной пленке.', 1, 'active'),
(4, 'Букет Любимой', 5500, 'Алые розы в крафте с деревянным топпером.', 1, 'active'),
(5, 'Солнечный день', 3000, 'Желтые хризантемы и белые альстромерии.', 4, 'active'),
(6, 'Цветочный микс в коробке', 2500, 'Шляпная коробочка с разноцветным наполнением.', 3, 'active'),
(7, 'Хризантемы газетный стиль', 4000, 'Разноцветные хризантемы в стильной газетной бумаге.', 4, 'active'),
(8, 'Розовая нежность в коробке', 4000, 'Розовые розы в круглой белой коробке с зеленью.', 3, 'active'),
(9, 'Кустовое изобилие', 9000, 'Огромный микс из кустовых роз.', 1, 'active'),
(10, 'Алый шелк', 6500, 'Красные розы в белой сетчатой упаковке.', 1, 'active'),
(11, 'Шик и блеск', 6000, 'Красные розы с декоративными листьями пальмы.', 1, 'active'),
(12, 'Розовое созвездие', 10000, 'Шикарная корзина с кустовыми розами.', 2, 'active'),
(13, 'Pink Boom', 20000, 'Элитная корзина c орхидеями и кустовыми розами.', 2, 'active'),
(14, 'Сердце Raffaello', 3500, 'Коробочка-сердце с нежными розами и конфетами.', 3, 'active'),
(15, 'Романтический вечер', 4500, 'Красные розы в пышной розовой упаковке.', 1, 'active'),
(16, 'Корзина Гербер', 12500, 'Яркая корзина с разноцветными герберами.', 2, 'active'),
(17, 'Сердце Признание', 4900, 'Красная коробка-сердце с белыми цветами и сладостями.', 3, 'active'),
(18, 'Белые Лилии', 2500, 'Элегантный букет из крупной белой лилии.', 4, 'active');
ALTER TABLE orders ALTER COLUMN customer_phone TYPE VARCHAR(20);
ALTER TABLE users ALTER COLUMN phone TYPE VARCHAR(20);
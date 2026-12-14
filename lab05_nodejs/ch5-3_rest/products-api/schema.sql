-- CH5-3 slides 14–15 (CREATE TABLE) + slide 18 (sample INSERTs)
-- Run in HeidiSQL or:  mysql -u root -p < schema.sql
CREATE DATABASE IF NOT EXISTS shop
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE shop;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('member', 'admin') DEFAULT 'member',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL UNIQUE
);

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category_id INT,
  name VARCHAR(120) NOT NULL,
  price DECIMAL(10,2) NOT NULL CHECK (price >= 0),
  stock INT NOT NULL DEFAULT 0,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  status ENUM('pending', 'paid', 'shipped') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
-- order_items (order_id, product_id, qty, price)
--   PRIMARY KEY (order_id, product_id)  + 2 FOREIGN KEYs
-- Exercise (slide 15): write CREATE TABLE order_items yourself.

-- slide 18 · sample data
INSERT INTO categories (name)
VALUES ('Stationery'), ('Books');

INSERT INTO products
  (category_id, name, price, stock)
VALUES
  (1, 'Pen', 15.00, 100),
  (2, 'Web Book', 250.00, 20);

-- Optional: a MySQL user for the app (run as root once)
-- CREATE USER IF NOT EXISTS 'webtech'@'localhost' IDENTIFIED BY 'change-me';
-- GRANT ALL PRIVILEGES ON shop.* TO 'webtech'@'localhost';

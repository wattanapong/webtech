-- CH8 Ex1 (slides 5–13): table user in the iot database, passwords in PLAIN TEXT
-- ⚠ demo only – this is exactly what "What is wrong with Ex1?" (slide 14) is about
CREATE DATABASE IF NOT EXISTS iot CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE iot;

CREATE TABLE IF NOT EXISTS user (
  id       INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(100) NOT NULL
);
INSERT IGNORE INTO user (username, password) VALUES ('test', 'test'), ('john', '1234');

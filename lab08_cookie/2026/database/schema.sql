-- CH8 slide 20 · Updated 2026 schema (Ex2, Ex3, Lab 10)
-- mysql -u root -p < schema.sql      (or open it in HeidiSQL and run)
CREATE DATABASE IF NOT EXISTS webtech CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE webtech;

CREATE TABLE privilege (
  id    INT PRIMARY KEY,
  value VARCHAR(50) NOT NULL UNIQUE      -- 'member', 'admin'
);
INSERT INTO privilege VALUES (1, 'member'), (2, 'admin');

CREATE TABLE user (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  username     VARCHAR(100) NOT NULL UNIQUE,
  password     VARCHAR(100) NOT NULL,     -- bcrypt hash (60 chars)
  privilege_id INT NOT NULL DEFAULT 1,
  active       BOOLEAN NOT NULL DEFAULT TRUE,
  consent_at   DATETIME NULL,             -- PDPA consent time
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (privilege_id) REFERENCES privilege(id)
);
-- The "sessions" table is created automatically by express-mysql-session.
-- Lab 10 B step 1 – make your first user an admin:
--   UPDATE user SET privilege_id = 2 WHERE id = 1;

# CH5-3 · Database & RESTful API (CRUD) – the "Updated 2026" slide examples

Slides: **CH5-3 – Database and RESTful API (CRUD)**.
The screenshot slides ("Create directory ch5 → ex3", `index.js` with a callback pool, `/customers/insert`, `/customers/delete/1`, `static/form.html`) use `../ex3_sql/` (`index_mysql.js`) and the sample database `../ex3_sql/mysqlsampledatabase.sql` (classicmodels).

| Folder / file | Slide | What it shows |
|---------------|-------|---------------|
| `customers/db.js` | 24 | `mysql2/promise` pool, credentials from `.env` |
| `customers/index.js` | 25 | `await pool.query` / `pool.execute` with `?` (classicmodels customers) |
| `products-api/schema.sql` | 13–15, 18 | `shop` database: users, categories, products, orders (+ sample rows) |
| `products-api/routes/products.js` | 46–50 | Full CRUD: GET list (search), GET :id, POST, PUT, PATCH (whitelist), DELETE |
| `products-api/index.js` | 50 | Mount the router, JSON error handler |
| `products-api/api.http` | 56 | VS Code REST Client tests (curl versions: slide 55) |
| `products-api/public/products.html` + `public/js/products.js` | 58–60 | `fetch`: load & render, submit JSON, delete with delegation |

## 1 · Database (once)

```bash
mysql -u root -p                      # or use HeidiSQL
source D:/Workspace/webtech.git/lab05_nodejs/ex3_sql/mysqlsampledatabase.sql      -- classicmodels
source D:/Workspace/webtech.git/lab05_nodejs/ch5-3_rest/products-api/schema.sql   -- shop
CREATE USER IF NOT EXISTS 'webtech'@'localhost' IDENTIFIED BY 'change-me';
GRANT ALL PRIVILEGES ON classicmodels.* TO 'webtech'@'localhost';
GRANT ALL PRIVILEGES ON shop.* TO 'webtech'@'localhost';
```

## 2 · Run

```bash
cd lab05_nodejs/ch5-3_rest/products-api      # or customers
npm install
cp .env.example .env                         # then set DB_PASSWORD
npm run dev                                  # http://localhost:3000/products.html
```

Test the API with `api.http` (REST Client extension) or curl:

```bash
curl -i http://localhost:3000/api/products/1
curl -X POST http://localhost:3000/api/products -H "Content-Type: application/json" -d '{"name":"Pen","price":15,"stock":100}'
```

## Lab 7 check-off (slide 63)

ER diagram ≥ 5 tables · `schema.sql` runs on an empty DB · 5 endpoints · only `?` placeholders · 200/201/204/400/404 · `.env` ignored, `.env.example` committed.

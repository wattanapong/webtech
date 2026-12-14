# CH7 · EJS Template Engine

Slides: **CH7 – EJS Template Engine**.

| Folder | Slides | What it is |
|--------|--------|------------|
| `ex1/` | 13–16 | Example 1 (screenshots): render `index.ejs`, static CSS |
| `ex2/` | 18–21 | Example 2 (screenshots): pass data from backend to frontend |
| `ex3/`, `iot_example/` | 23, 26–30 | Example 3 (screenshots): layouts, `express-ejs-layouts`, `index_simple.js` + `main.ejs` |
| `ex4/`, `ex5/` | 33–47 | Example 4 (screenshots): EJS + classicmodels, callback style |
| **`ex6_ejs_basic/`** | 10–12, 17, 22, 24–25, 32 | Updated 2026: Express 5 + EJS setup, tags, loops, partials, Tailwind CLI |
| **`ex7_classicmodels/`** | 35, 42, 44 | Updated 2026: sub-routers, `mysql2/promise` pool, `async/await` routes |
| **`ex8_items_crud/`** | 49–56, 58 | Updated 2026: items CRUD with forms, PRG, validation, 404/500, XSS demo |

## ex6_ejs_basic (no database)

```bash
cd lab07_template_ejs/ex6_ejs_basic
npm install
npm run dev            # http://localhost:3000  ·  /items  ·  /about
npm run css            # optional: rebuild public/css/style.css when you change classes (slide 32)
```

## ex7_classicmodels and ex8_items_crud (MySQL)

```bash
cd lab07_template_ejs/ex8_items_crud
npm install
cp .env.example .env               # set DB_PASSWORD
mysql -u root -p < database/schema.sql     # ex8: webtech.items  (ex7 uses classicmodels from lab05_nodejs/ex3_sql)
npm run dev                        # ex8: http://localhost:3000/items   ex7: /customers
```

- ex7: `npm run dev` runs `app.js` (slide 35, routers); `npm run dev:index_ejs` runs `index_ejs.js` (slide 44, routes in one file).
- ex8: `/xss` shows `<%= %>` escaping; `/xss?unsafe=1` shows what `<%- %>` does with user input (slide 58).
- The `.env` variable for the password is `DB_PASSWORD` in every chapter.

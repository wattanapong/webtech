# CH9 · Asynchronous Programming & AJAX – the "Updated 2026" code

Slides: **CH9 – Asynchronous Programming and AJAX**. The screenshot slides use the older folders:
Ex 1.1/1.2 (`npm run promise`, `await.html`, time zones) = `../ex1`, Ex2 pagination = `../ex2`.

| File | Slides | Run | What it shows |
|------|--------|-----|---------------|
| `ex1_async/event-loop.js` | 9 | `node event-loop.js` | Sync → microtasks → tasks |
| `ex1_async/callbacks.js` | 10 | `node callbacks.js` | Callback hell vs `async/await` (fake DB functions) |
| `ex1_async/promise-demo.js` | 17 | `node promise-demo.js` | `new Promise`, `then / catch / finally` |
| `ex1_async/sequential-vs-parallel.mjs` | 22 | `node sequential-vs-parallel.mjs` | ~3 s vs ~1 s with `Promise.all` |
| `ex1_async/storage.html` + `cart.js` | 52–54 | open in the browser | `localStorage` / `sessionStorage`, JSON + try/catch |
| `ex1_async/dark-mode.html` | 55 | open in the browser | Remember dark mode (Tailwind `@custom-variant dark`) |
| `ex2_customers_ajax/` | 19, 21, 29–33, 40, 46, 48–49, 55 | `npm run dev` | Customer list: JSON route, pagination, live search, safe `renderTable`, dark mode, POST, XHR vs fetch, combinators |

## Run Ex2 (needs classicmodels from `lab05_nodejs/ex3_sql/mysqlsampledatabase.sql`)

```bash
cd lab09_promise/2026/ex2_customers_ajax
npm install
cp .env.example .env          # set DB_PASSWORD
npm run dev                   # http://localhost:3000/customers
```

Pages: `/customers` (pagination + live search), `/combinators.html` (slide 19), `/xhr.html` (slide 29), `/post.html` (slide 32).
JSON: `/customers/json?page=2&limit=10`, `/customers/search?q=mini`.

Note (slide 32): in classicmodels `customerNumber` is not AUTO_INCREMENT and several columns are NOT NULL, so `router/customers.js` also fills those columns when it inserts.

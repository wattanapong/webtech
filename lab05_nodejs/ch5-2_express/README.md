# CH5-2 · Express.js – the "Updated 2026" slide examples (Express 5)

Slides: **CH5-2 – ExpressJS**. The screenshot slides (`index.js`, `index_path.js`, `index_static.js`) use `../ex2_express/`.

| File | Slide | Run | What it shows |
|------|-------|-----|---------------|
| `index.js` | 7 | `npm run dev` | Express 5 starter: `res.send`, `res.json` |
| `methods.js` | 8 | `npm run methods` | GET/POST/PUT/PATCH/DELETE, `app.route()`, redirect, sendFile |
| `params.js` | 11 | `npm run params` | `req.params`, `req.query` |
| `order.js` | 13 | `npm run order` | Route order, optional `{/:name}`, named wildcard `/*splat` |
| `middleware.js` | 16 | `npm run middleware` | `express.json()`, `urlencoded()`, `static()`, server-side validation |
| `logger.js` | 17 | `npm run logger` | Custom logger middleware, per-route middleware (415) |
| `static.js` + `public/` | 19 | `npm run static` | `express.static` with `extensions: ["html"]` |
| `router.js` + `routes/` | 21 | `npm run router` | Router modules (`routes/products.js`, `routes/pages.js`) – the slide calls it `index.js` |
| `errors.js` + `public/404.html` | 23–24 | `npm run errors` | 404 middleware, error handler, async errors |
| `requests.http` | – | VS Code REST Client | Ready-made requests for the files above |
| `lab6-skeleton/` | 26–37 | see its README | Lab 6 · group project skeleton (`--env-file`, routes/, public/) + **Tailwind CLI for dev and prod** (slides 29–35) |

```bash
git pull
cd lab05_nodejs/ch5-2_express
npm install
npm run dev          # or: npm run params, npm run errors, …
```
Every example listens on port 3000 – stop one (Ctrl+C) before you start the next.

## TailwindCSS in Express (slides 29–35)

`lab6-skeleton/` shows the full setup: `src/input.css` → Tailwind CLI → `public/css/output.css` → `express.static`.

```bash
cd lab05_nodejs/ch5-2_express/lab6-skeleton
npm install && cp .env.example .env
npm run dev                      # development: CSS --watch + node --watch
npm run build && npm start       # production: minified CSS, plain node
```

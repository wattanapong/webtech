# CH5-1 · Node.js & Web Server (SSR) – the "Updated 2026" slide examples

Slides: **CH5-1 – NodeJS and Web Server (SSR)**. The screenshot slides (`index.js`, `server.js`, `npm run start / wstart / server`) use `../ex1/`.
No packages to install – everything here uses Node.js built-ins (`node:http`, `node:fs`, `node:path`). Node.js LTS v24+.

| File | Slide | Run | What it shows |
|------|-------|-----|---------------|
| `loop.js` | 10 | `node loop.js` | Event loop order; a blocking loop |
| `package.json` | 13, 17 | `npm run dev` | Scripts, `"type": "commonjs"`, `node --watch` |
| `math.js` + `app.js` | 19 | `node app.js` | CommonJS `require` / `module.exports` |
| `math.mjs` + `app.mjs` | 19 | `node app.mjs` | ES modules `import` / `export` |
| `files.js` + `data/items.json` | 21 | `node files.js` | `node:fs/promises`, `node:path`, `__dirname` (writes `log.txt`) |
| `request.js` | 26 | `npm run request` | Reading the URL and query with `new URL()` → `/hello?name=Tony` |
| `routes.js` | 27 | `npm run routes` | Routing by hand with `req.method` + pathname |
| `server.js` + `public/index.html` | 28 | `npm run dev` | One server: an HTML file and JSON (`/api/items`) |
| `ssr.js` | 30 | `npm run ssr` | SSR: build the HTML string on the server |
| `lab5/` | 33 | `cd lab5 && npm run dev` | Lab 5 sample solution: `/`, `/about`, `/items`, `/items?max=100`, `/api/items`, 404 |

All servers listen on port 3000: stop one (Ctrl+C) before you start the next.

```bash
git pull
cd lab05_nodejs/ch5-1_node
npm run dev                    # open http://localhost:3000 and /api/items
curl -i http://localhost:3000/api/items
```

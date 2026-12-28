# Lab 6 · Group project skeleton (Express 5 + Tailwind CLI)

CH5-2 slides 26 (folder tree), 27 (`.env` + `--env-file`), 29–35 (TailwindCSS in Express: dev & prod), 36 (Lab 6 steps) and 37 (`index.js` starter).

```
my-project/
├── index.js            # create app, middleware, listen
├── routes/
│   ├── pages.js        # HTML pages (EJS in Week 9)
│   └── api.js          # GET /api/health → { ok: true }
├── views/              # .ejs templates (Week 9)
├── public/             # static files: index.html, about.html, css/, js/app.js, img/
│   └── css/output.css  # built by the Tailwind CLI – NOT in Git
├── src/input.css       # Tailwind input (@import, @source, @theme)
├── .env                # secrets – NOT in Git (copy .env.example)
├── .env.example        # variable names, no secrets
├── .gitignore          # node_modules/  .env  public/css/output.css
├── package.json
└── README.md           # install guide (required)
```

## Install

```bash
npm install
cp .env.example .env     # Windows: copy .env.example .env   (node --env-file needs the file)
```

`npm install` also installs the build tools from `devDependencies`: `tailwindcss`, `@tailwindcss/cli` and `concurrently`.

## Development (slide 32)

```bash
npm run dev              # Tailwind --watch + node --watch → http://localhost:3000
```

The Tailwind CLI rebuilds `public/css/output.css` every time you save an HTML/EJS file; press F5 in the browser.
Without `concurrently`, open two terminals: `npm run dev:css` and `npm run dev:server`.

## Production (slide 33)

```bash
npm ci                   # exact versions from package-lock.json (dev tools included)
cp .env.example .env     # set NODE_ENV=production and real DB values
npm run build            # minified public/css/output.css
npm start                # plain node, no --watch
```

## Scripts

| Script | What it does |
|--------|--------------|
| `npm run dev` | `dev:css` + `dev:server` together (concurrently) |
| `npm run dev:css` | `tailwindcss -i ./src/input.css -o ./public/css/output.css --watch` |
| `npm run dev:server` | `node --watch --env-file=.env index.js` |
| `npm run build` | `tailwindcss … --minify` (production CSS) |
| `npm start` | `node --env-file=.env index.js` |

## Your tasks (slide 36)

- Copy your Week 2–3 HTML, CSS, JS and images into `public/`; replace the Play CDN `<script>` with `<link rel="stylesheet" href="/css/output.css">`.
- Add your logger middleware and a 404 page + error handler (the two `TODO`s in `index.js`).
- Push to the group repo; add wattanapong.su@outlook.com as a collaborator.

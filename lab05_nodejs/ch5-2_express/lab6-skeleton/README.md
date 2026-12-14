# Lab 6 · Group project skeleton (Express 5)

CH5-2 slides 26 (folder tree), 27 (`.env` + `--env-file`), 29 (Lab 6 steps) and 30 (`index.js` starter).

```
my-project/
├── index.js            # create app, middleware, listen
├── routes/
│   ├── pages.js        # HTML pages (EJS in Week 9)
│   └── api.js          # GET /api/health → { ok: true }
├── views/              # .ejs templates (Week 9)
├── public/             # static files: index.html, about.html, css/, js/app.js, img/
├── .env                # secrets – NOT in Git (copy .env.example)
├── .env.example        # variable names, no secrets
├── .gitignore          # node_modules/  .env
├── package.json
└── README.md           # install guide (required)
```

## Install & run

```bash
npm install
cp .env.example .env     # Windows: copy .env.example .env   (node --env-file needs the file)
npm run dev              # http://localhost:3000  ·  /about  ·  /api/health
```

## Your tasks (slide 29)

- Copy your Week 2–3 HTML, CSS, JS and images into `public/`.
- Add your logger middleware and a 404 page + error handler (the two `TODO`s in `index.js`).
- Push to the group repo; add wattanapong.su@outlook.com as a collaborator.

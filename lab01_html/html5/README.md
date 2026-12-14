# CH2 · HTML Living Standard – the "Updated 2026" slide examples

Slides: **CH2 – HTML**. The older screenshot slides use the files one folder up (`../`).

| File | Slide | What it shows |
|------|-------|---------------|
| `index.html` (+ `css/style.css`, `js/app.js`, `favicon.svg`) | 11 | Modern boilerplate: `lang`, `charset`, `viewport`, description, favicon, `defer` |
| `list.html` | 23 | Semantic page skeleton: `header`, `nav`, `main`, `article`, `aside`, `footer`, `time` |
| `css-demo/index.html` + `css-demo/style.css` | 32 | Style with CSS, not `<font>` / `bgcolor` |
| `images.html` | 40 | `alt`, `width`/`height`, `loading="lazy"`, `figure`, `picture` (AVIF/WebP/JPG) |
| `media.html` | 41 | `video` + captions (`intro-th.vtt`), `audio`, `iframe` |
| `table.html` | 44 | Accessible data table: `caption`, `thead`/`tbody`, `scope` |
| `links.html` | 46 | Relative, root-relative, absolute, fragment, `mailto:`, `download`, new tab |
| `login.html` | 49 | A correct login form: `label for` = `id`, `name`, `method="post"`, `autocomplete` |
| `register.html` | 51 | Built-in validation: `required`, `pattern`, `min`/`max`, `minlength`, `maxlength` |
| `dialog.html` | 53 | Native modal with `<dialog>` and `<form method="dialog">` |
| `station.xml`, `station.json` | 63 | The same data as XML and JSON |

## Run

Double-click a file, or open the folder `lab01_html/html5` in VS Code and use **Live Preview**.
`index.html` uses root-relative paths (`/css/style.css`), so it only finds its CSS/JS when this folder is the server root.
`login.html` and `register.html` post to `/login` and `/register`: there is no server yet, so the browser shows an error after a valid submit (the server comes in CH5-2).

## Check yourself

- Validate every page at https://validator.w3.org/nu (0 errors).
- DevTools → Lighthouse → Accessibility ≥ 90.
- Lab 2 (slides 64–67): build your group's `mockup/` pages (index, register, login, member, list, detail) from these examples.

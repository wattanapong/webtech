# CH4-2 · JavaScript Client Side – the "Updated 2026" slide examples (Tailwind v4)

Slides: **CH4-2 – JavaScript Client Side**. The screenshot slides (Bootstrap, `ex1`–`ex7`, calculator) use the files one folder up (`../`).
Every page loads Tailwind with the Play CDN, so you need internet. Open a page, then **F12 → Console**.

| File | Slide | What it shows |
|------|-------|---------------|
| `modal.html` | 6 | `<dialog>` + `showModal()` instead of `alert()` |
| `register.html` + `validate.js` | 13, 43 | Tailwind v4 form, `user-invalid:`; Constraint Validation API (password = confirm) |
| `index.html` | 16 | The page behind the DOM-tree picture (F12 → Elements) |
| `select.html` + `select.js` | 23 | `querySelector` / `querySelectorAll`, NodeList → array, `?.remove()` |
| `attributes.html` | 26 | Properties vs attributes, `data-*` / `dataset` |
| `classes.html` + `classes.js` | 27 | `classList.toggle/add/remove/replace` with Tailwind classes |
| `todo.html` + `todo.js` | 30 | `createElement`, `append`, `prepend`, `remove` |
| `render.html` | 31 | Render a list from data with `<template>` + `textContent` |
| `events.html` + `events.js` | 37 | `addEventListener`, the event object, `{ once: true }`, keyboard |
| `delegation.html` | 39 | Event delegation with `closest()` |
| `prevent.html` + `prevent.js` | 40 | `preventDefault()` on a form and a link |
| `login.html` | 42 | `FormData` → `Object.fromEntries` |
| `phone.html` | 44 | Custom error message with Tailwind classes, `aria-invalid` |
| `timers.html` + `timers.js` | 47 | `setTimeout` toast, `setInterval` clock |
| `search.html` + `search.js` | 48 | Live search with a 300 ms debounce |
| `lab-starter/` | 54–55 | Lab 4-2 starter: `register.html` + `js/app.js` |

## Lab 4-2 (slide 54)

Copy `lab-starter/js/app.js` into your group's pages, link it with `<script defer src="js/app.js"></script>` and add ≥ 3 features: validation, live filter, `<dialog>` modal. No inline `onclick`, no `var`.

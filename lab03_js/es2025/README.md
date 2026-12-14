# CH4-1 · JavaScript Basic – the "Updated 2026" slide examples (ES2025)

Slides: **CH4-1 – JavaScript Basic**. The screenshot slides use the older files one folder up (`../`).

| File | Slide | What it shows |
|------|-------|---------------|
| `browser/index.html` + `browser/main.js` | 13 | Separate `.js` file with `defer` |
| `browser/head_inline.html`, `browser/body_end.html` | 14 | `<script>` in `<head>` fails (h1 = null); at the end of `<body>` it works |
| `browser/module.html` | 15 | `type="module"` (open with Live Preview – modules do not run from `file://`) |
| `variables.js` | 21 | `const` / `let`, `typeof` |
| `scope.js` | 22–23 | Duplicate `let` = SyntaxError; `let` is block-scoped, `var` is not |
| `strings.js` | 26 | Template literals and conversions |
| `equality.js` | 28 | `===` vs `==` |
| `conditions.js` | 33 | `else if`, ternary, `switch` |
| `loops.js` | 35 | `for`, `for…of`, `forEach`, `while` |
| `objects-loop.js` | 37 | `Object.entries` / `keys` / `values` |
| `arrow.js` | 44 | Arrow functions, default + rest parameters |
| `callbacks.js` | 45 | Higher-order functions, `setTimeout`, `isLeapYear` |
| `arrays.js` | 47 | Array basics, number sort |
| `scores.js` | 49 | `map` · `filter` · `reduce` · `find` · `every` |
| `destructuring.js` | 50 | Object / array destructuring, swap |
| `spread.js` | 51 | Spread & rest, `structuredClone` |
| `objects.js` | 52 | Shorthand, methods, `?.` and `??` |
| `circle.js` | 55 | Class with `#private` and `static` fields, getter |
| `animals.js` | 57 | `class … extends`, `super`, override |
| `json.js` | 60 | `JSON.parse` / `JSON.stringify` |
| `students.js` | 61 | Printing the students array (data from `../student.js`) |
| `modules/` | 63–64 | ES modules `export` / `import` (`"type": "module"`), CommonJS `.cjs` |
| `errors.js` | 65 | `throw`, `try / catch / finally` |
| `exercises.js` | 68 | In-class exercises E1–E6 (start here) |
| `solutions.js` | 69 | Sample solutions (E3 and E5 as on the slide) |

## Run

```bash
git pull
cd lab03_js/es2025
node scores.js                 # run one file
node --watch exercises.js      # re-run on every save (slide 12)
cd modules && node main.js     # ES modules
```

Or paste a file into the browser console (F12 → Console). The slides show some lines as bare expressions (`rooms.length;`); in the files they are wrapped in `console.log(...)` so you see the result in the terminal.

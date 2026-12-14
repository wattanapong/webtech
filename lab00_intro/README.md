# CH1 · Lab 1 – Toolchain & HTTP inspection

Slides: **CH1 – Introduction to Web Technology**, slides 43–53.

| File | Slide | What it shows |
|------|-------|---------------|
| `server.mjs` | 47 | First Node.js web server, no packages (`node:http`, ES module) |
| `requests.http` | 46 | The same request from the VS Code REST Client extension |

## Run

```bash
git pull
cd lab00_intro
node --watch server.mjs        # --watch restarts on save, Ctrl+C stops
```

Open http://localhost:3000 with DevTools → Network (F12), then in a second terminal:

```bash
curl -I http://localhost:3000            # Windows PowerShell: curl.exe -I ...
curl -I https://example.com
curl -IL http://github.com               # find the 301 redirect
```

## Lab 1 checklist (slide 53)

1. `node -v` (v24+), `npm -v`, `git --version`
2. `git config --global --list` shows name, email, `init.defaultBranch=main`
3. Browser at `localhost:3000` + the terminal log (`GET /`)
4. Network panel: status, Protocol, response headers of the document request
5. Timing tab of one HTTPS request (DNS, TLS, TTFB)
6. `curl -I` output + the 301 from `curl -IL`

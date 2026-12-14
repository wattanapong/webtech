// Lab 5 · sample solution (CH5-1 slide 33) – try it yourself first!
// node:http only, no Express. Run: npm run dev
const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");

const HTML = { "Content-Type": "text/html; charset=utf-8" };
const JSON_TYPE = { "Content-Type": "application/json; charset=utf-8" };

// ≥ 5 items from your project domain (here: rooms for a booking system)
// Week 7: this array becomes a MySQL table
const items = [
  { id: 1, name: "Meeting room A", price: 50 },
  { id: 2, name: "Meeting room B", price: 80 },
  { id: 3, name: "Lab room 1104", price: 120 },
  { id: 4, name: "Seminar hall", price: 500 },
  { id: 5, name: "Study booth", price: 20 },
];

async function sendFile(res, name, status = 200) {
  const html = await fs.readFile(path.join(__dirname, "public", name), "utf8");
  res.writeHead(status, HTML);
  res.end(html);
}

function itemsPage(list, max) {
  const rows = list.map((p) => `<li>${p.name} – ${p.price} THB</li>`).join("");
  const title = max ? `Items up to ${max} THB` : "All items";
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
    <title>${title}</title></head><body>
    <h1>${title} (${list.length})</h1><ul>${rows}</ul>
    <p><a href="/items?max=100">max 100</a> · <a href="/items">all</a> · <a href="/">home</a></p>
    </body></html>`;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const { pathname, searchParams } = url;
  console.log(req.method, req.url);

  try {
    if (req.method !== "GET") {
      res.writeHead(405, HTML);
      return res.end("<h1>405 Method Not Allowed</h1>");
    }
    if (pathname === "/") return await sendFile(res, "index.html");
    if (pathname === "/about") return await sendFile(res, "about.html");
    if (pathname === "/api/items") {
      res.writeHead(200, JSON_TYPE);
      return res.end(JSON.stringify(items));
    }
    if (pathname === "/items") {
      const max = Number(searchParams.get("max"));
      const list = max > 0 ? items.filter((p) => p.price <= max) : items;
      res.writeHead(200, HTML);
      return res.end(itemsPage(list, max > 0 ? max : null));
    }
    return await sendFile(res, "404.html", 404);
  } catch (err) {
    console.error(err);
    res.writeHead(500, HTML);
    res.end("<h1>500 Server error</h1>");
  }
});

server.listen(3000, () => console.log("http://localhost:3000"));

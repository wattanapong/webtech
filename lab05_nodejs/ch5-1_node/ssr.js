const http = require("node:http");
const items = [
  { name: "Pen", price: 15 },
  { name: "Book", price: 250 },
];

function page(list) {
  const rows = list
    .map((p) => `<li>${p.name} – ${p.price} THB</li>`)
    .join("");
  return `<!DOCTYPE html><html><body>
    <h1>Items (${list.length})</h1><ul>${rows}</ul></body></html>`;
}

http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(page(items));
}).listen(3000);

const fs = require("node:fs/promises");
const path = require("node:path");

async function main() {
  const file = path.join(__dirname, "data", "items.json");
  const text = await fs.readFile(file, "utf8");
  const items = JSON.parse(text);
  console.log(items.length, "items");

  const log = path.join(__dirname, "log.txt");
  await fs.appendFile(log, `read at ${new Date()}\n`);
}

main().catch(console.error);

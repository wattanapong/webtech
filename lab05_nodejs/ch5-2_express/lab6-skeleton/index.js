const express = require("express");
const path = require("node:path");
const pages = require("./routes/pages");
const api = require("./routes/api");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public"),
  { extensions: ["html"] }));

// TODO (Lab 6 step 3): add your logger middleware here (CH5-2 slide 17)

app.use("/", pages);
app.use("/api", api);
app.use((req, res) => res.status(404).send("Not found"));

// TODO (Lab 6 step 5): 404.html page + error handler (CH5-2 slide 23)

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));

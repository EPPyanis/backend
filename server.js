const express = require("express");
const cors = require("cors");
const items = require("./data/cities");

const app = express();
const port = 3000;

let currentIndex = 0;

app.use(cors());

function buildResponse(index) {
  return {
    index,
    item: items[index],
    total: items.length
  };
}

app.get("/item", (req, res) => {
  res.json(buildResponse(currentIndex));
});

app.get("/item/next", (req, res) => {
  currentIndex = (currentIndex + 1) % items.length;
  res.json(buildResponse(currentIndex));
});

app.get("/item/prev", (req, res) => {
  currentIndex = (currentIndex - 1 + items.length) % items.length;
  res.json(buildResponse(currentIndex));
});

app.get("/item/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id) || id < 0 || id >= items.length) {
    return res.status(400).json({ error: "Invalid item index" });
  }
  currentIndex = id;
  res.json(buildResponse(currentIndex));
});

app.listen(port, () => {
  console.log(`Backend server running at http://localhost:${port}`);
});

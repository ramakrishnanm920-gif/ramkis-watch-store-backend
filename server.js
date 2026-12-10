require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = (process.env.FRONTEND_URL || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim());

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

let products = [
  { id: 1, name: "Classic Leather Watch", price: 4999 },
  { id: 2, name: "Smart Sport Watch", price: 7999 },
];

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// GET all
app.get("/api/products", (req, res) => res.json(products));

// POST create
app.post("/api/products", (req, res) => {
  const { name, price } = req.body;
  if (!name || price == null) {
    return res.status(400).json({ error: "name and price are required" });
  }
  const product = { id: Date.now(), name, price };
  products.push(product);
  res.status(201).json(product);
});

// PUT update
app.put("/api/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: "Not found" });
  Object.assign(product, req.body);
  res.json(product);
});

// DELETE
app.delete("/api/products/:id", (req, res) => {
  products = products.filter((p) => p.id !== Number(req.params.id));
  res.json({ message: "Deleted" });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

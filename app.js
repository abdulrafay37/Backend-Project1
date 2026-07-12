const express = require("express");
const app = express();

app.use(express.json());

// Welcome Route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to DecodeLabs Backend Project 1 🚀"
  });
});

// In-memory data (stateless server, no sessions)
let products = [
  { id: 1, name: "Laptop", price: 120000 },
  { id: 2, name: "Mouse", price: 2500 }
];

//  GET All Products
app.get("/products", (req, res) => {
  res.status(200).json(products);
});

//  GET Single Product by ID
app.get("/products/:id", (req, res) => {
  const productId = parseInt(req.params.id);
  const product = products.find(p => p.id === productId);

  if (!product) {
    return res.status(404).json({
      message: `Product with id ${productId} not found`
    });
  }

  res.status(200).json(product);
});

//  POST New Product
app.post("/products", (req, res) => {
  const newProduct = req.body;

  // Input Validation
  if (!newProduct.id || !newProduct.name || !newProduct.price) {
    return res.status(400).json({
      message: "Please provide id, name and price."
    });
  }

  // Duplicate ID check
  const exists = products.find(p => p.id === newProduct.id);
  if (exists) {
    return res.status(400).json({
      message: `Product with id ${newProduct.id} already exists`
    });
  }

  products.push(newProduct);

  res.status(201).json({
    message: "Product added successfully",
    product: newProduct
  });
});

//  404 Handler (for unknown routes)
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });
});

// Server Start
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
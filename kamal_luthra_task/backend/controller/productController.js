const Product = require("../models/Product");

// CREATE PRODUCT
exports.createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
};

// GET ALL PRODUCTS
exports.getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

// GET SINGLE PRODUCT
exports.getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.json(product);
};

// UPDATE PRODUCT
exports.updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(product);
};

// UPDATE STOCK (IN / OUT)
exports.updateStock = async (req, res) => {
  const { type, quantity } = req.body;

  const qty = Number(quantity);

  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  if (type === "IN") {
    product.stock += qty;
  } else if (type === "OUT") {
    product.stock -= qty;
  } else {
    return res.status(400).json({ message: "Invalid type (use IN or OUT)" });
  }

  await product.save();

  res.json(product);
};

// DELETE PRODUCT
exports.deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);

  res.json({ message: "Deleted" });
};
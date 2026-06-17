const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    name: String,
    sku: String,
    category: String,
    purchasePrice: Number,
    sellingPrice: Number,

    stock: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Product", ProductSchema);
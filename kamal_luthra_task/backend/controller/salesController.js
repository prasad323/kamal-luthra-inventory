
const Product = require("../models/Product");
const Sale = require("../models/Sale");
const CashBook = require("../models/CashBook");
const BankBook = require("../models/BankBook");

exports.createSale = async (req, res) => {
  try {
    const { productId, quantity, amount, paymentMethod } = req.body;

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.stock  < quantity) {
      return res.status(400).json({ message: "Insufficient stock" });
    }

    // 1. Create Sale
    const sale = await Sale.create(req.body);

    // 2. Reduce Stock
    product.stock  -= quantity;
    await product.save();

    // 3. PAYMENT LOGIC (IMPORTANT)

    if (paymentMethod === "CASH") {
      await CashBook.create({
        saleId: sale._id,
        description: "Sale Cash In",
        type: "IN",
        amount
      });
    }

    if (paymentMethod === "UPI" || paymentMethod === "NEFT") {
      await BankBook.create({
        saleId: sale._id,
        description: "Sale Bank In",
        type: "IN",
        amount,
        paymentMode: paymentMethod
      });
    }

    res.status(201).json({
      success: true,
      sale
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSales = async (req, res) => {
  try {
    const sales = await Sale.find().populate(
      "productId",
      "name sku sellingPrice"
    );

    res.status(200).json({
      success: true,
      count: sales.length,
      data: sales,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getSaleById = async (req, res) => {
  try {
    const sale = await Sale.findById(req.params.id).populate(
      "productId"
    );

    if (!sale) {
      return res.status(404).json({
        success: false,
        message: "Sale not found",
      });
    }

    res.status(200).json({
      success: true,
      data: sale,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Sale
exports.deleteSale = async (req, res) => {
  try {
    const sale = await Sale.findById(req.params.id);

    if (!sale) {
      return res.status(404).json({
        success: false,
        message: "Sale not found",
      });
    }

    await Sale.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Sale deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
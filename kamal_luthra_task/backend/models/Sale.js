const mongoose = require("mongoose");

const SaleSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
      trim: true
    },

    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true
    },

    quantity: {
      type: Number,
      required: true,
      min: 1
    },

    amount: {
      type: Number,
      required: true,
      min: 0
    },

    paymentMethod: {
      type: String,
      enum: ["CASH", "UPI", "NEFT"],
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Sale", SaleSchema);
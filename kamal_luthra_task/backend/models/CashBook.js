const mongoose = require("mongoose");

const CashBookSchema = new mongoose.Schema(
  {
    saleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Sale"
    },

    description: {
      type: String,
      required: true,
      trim: true
    },

    type: {
      type: String,
      enum: ["IN", "OUT"],
      required: true
    },

    amount: {
      type: Number,
      required: true,
      min: 0
    },

    balance: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("CashBook", CashBookSchema);
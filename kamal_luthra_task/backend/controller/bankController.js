const BankBook = require("../models/BankBook");

exports.createBankEntry = async (req, res) => {
  try {
    const { type, amount } = req.body;
    
    // Get last entry to calculate new balance
    const lastEntry = await BankBook.findOne().sort({ createdAt: -1 });
    const lastBalance = lastEntry ? lastEntry.balance : 0;
    
    const newBalance = type === "IN" ? lastBalance + amount : lastBalance - amount;
    
    const bankEntry = await BankBook.create({
      ...req.body,
      balance: newBalance
    });

    res.status(201).json({ success: true, data: bankEntry });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getBankEntries = async (req, res) => {
  try {
    
    const entries = await BankBook.find()
      .populate("saleId", "customerName") 
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: entries.length, data: entries });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.getBankEntryById = async (req, res) => {
  try {
    const entry = await BankBook.findById(req.params.id);

    if (!entry) {
      return res.status(404).json({
        success: false,
        message: "Entry not found",
      });
    }

    res.status(200).json({
      success: true,
      data: entry,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateBankEntry = async (req, res) => {
  try {
    const entry = await BankBook.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      success: true,
      data: entry,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteBankEntry = async (req, res) => {
  try {
    await BankBook.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Bank entry deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
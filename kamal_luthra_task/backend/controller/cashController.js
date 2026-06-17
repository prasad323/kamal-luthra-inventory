const CashBook = require("../models/CashBook");

exports.createCashEntry = async (req, res) => {
  try {
    const cashEntry = await CashBook.create(req.body);

    res.status(201).json({
      success: true,
      data: cashEntry,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getCashEntries = async (req, res) => {
  try {
    const entries = await CashBook.find()
      .populate("saleId", "customerName") 
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: entries });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getCashEntryById = async (req, res) => {
  try {
    const entry = await CashBook.findById(req.params.id);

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

exports.updateCashEntry = async (req, res) => {
  try {
    const entry = await CashBook.findByIdAndUpdate(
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

exports.deleteCashEntry = async (req, res) => {
  try {
    await CashBook.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Cash entry deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
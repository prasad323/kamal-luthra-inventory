const Product = require("../models/Product");
const Sale = require("../models/Sale");
const CashBook = require("../models/CashBook");
const BankBook = require("../models/BankBook");


exports.getDashboardSummary = async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();

    // 1. Calculate Active Stock Level Across All Products
    const totalStockResult = await Product.aggregate([
      {
        $group: {
          _id: null,
          totalStock: { $sum: "$stock" } 
        }
      }
    ]);

    // 2. Calculate Total Lifetime Sales Volume
    const totalSalesResult = await Sale.aggregate([
      {
        $group: {
          _id: null,
          totalSales: { $sum: "$amount" }
        }
      }
    ]);

    // 3. Calculate Total Stock Out from your Sales Records (Qty of Sold Items)
    const totalStockOutResult = await Sale.aggregate([
      {
        $group: {
          _id: null,
          totalStockOut: { $sum: "$quantity" }
        }
      }
    ]);

    // 4. Calculate Net Cash Balance (IN - OUT)
    const cashResult = await CashBook.aggregate([
      {
        $group: {
          _id: null,
          balance: {
            $sum: {
              $cond: [
                { $eq: ["$type", "IN"] }, 
                "$amount", 
                { $multiply: ["$amount", -1] }
              ]
            }
          }
        }
      }
    ]);

    // 5. Calculate Net Bank Balance (IN - OUT)
    const bankResult = await BankBook.aggregate([
      {
        $group: {
          _id: null,
          balance: {
            $sum: {
              $cond: [
                { $eq: ["$type", "IN"] }, 
                "$amount", 
                { $multiply: ["$amount", -1] }
              ]
            }
          }
        }
      }
    ]);

    // 6. Calculate True "Stock In" mathematically: Current Stock + Stock Out
    const calculatedStockOut = totalStockOutResult[0]?.totalStockOut || 0;
    const currentStock = totalStockResult[0]?.totalStock || 0;
    const calculatedStockIn = currentStock + calculatedStockOut;

    res.json({
      success: true,
      data: {
        totalProducts,
        totalStock: currentStock,
        totalSales: totalSalesResult[0]?.totalSales || 0,
        cashBalance: cashResult[0]?.balance || 0,
        bankBalance: bankResult[0]?.balance || 0,
        stockIn: calculatedStockIn,      // ✨ Sent to frontend
        stockOut: calculatedStockOut    // ✨ Sent to frontend
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ===============================
// 📌 LOW STOCK PRODUCTS
// ===============================
exports.getLowStock = async (req, res) => {
  try {
    // FIXED: Changed "quantity" constraint match to check the correct field "stock"
    const lowStockProducts = await Product.find({
      stock: { $lte: 10 } 
    });

    res.json({
      success: true,
      data: lowStockProducts
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ===============================
// 📌 SALES MONTHLY CHART
// ===============================
exports.getSalesChart = async (req, res) => {
  try {
    // 1. Get Sales Data
    const salesData = await Sale.aggregate([
      { $group: { _id: { $month: "$createdAt" }, sales: { $sum: "$amount" } } }
    ]);

    // 2. Get Inventory Logs (Assuming you have an InventoryLog model)
    const logData = await Product.aggregate([
      { $group: { 
          _id: { $month: "$createdAt" }, 
          stockIn: { $sum: { $cond: [{ $eq: ["$type", "IN"] }, "$quantity", 0] } },
          stockOut: { $sum: { $cond: [{ $eq: ["$type", "OUT"] }, "$quantity", 0] } }
      }}
    ]);

    // 3. Merge data into a single array indexed by month
    const combined = {};
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    salesData.forEach(s => {
      combined[s._id] = { month: months[s._id - 1], sales: s.sales, stockIn: 0, stockOut: 0 };
    });

    logData.forEach(l => {
      if (!combined[l._id]) combined[l._id] = { month: months[l._id - 1], sales: 0 };
      combined[l._id].stockIn = l.stockIn || 0;
      combined[l._id].stockOut = l.stockOut || 0;
    });

    res.json({ success: true, data: Object.values(combined).sort((a, b) => a.month - b.month) });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getDashboardByRole = async (req, res) => {
  try {
    const role = req.user.role;
    let response = {};

    if (role === "admin") {
      response = {
        type: "admin",
        cards: ["products", "stock", "sales", "cash", "bank"],
        charts: ["sales-bar", "stock-bar", "profit-bar"]
      };
    }

    if (role === "accountant") {
      response = {
        type: "accountant",
        cards: ["cash", "bank", "expenses"],
        charts: ["cash-flow", "bank-flow", "monthly-expense"]
      };
    }

    if (role === "sales") {
      response = {
        type: "sales",
        cards: ["my-sales", "targets"],
        charts: ["my-performance-bar", "top-products"]
      };
    }

    res.json({
      success: true,
      data: response
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
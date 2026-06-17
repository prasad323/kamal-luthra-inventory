const authRoutes = require("./routes/authRoutes");

const productsRoutes  = require("./routes/productRoutes")
const dashboardRoutes = require("./routes/dashboardRoutes");

const salesRoutes = require("./routes/salesRoutes")
const cashRoutes = require("./routes/cashRoutes")
const bankRoutes = require("./routes/bankRoutes")



module.exports = function(app) {
  app.use("/api/auth", authRoutes);
  app.use("/api/products", productsRoutes);
  app.use("/api/sales", salesRoutes);
  app.use("/api/cashbook", cashRoutes);
  app.use("/api/bankbook", bankRoutes);
  app.use("/api/dashboard", dashboardRoutes);
};
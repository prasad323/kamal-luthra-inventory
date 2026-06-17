const express = require("express");
const router = express.Router();

const {
  getDashboardSummary,
  getSalesChart,
  getLowStock,
  getDashboardByRole
} = require("../controller/dashboardController");

const { protect,allowRoles } = require("../middleware/authMiddleware");

router.get(
  "/summary",
  protect,
  allowRoles("admin", "accountant","sales"),
  getDashboardSummary
);
router.get(
  "/sales-chart",
  protect,
  allowRoles("admin", "accountant", "sales"),
  getSalesChart
);
router.get(
  "/low-stock",
  protect,
  allowRoles("admin", "sales"),
  getLowStock
);

router.get("/role", protect, allowRoles("admin", "accountant", "sales"), getDashboardByRole);

module.exports = router;
const express = require("express");
const router = express.Router();
const { protect, allowRoles } = require("../middleware/authMiddleware"); // ✅ ADD THIS

const {
  createSale,
  getSales,
  getSaleById,
  deleteSale
} = require("../controller/salesController");

router.post("/", protect, allowRoles("admin", "sales"), createSale);

router.get("/", protect, allowRoles("admin", "sales", "accountant"), getSales);

router.get("/:id", protect, allowRoles("admin", "sales"), getSaleById);

router.delete("/:id", protect, allowRoles("admin"), deleteSale);
module.exports = router;
const express = require("express");
const router = express.Router();
const { protect, allowRoles } = require("../middleware/authMiddleware"); // ✅ ADD THIS

const {
  createCashEntry,
  getCashEntries,
  getCashEntryById,
  updateCashEntry,
  deleteCashEntry
} = require("../controller/cashController");

router.post("/", protect, allowRoles("admin", "accountant"), createCashEntry);

router.get("/", protect, allowRoles("admin", "accountant"), getCashEntries);

router.get("/:id", protect, allowRoles("admin", "accountant"), getCashEntryById);

router.put("/:id", protect, allowRoles("admin", "accountant"), updateCashEntry);

router.delete("/:id", protect, allowRoles("admin"), deleteCashEntry);
module.exports = router;
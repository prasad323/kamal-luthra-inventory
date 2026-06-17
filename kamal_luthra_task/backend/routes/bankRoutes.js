const express = require("express");
const router = express.Router();
const { protect, allowRoles } = require("../middleware/authMiddleware");
const {
  createBankEntry,
  getBankEntries,
  getBankEntryById,
  updateBankEntry,
  deleteBankEntry
} = require("../controller/bankController");

router.post("/", protect, allowRoles("admin", "accountant"), createBankEntry);

router.get("/", protect, allowRoles("admin", "accountant"), getBankEntries);

router.get("/:id", protect, allowRoles("admin", "accountant"), getBankEntryById);

router.put("/:id", protect, allowRoles("admin", "accountant"), updateBankEntry);

router.delete("/:id", protect, allowRoles("admin"), deleteBankEntry);;

module.exports = router;
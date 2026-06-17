const express = require("express");
const router = express.Router();

const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  updateStock
} = require("../controller/productController");

const { protect, allowRoles } = require("../middleware/authMiddleware");

router.post("/", protect, allowRoles("admin", "sales"), createProduct);
router.get("/", protect, allowRoles("admin", "sales"), getProducts);

// GET BY ID
router.get("/:id", protect, allowRoles("admin", "sales"), getProductById);

// UPDATE PRODUCT
router.put("/:id", protect, allowRoles("admin", "sales"), updateProduct);

// DELETE PRODUCT
router.delete("/:id", protect, allowRoles("admin"), deleteProduct);

// STOCK UPDATE
router.patch("/stock/:id", protect, allowRoles("admin", "sales"), updateStock);

module.exports = router;
const express = require("express");
const router = express.Router();
const User = require("../models/User"); // Ensure Model is imported
const { register, login, getUsers,updateUser,deleteUser } = require("../controller/authController");
const { protect, allowRoles } = require("../middleware/authMiddleware");

router.post("/register", protect, allowRoles("admin"), register);
router.get("/users", protect, allowRoles("admin"), getUsers); 
router.patch("/users/:id", protect, allowRoles("admin"), updateUser);
router.delete("/users/:id", protect, allowRoles("admin"), deleteUser);
router.post("/login", login);

module.exports = router;
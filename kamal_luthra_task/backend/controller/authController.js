
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");



exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || "sales" // FIXED: Default to sales
    });

    res.status(201).json({ success: true, message: "User created", user });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ADD THIS: Explicit controller for fetching users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password"); // Never send passwords!
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) return res.status(404).json({ message: "User not found" });

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) return res.status(400).json({ message: "Wrong password" });

  const token = jwt.sign(
    { id: user._id, role: user.role },
    "SECRET_KEY",
    { expiresIn: "1d" }
  );

  res.json({
    token,
    user: {
      name: user.name,
      role: user.role
    }
  });
};

exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, role } = req.body;
    
    // Find user and update
    const updatedUser = await User.findByIdAndUpdate(
      id, 
      { name, email, role }, 
      { new: true, runValidators: true }
    );
    
    if (!updatedUser) return res.status(404).json({ message: "User not found" });
    
    res.json({ success: true, user: updatedUser });
  } catch (error) {
    res.status(500).json({ message: "Update failed", error: error.message });
  }
};

// DELETE USER
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await User.findByIdAndDelete(id);
    
    if (!deletedUser) return res.status(404).json({ message: "User not found" });
    
    res.json({ success: true, message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed", error: error.message });
  }
};
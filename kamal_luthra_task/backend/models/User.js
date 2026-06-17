

const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: {
    type: String,
    enum: ["admin", "accountant", "sales"],
    default: "sales"
  }
});

module.exports = mongoose.model("User", UserSchema);
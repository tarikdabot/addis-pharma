// This file contains the schema for the Admin model.
const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone_number: { type: String, required: true },   
    password: { type: String, required: true }, // plain text for now
    role: { type: String, default: "admin" },
  admin_info: {
    privileges: [String],
  },
    created_at: { type: Date, default: Date.now },
});

// export the model
module.exports = mongoose.model("Admin", adminSchema);
const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true }, // e.g. Antibiotic, Painkiller
    description: { type: String },
    price: { type: Number, required: true },
    stock: { type: Number, default: 0 },
    manufacturer: { type: String },
    expiry_date: { type: Date },
    image: { type: String }, // medicine photo path
    created_at: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Medicine", medicineSchema);

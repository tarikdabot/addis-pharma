const mongoose = require("mongoose");

const supplierSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  phone_number: { type: String, required: true },
  password: { type: String, required: true }, // plain text for now
  role: { type: String, default: "supplier" },

  supplier_info: {
    first_name: String,
    last_name: String,
    gender: { type: String, enum: ["male", "female", "other"] },
    profile_picture: String,
    company_name: String,
    business_type: {
      type: String,
      enum: ["Manufacturer", "Importer", "Distributor", "Wholesaler"],
    },
    city: String,
    sub_city: String,
    primary_contact: String,
    license_number: String,
    license_document: String,
    is_verified: { type: Boolean, default: false },
  },
 
   
  created_at: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Supplier", supplierSchema);

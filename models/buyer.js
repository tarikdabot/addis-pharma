// buyer.js file contains the schema for the buyer model.
const mongoose = require("mongoose");
const { create } = require("./Medicine");

const buyerSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  phone_number: { type: String, required: true },
  password: { type: String, required: true }, // plain text for now
  role: { type: String, default: "buyer" },
   buyer_info: {
    first_name: { type: String },
    last_name: { type: String },
    company_name: { type: String }, // optional
    city: { type: String },
    phone_number: { type: String },
  },
  created_at: { type: Date, default: Date.now },
});

// export the model
module.exports = mongoose.model("Buyer", buyerSchema);
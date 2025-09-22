const Supplier = require("../models/Supplier"); // Your Mongoose model

// Check if supplier exists by email
const checkSupplierExists = async (email) => {
  const existing = await Supplier.findOne({ email });
  return !!existing;
};

// Add new supplier
const addSupplier = async (data) => {
  const newSupplier = new Supplier({
    email: data.email,
    phone_number: data.phone_number,
    password: data.password, // plain text for now
    supplier_info: {
      ...data.supplier_info,
      is_verified: false,
    },
  });

  await newSupplier.save();
  return newSupplier;
};

// Get all suppliers
const getAllSuppliers = async () => {
  return await Supplier.find();
};

// Get supplier by email
const getSupplierByEmail = async (email) => {
  return await Supplier.findOne({ email });
};

module.exports = {
  checkSupplierExists,
  addSupplier,
  getAllSuppliers,
  getSupplierByEmail,
};

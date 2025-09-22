const User = require("../models/buyer");

// Check if buyer exists
const checkBuyerExists = async (email) => {
  const existing = await User.findOne({ email });
  return !!existing;
};

// Add new buyer
const addBuyer = async (data) => {
  const newBuyer = new User({
    email: data.email,
    phone_number: data.phone_number,
    password: data.password,
    roles: ["buyer"],
    buyer_info: data.buyer_info,
  });
  await newBuyer.save();
  return newBuyer;
};

// Get all buyers
const getAllBuyers = async () => {
  return await User.find({ roles: "buyer" });
};

// Get buyer by email
const getBuyerByEmail = async (email) => {
  return await User.findOne({ email, roles: "buyer" });
};

module.exports = {
  checkBuyerExists,
  addBuyer,
  getAllBuyers,
  getBuyerByEmail,
};

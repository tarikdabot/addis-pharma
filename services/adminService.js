const User = require("../models/Admin");

// Check if admin exists by email
const checkAdminExists = async (email) => {
  const existing = await User.findOne({ email, roles: "admin" });
  return !!existing;
};

// Add new admin
const addAdmin = async (data) => {
  const newAdmin = new User({
    name: data.name,
    email: data.email,
    phone_number: data.phone_number,
    password: data.password,
    roles: ["admin"],
    admin_info: {
      privileges: data.admin_info?.privileges || [],
      assigned_by: data.admin_info?.assigned_by || null,
    },
  });
  await newAdmin.save();
  return newAdmin;
};

// Get all admins
const getAllAdmins = async () => {
  return await User.find({ roles: "admin" });
};

// Get admin by email
const getAdminByEmail = async (email) => {
  return await User.findOne({ email, roles: "admin" });
};

// Assign privileges to admin
const assignPrivileges = async (adminId, privileges) => {
  return await User.findByIdAndUpdate(
    adminId,
    { "admin_info.privileges": privileges },
    { new: true }
  );
};

module.exports = {
  checkAdminExists,
  addAdmin,
  getAllAdmins,
  getAdminByEmail,
  assignPrivileges,
};


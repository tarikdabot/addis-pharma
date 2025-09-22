const {
  checkAdminExists,
  addAdmin,
  getAllAdmins,
  getAdminByEmail,
  assignPrivileges,
} = require("../services/adminService");

// Register new admin
const registerAdmin = async (req, res) => {
  try {
    const exists = await checkAdminExists(req.body.email);
    if (exists)
      return res.status(409).json({ message: "Admin already exists" });

    const admin = await addAdmin(req.body);
    res
      .status(201)
      .json({ message: "Admin registered successfully", data: admin });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Get all admins
const getAllAdminsController = async (req, res) => {
  try {
    const admins = await getAllAdmins();
    res
      .status(200)
      .json({ message: "Admins retrieved successfully", data: admins });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Get admin by email
const getAdminByEmailController = async (req, res) => {
  try {
    const admin = await getAdminByEmail(req.params.email);
    if (!admin) return res.status(404).json({ message: "Admin not found" });

    res
      .status(200)
      .json({ message: "Admin retrieved successfully", data: admin });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Assign privileges to admin
const assignPrivilegesController = async (req, res) => {
  try {
    const updatedAdmin = await assignPrivileges(
      req.params.id,
      req.body.privileges
    );
    res.status(200).json({ message: "Privileges updated", data: updatedAdmin });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  registerAdmin,
  getAllAdminsController,
  getAdminByEmailController,
  assignPrivilegesController,
};

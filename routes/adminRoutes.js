const express = require("express");
const router = express.Router();

const {
  registerAdmin,
  getAllAdminsController,
  getAdminByEmailController,
  assignPrivilegesController,
} = require("../controllers/adminController");

// Register new admin
router.post("/register", registerAdmin);

// Get all admins
router.get("/", getAllAdminsController);

// Get admin by email
router.get("/:email", getAdminByEmailController);

// Assign privileges
router.put("/:id/privileges", assignPrivilegesController);

module.exports = router;

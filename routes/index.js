const express = require("express");
const router = express.Router();

// Import supplier routes
const supplierRoutes = require("./supplierRoutes");
const medicineRoutes = require("./medicineRoutes");
const buyerRoutes = require("./buyerRoutes");
const adminRoutes = require("./adminRoutes");

// Use routes
router.use("/suppliers", supplierRoutes);
// Use medicine routes
router.use("/medicines", medicineRoutes);
// Use buyer routes
router.use("/buyers", buyerRoutes);
// Use admin routes
router.use("/admins", adminRoutes);

module.exports = router;

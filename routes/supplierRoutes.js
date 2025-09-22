const express = require("express");
const router = express.Router();
const {
  registerSupplier,
  getAllSuppliersController,
  getSupplierByEmailController,
} = require("../controllers/supplierController");
const upload = require("../configs/upload");

// Register new supplier with files
router.post(
  "/register",
  upload.fields([
    { name: "profile_picture", maxCount: 1 },
    { name: "license_document", maxCount: 1 },
  ]),
  registerSupplier
);

// Get all suppliers
router.get("/getAll", getAllSuppliersController);

// Get supplier by email
router.get("/:email", getSupplierByEmailController);

module.exports = router;

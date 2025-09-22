const express = require("express");
const router = express.Router();
const upload = require("../configs/upload"); // same multer config as supplier

const {
  registerMedicine,
  getAllMedicinesController,
  getMedicineByIdController,
  updateMedicineController,
  deleteMedicineController,
} = require("../controllers/medicineController");

// Register new medicine (with image)
router.post("/register", upload.single("image"), registerMedicine);

// Get all medicines
router.get("/get", getAllMedicinesController);

// Get medicine by ID
router.get("/:id", getMedicineByIdController);

// Update medicine (with optional new image)
router.put("/:id", upload.single("image"), updateMedicineController);

// Delete medicine
router.delete("/:id", deleteMedicineController);

module.exports = router;

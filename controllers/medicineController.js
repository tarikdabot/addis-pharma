const {
  addMedicine,
  getAllMedicines,
  getMedicineById,
  updateMedicine,
  deleteMedicine,
} = require("../services/medicineService");

const registerMedicine = async (req, res) => {
  try {
    console.log("REQ FILE:", req.file); // <-- debug file upload
    if (req.file) {
      req.body.image = "uploads/test/" + req.file.filename;
    }
    const medicine = await addMedicine(req.body);
    res
      .status(201)
      .json({ message: "Medicine added successfully", data: medicine });
  } catch (error) {
    console.error("Error in registerMedicine:", error);
    res.status(500).json({ message: error });
  }
};


const getAllMedicinesController = async (req, res) => {
  try {
    const medicines = await getAllMedicines();
    res.status(200).json({ message: "Medicines retrieved", data: medicines });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const getMedicineByIdController = async (req, res) => {
  try {
    const medicine = await getMedicineById(req.params.id);
    if (!medicine) return res.status(404).json({ message: "Not found" });
    res.status(200).json({ message: "Medicine retrieved", data: medicine });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const updateMedicineController = async (req, res) => {
  try {
    if (req.file) {
      req.body.image = "uploads/medicines/" + req.file.filename;
    }
    const medicine = await updateMedicine(req.params.id, req.body);
    res.status(200).json({ message: "Medicine updated", data: medicine });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const deleteMedicineController = async (req, res) => {
  try {
    await deleteMedicine(req.params.id);
    res.status(200).json({ message: "Medicine deleted" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  registerMedicine,
  getAllMedicinesController,
  getMedicineByIdController,
  updateMedicineController,
  deleteMedicineController,
};

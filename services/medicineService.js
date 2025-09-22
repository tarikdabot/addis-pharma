const Medicine = require("../models/Medicine");

const addMedicine = async (data) => {
  const medicine = new Medicine(data);
  return await medicine.save();
};

const getAllMedicines = async () => {
  return await Medicine.find();
};

const getMedicineById = async (id) => {
  return await Medicine.findById(id);
};

const updateMedicine = async (id, data) => {
  return await Medicine.findByIdAndUpdate(id, data, { new: true });
};

const deleteMedicine = async (id) => {
  return await Medicine.findByIdAndDelete(id);
};

module.exports = {
  addMedicine,
  getAllMedicines,
  getMedicineById,
  updateMedicine,
  deleteMedicine,
};

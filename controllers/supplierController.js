const {
  checkSupplierExists,
  addSupplier,
  getAllSuppliers,
  getSupplierByEmail,
} = require("../services/supplierService");

// Register supplier with uploaded files
const registerSupplier = async (req, res) => {
  try {
    const exists = await checkSupplierExists(req.body.email);
    if (exists)
      return res.status(409).json({ message: "Supplier already exists" });

    // Ensure supplier_info exists
    if (!req.body.supplier_info) req.body.supplier_info = {};

    const files = req.files || {};

    if (files.profile_picture) {
      req.body.supplier_info.profile_picture =
        "uploads/" + files.profile_picture[0].filename;
    }
    if (files.license_document) {
      req.body.supplier_info.license_document = "uploads/" + files.license_document[0].filename;
    }

    const supplier = await addSupplier(req.body);
    res
      .status(201)
      .json({ message: "Supplier registered successfully", data: supplier });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Get all suppliers
const getAllSuppliersController = async (req, res) => {
  try {
    const suppliers = await getAllSuppliers();
    res
      .status(200)
      .json({ message: "Suppliers retrieved successfully", data: suppliers });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Get supplier by email
const getSupplierByEmailController = async (req, res) => {
  try {
    const supplier = await getSupplierByEmail(req.params.email);
    if (!supplier)
      return res.status(404).json({ message: "Supplier not found" });

    res
      .status(200)
      .json({ message: "Supplier retrieved successfully", data: supplier });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  registerSupplier,
  getAllSuppliersController,
  getSupplierByEmailController,
};

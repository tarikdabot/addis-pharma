const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Ensure medicine upload folder exists
const uploadDir = path.join(__dirname, "../uploads/medicines");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

// Storage engine for medicines
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

// File filter (only images allowed)
const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Invalid file type. Only JPG/PNG allowed."), false);
  }
};

// Export upload middleware
const uploadMedicine = multer({ storage, fileFilter });

module.exports = uploadMedicine;

const express = require("express");
const router = express.Router();

const {
  registerBuyer,
  getAllBuyersController,
  getBuyerByEmailController,
} = require("../controllers/buyerController");

// Register buyer
router.post("/register", registerBuyer);

// Get all buyers
router.get("/", getAllBuyersController);

// Get buyer by email
router.get("/:email", getBuyerByEmailController);

// get buyer by id (for internal use, not exposed as route)
// router.get("/id/:id", getBuyerByIdController);

module.exports = router;

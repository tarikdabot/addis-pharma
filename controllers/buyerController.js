const {
  checkBuyerExists,
  addBuyer,
  getAllBuyers,
  getBuyerByEmail,
} = require("../services/buyerService");

// Register new buyer
const registerBuyer = async (req, res) => {
  try {
    const exists = await checkBuyerExists(req.body.email);
    if (exists)
      return res.status(409).json({ message: "Buyer already exists" });

    const buyer = await addBuyer(req.body);
    res
      .status(201)
      .json({ message: "Buyer registered successfully", data: buyer });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Get all buyers
const getAllBuyersController = async (req, res) => {
  try {
    const buyers = await getAllBuyers();
    res
      .status(200)
      .json({ message: "Buyers retrieved successfully", data: buyers });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Get buyer by email
const getBuyerByEmailController = async (req, res) => {
  try {
    const buyer = await getBuyerByEmail(req.params.email);
    if (!buyer) return res.status(404).json({ message: "Buyer not found" });

    res
      .status(200)
      .json({ message: "Buyer retrieved successfully", data: buyer });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  registerBuyer,
  getAllBuyersController,
  getBuyerByEmailController,
};

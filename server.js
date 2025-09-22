const express = require("express");
const dotenv = require("dotenv");
const bodyParser = require("body-parser");
const connectDB = require("./configs/db");

dotenv.config();
const app = express();
app.use(bodyParser.json());

// Connect DB
connectDB();

// Use central route manager
const routes = require("./routes/index");
app.use("/api", routes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

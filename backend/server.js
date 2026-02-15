const express = require("express");
const cors = require("cors");
require("dotenv").config();
require("./src/config/db");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", require("./src/routes/authRoutes"));
app.use("/api/transactions", require("./src/routes/transactionRoutes"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

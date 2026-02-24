require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
// app.use("/api/dashboard", require("./routes/dashboardRoutes"));
app.use("/api/dashboard", require("./routes/dashboardRoutes"));


app.listen(8000, () => {
  console.log("Server running on port 8000");
});

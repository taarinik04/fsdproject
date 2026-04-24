const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/user");
const adminRoutes = require("./routes/admin");

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/admin", adminRoutes);

// DATABASE CONNECTION
mongoose.connect("mongodb://127.0.0.1:27017/iam_project")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// START SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
require("dotenv").config();
const visitorRoutes = require("./routes/visitorRoutes");
const path = require("path");
const authRoutes = require("./routes/authRoutes");
app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/visitors", visitorRoutes);
app.use("/api/auth", authRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");

    app.listen(5000, "0.0.0.0", () => {
      console.log(`Server running on port ${5000}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error);
  });

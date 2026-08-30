const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const authenticateToken = require("../middleware/authMiddleware");
const Staff = require("../models/Staff");
const router = express.Router();

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const staff = await Staff.findOne({ email });
    if (!staff) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const passwordMatch = await bcrypt.compare(password, staff.password);
    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign({ id: staff._id, role: staff.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );
    res.json({
      message: "Login successful",
      token,
      staff: {
        id: staff._id,
        name: staff.name,
        email: staff.email,
        role: staff.role,
      },
    });

  } catch (error) {
    console.log("error========>",error);
    res.status(500).json({ message: "Login failed" });
  }
});

router.get("/me", authenticateToken, async (req, res) => {
  //  const staff = await Staff.findById(req.user.id)
  //           .select("-password");

  //       if (!staff) {
  //           return res.status(404).json({
  //               message: "Staff not found",
  //           });
  //       }

  // console.log("================>Staff",staff)
  res.json({
    message: "You are authenticated",
    user: req.user,
  });
});

module.exports = router;
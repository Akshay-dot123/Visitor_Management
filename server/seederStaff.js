const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const Staff = require("./models/Staff");

const createStaff = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const hashedPassword = await bcrypt.hash(
      "password123",
      10
    );

    await Staff.create({
      email: "manager@park.com",
      password: hashedPassword,
    });

    console.log("Staff created successfully");
    await mongoose.disconnect();
  } catch (error) {
    console.error(error);
  }
};

createStaff();
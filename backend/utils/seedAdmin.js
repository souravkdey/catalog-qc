require("dotenv").config();

const User = require("../models/User");
const connectDB = require("../config/db");
const bcrypt = require("bcrypt");

const seedAdmin = async () => {
  try {
    await connectDB();

    const existingAdmin = await User.findOne({
      email: "admin@example.com",
    });

    if (existingAdmin) {
      console.log("Admin already exists");
      return;
    }

    const hashedPassword = await bcrypt.hash("CatalogAdmin@123", 10);

    const adminUser = await User.create({
      name: "System Administrator",
      email: "admin@example.com",
      password: hashedPassword,
      role: "admin",
    });

    console.log("Admin created:", adminUser.email);
  } catch (error) {
    console.error(error);
  }
};
seedAdmin();

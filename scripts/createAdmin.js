import mongoose from "mongoose";
import { connectDB } from "../lib/db.js";
import Admin from "../lib/models/Admin.js";
import { hashPassword } from "../lib/password.js";

async function createAdmin() {
  await connectDB();

  const email = "admin@getair.com";
  const password = "admin123";

  const existing = await Admin.findOne({ email });
  if (existing) {
    console.log("Admin already exists");
    process.exit();
  }

  const admin = new Admin({
    email,
    password: await hashPassword(password),
  });

  await admin.save();
  console.log("Admin created successfully");
  process.exit();
}

createAdmin();

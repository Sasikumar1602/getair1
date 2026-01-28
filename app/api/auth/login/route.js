import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Admin from "../../../../lib/models/Admin";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req) {
  try {
    console.log("🔹 Login API hit");

    await connectDB();
    console.log("✅ DB connected");

    const { email, password } = await req.json();
    console.log("📩 Payload:", email);

    const admin = await Admin.findOne({ email });
    console.log("👤 Admin found:", !!admin);

    if (!admin) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    console.log("🔐 Password match:", isMatch);

    if (!isMatch) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET missing");
    }

    const token = jwt.sign(
      { id: admin._id, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return NextResponse.json({ token }, { status: 200 });
  } catch (error) {
    console.error("❌ LOGIN ERROR:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

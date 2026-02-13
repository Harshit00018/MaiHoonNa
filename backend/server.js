const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

/* ================= CORS CONFIG (PRODUCTION SAFE) ================= */

const allowedOrigins = [
  "http://localhost:5173",
  process.env.FRONTEND_URL,
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
}));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

/* ================= MONGODB CONNECTION ================= */

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected ✅");
  })
  .catch((err) => {
    console.error("MongoDB Connection Error ❌", err);
    process.exit(1);
  });


/* ================= MONGOOSE SCHEMA ================= */

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  gender: { type: String, required: true },
  age: { type: Number, required: true },
  email: { type: String, required: true },
  address: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const User = mongoose.model("User", userSchema);

/* ================= EMAIL CONFIG ================= */

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/* ================= ROUTES ================= */

app.post("/submit-form", async (req, res) => {
  try {
    const { name, gender, age, email, address } = req.body;

    if (!name || !gender || !age || !email || !address) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // ✅ Save to MongoDB
    const newUser = new User({ name, gender, age, email, address });
    await newUser.save();

    // ✅ Send Email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.RECIPIENT_EMAIL,
      subject: `New MaiHoonNa Submission - ${name}`,
      html: `
        <h2 style="color:#F97316;">New Waitlist Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Gender:</strong> ${gender}</p>
        <p><strong>Age:</strong> ${age}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Address:</strong> ${address}</p>
        <hr/>
        <p>Submitted on: ${new Date().toLocaleString("en-IN", {
          timeZone: "Asia/Kolkata",
        })}</p>
      `,
    });

    res.status(200).json({
      success: true,
      message: "Saved to MongoDB and Email Sent ✅",
    });

  } catch (error) {
    console.error("Server Error ❌", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

/* ================= HEALTH CHECK ================= */

app.get("/health", (req, res) => {
  res.json({ status: "Server running successfully 🚀" });
});

/* ================= START SERVER ================= */

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const multer = require("multer")
const nodemailer = require("nodemailer")
const authRoutes = require("./routes/authRoutes");
const fs = require("fs")
const path = require("path")

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());


app.use("/api", authRoutes);


// Sample route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Connect to MongoDB and start server
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log("MongoDB connected");
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error("MongoDB connection failed:", err.message);
});



const upload = multer({ dest: "uploads/" })

app.post("/api/apply-doctor", upload.single("photo"), async (req, res) => {
  const {
    name,
    specialization,
    experience,
    fees,
    rating,
    location,
    availableDays,
    timeSlots,
    bio,
  } = req.body

   const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  })

  const emailHtml = `
    <h2>New Doctor Application</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Specialization:</strong> ${specialization}</p>
    <p><strong>Experience:</strong> ${experience} years</p>
    <p><strong>Fees:</strong> ₹${fees}</p>
    <p><strong>Rating:</strong> ${rating}</p>
    <p><strong>Location:</strong> ${location}</p>
    <p><strong>Available Days:</strong> ${availableDays}</p>
    <p><strong>Time Slots:</strong> ${timeSlots}</p>
    <p><strong>Bio:</strong><br/> ${bio}</p>
  `

  const attachments = req.file
    ? [
        {
          filename: req.file.originalname,
          path: req.file.path,
        },
      ]
    : []

  try {
    await transporter.sendMail({
      from: `"Doctor App" <${process.env.EMAIL_USER}>`,
      to: process.env.TO_EMAIL,
      subject: "New Doctor Application",
      html: emailHtml,
      attachments,
    })

    // Cleanup uploaded file
    if (req.file) fs.unlinkSync(req.file.path)

    res.status(200).json({ message: "Application sent successfully" })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Failed to send email" })
  }
})

app.listen(process.env.PORT, () => {
  console.log(`Server running at http://localhost:${process.env.PORT}`)
})
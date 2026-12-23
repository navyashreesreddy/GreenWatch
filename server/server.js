
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const User = require("./models/User");
const Issue = require("./models/Issue");

const app = express();
const { verifyToken, adminOnly } = require("./middleware/auth");

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// MONGODB CONNECTION
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully!"))
  .catch((error) =>
    console.error("MongoDB Connection Failed:", error.message)
  );

// HOME ROUTE
app.get("/", (req, res) => {
  res.send("GreenWatch Backend is Running! 🌱");
});

// REGISTER API
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        message: "Please fill in all fields.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters long.",
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (existingUser) {
      return res.status(409).json({
        message: "An account with this email already exists.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email: email.toLowerCase().trim(),
      phone,
      password: hashedPassword,
    });

    await newUser.save();

    res.status(201).json({
      message: "Account created successfully!",
    });

  } catch (error) {
    console.error("Registration Error:", error.message);

    res.status(500).json({
      message: "Registration failed. Please try again.",
    });
  }
});

// LOGIN API
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please enter email and password.",
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.json({
      message: "Login successful!",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {
    console.error("Login Error:", error.message);

    res.status(500).json({
      message: "Login failed. Please try again.",
    });
  }
});

// GET ALL COMMUNITY REPORTS API
app.get("/api/issues", async (req, res) => {
  try {
    const issues = await Issue.find().sort({ createdAt: -1 });

    res.status(200).json({
      count: issues.length,
      issues,
    });

  } catch (error) {
    console.error("Fetch all reports error:", error);

    res.status(500).json({
      message: "Failed to fetch community reports",
    });
  }
});

// CREATE ENVIRONMENTAL ISSUE API
app.post("/api/issues", verifyToken, async (req, res) => {
  try {
    const {
      title,
      category,
      description,
      location,
      photo,
      userId,
    } = req.body;

    if (
      !title ||
      !category ||
      !description ||
      !location ||
      !userId
    ) {
      return res.status(400).json({
        message: "Please fill in all required fields.",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found. Please login again.",
      });
    }

    const newIssue = new Issue({
      title,
      category,
      description,
      location,
      photo: photo || "",
      reportedBy: userId,
    });

    await newIssue.save();

    res.status(201).json({
      message: "Environmental issue reported successfully!",
      issue: newIssue,
    });

  } catch (error) {
    console.error("Issue Submission Error:", error.message);

    res.status(500).json({
      message: "Failed to submit report. Please try again.",
    });
  }
});


// GET USER REPORTS API
app.get("/api/issues/:userId", verifyToken, async (req, res) => {
  try {
    const { userId } = req.params;

    // Users can only access their own reports
    if (req.user.id !== userId) {
      return res.status(403).json({
        message: "You can only view your own reports.",
      });
    }

    const issues = await Issue.find({
      reportedBy: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      count: issues.length,
      issues,
    });

  } catch (error) {
    console.error("Fetch Issues Error:", error.message);

    res.status(500).json({
      message: "Failed to fetch reports.",
    });
  }
});



// UPDATE ENVIRONMENTAL REPORT STATUS API
app.put("/api/issues/:id/status", verifyToken, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "In Progress",
      "Resolved",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid report status",
      });
    }

    const issue = await Issue.findByIdAndUpdate(
      req.params.id,
      { status },
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!issue) {
      return res.status(404).json({
        message: "Report not found",
      });
    }

    res.status(200).json({
      message: "Report status updated successfully",
      issue,
    });

  } catch (error) {
    console.error("Update status error:", error);

    res.status(500).json({
      message: "Failed to update report status",
    });
  }
});

// START SERVER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`GreenWatch server running on port ${PORT}`);
});

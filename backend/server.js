const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Load config.env file
require("dotenv").config({ path: "./config.env" });

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Check Mongo URI
console.log("Mongo URI:", process.env.MONGO_URI);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log("MongoDB Error:", err);
});

// Import Model
const Project = require("./models/Project");

// Home Route
app.get("/", (req, res) => {
    res.send("API Running");
});

// Get All Projects
app.get("/projects", async (req, res) => {
    try {
        const projects = await Project.find();
        res.json(projects);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Add New Project
app.post("/projects", async (req, res) => {
    try {
        const newProject = new Project(req.body);

        await newProject.save();

        res.json(newProject);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Start Server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
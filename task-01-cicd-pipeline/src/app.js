const express = require("express");

const app = express();

app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to Elevate Labs DevOps Internship!",
        project: "CI/CD Pipeline Automation",
        status: "Running"
    });
});

// Health check route
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        uptime: process.uptime()
    });
});

// Application information
app.get("/api/info", (req, res) => {
    res.status(200).json({
        application: "Node.js Demo App",
        version: "1.0.0",
        environment: process.env.NODE_ENV || "development"
    });
});

module.exports = app;
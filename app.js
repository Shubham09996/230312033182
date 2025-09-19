const express = require("express");
const loggingMiddleware = require("./middleware/loggingMiddleware");
const urlRoutes = require("./routes/urlRoutes");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(loggingMiddleware);

// Routes
app.use("/", urlRoutes);

module.exports = app;

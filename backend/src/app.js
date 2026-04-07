const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const routes = require("./routes/index");
const {
  notFoundMiddleware,
  errorHandler,
} = require("./middlewares/error.middleware");

const app = express();

// CORS Configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5174",
    credentials: true,
  }),
);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use("/api", routes);

// 404 Middleware
app.use(notFoundMiddleware);

// Global Error Handler
app.use(errorHandler);

module.exports = app;

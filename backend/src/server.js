const dotenv = require("dotenv");
const app = require("./app");
const connectDB = require("./config/db");

// Load environment variables
dotenv.config();

const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || "development";

// Connect to MongoDB
connectDB();

// Start Server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════════╗
║          📚 BOOKSTORE BACKEND STARTED SUCCESSFULLY 📚          ║
╠════════════════════════════════════════════════════════════════╣
║ Environment: ${NODE_ENV.padEnd(49)}║
║ Server URL: http://localhost:${String(PORT).padEnd(40)}║
║ API Base:   http://localhost:${String(PORT).padEnd(39)}/api ║
╚════════════════════════════════════════════════════════════════╝
  `);
});

// Graceful Shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM received, shutting down gracefully...");
  process.exit(0);
});

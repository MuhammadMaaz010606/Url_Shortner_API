import dotenv from "dotenv";
import express from "express";
import urlRoutes from "./routes/urlRoutes.js";

dotenv.config();

// Create the Express app
const app = express();

// Read the port from .env if available, otherwise use 3000
const port = process.env.PORT || 3000;

// Parse JSON bodies (for API clients / frontend apps)
app.use(express.json());

// Allow Express to read form data (from POST requests like HTML forms)
app.use(express.urlencoded({ extended: true }));

// Use our URL routes for all paths
app.use("/", urlRoutes);

// Start the server
app.listen(port, () => {
  console.log(`URL shortener running on port ${port}`);
});
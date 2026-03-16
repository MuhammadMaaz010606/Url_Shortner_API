import { Router } from "express";
import {
  showHomePage,
  createShortUrl,
  redirectToLongUrl,
} from "../controllers/urlController.js";

const router = Router();

// Home page
router.get("/", showHomePage);

// Create short URL
router.post("/shorten", createShortUrl);

// Redirect using the short code
router.get("/:code", redirectToLongUrl);

export default router;


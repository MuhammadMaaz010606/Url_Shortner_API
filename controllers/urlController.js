// In-memory "database" to store shortCode -> originalURL
// Exported so it can be shared between controller functions
export const urlDatabase = {};

// Show a simple message for the API root
export const showHomePage = (req, res) => {
  res.json({
    message: "URL Shortener API is running.",
    info: "Send a POST request to /shorten with { longUrl: \"https://example.com\" }.",
  });
};

// Handle creating a new short URL
export const createShortUrl = (req, res) => {
  const longUrl = req.body.longUrl;

  if (!longUrl) {
    return res.status(400).json({ error: "Please provide a longUrl in the body." });
  }

  // Create a simple short code
  const shortCode = Math.random().toString(36).substring(2, 8);

  // Save it in our "database"
  urlDatabase[shortCode] = longUrl;

  // Build a URL that works in development and production
  const protocol = req.protocol;
  const host = req.get("host"); // e.g. localhost:3000 or your deployed domain
  const shortUrl = `${protocol}://${host}/${shortCode}`;

  res.status(201).json({
    message: "Short URL created successfully.",
    longUrl: longUrl,
    shortCode: shortCode,
    shortUrl: shortUrl,
  });
};

// Handle redirect from short URL to the original URL
export const redirectToLongUrl = (req, res) => {
  const shortCode = req.params.code;
  const longUrl = urlDatabase[shortCode];

  if (!longUrl) {
    return res.status(404).send("Short URL not found.");
  }

  res.redirect(longUrl);
};


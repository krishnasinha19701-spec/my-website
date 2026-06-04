const express = require("express");
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static("public")); // serve index.html from /public folder

// API endpoint
app.post("/api/hello", (req, res) => {
    const { name } = req.body;
    res.json({ message: `Hello, ${name}! Welcome to the backend.` });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

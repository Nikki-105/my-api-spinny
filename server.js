const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000; // Render will set PORT

// Middleware
app.use(cors());
app.use(express.json());

// Root route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to my public API 🚀" });
});

// Example route
app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "Nikhil" },
    { id: 2, name: "John" }
  ]);
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});

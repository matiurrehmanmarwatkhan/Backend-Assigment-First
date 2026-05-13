const express = require("express");

const app = express();
const PORT = 5000;

// Middleware
app.use((req, res, next) => {
  console.log("Request received");
  next();
});

// Dummy Users Data
const users = [
  {
    id: 1,
    name: "Ali",
  },
  {
    id: 2,
    name: "Ahmed",
  },
  {
    id: 3,
    name: "Usman",
  },
];

// Home Route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Backend Assignment 1",
  });
});

// About Route
app.get("/about", (req, res) => {
  res.json({
    message: "This is About Page",
  });
});

// Contact Route
app.get("/contact", (req, res) => {
  res.json({
    message: "This is Contact Page",
  });
});

// Get All Users
app.get("/users", (req, res) => {
  res.json(users);
});

// Get Single User by ID
app.get("/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);

  const user = users.find((u) => u.id === userId);

  if (!user) {
    return res.json({
      message: "User not found",
    });
  }

  res.json(user);
});

// Query Parameters
app.get("/search", (req, res) => {
  const name = req.query.name;

  res.json({
    message: `Searching for ${name}`,
  });
});

// Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

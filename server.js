const express = require("express");
const corsMiddleware = require("cors");

const backendApp = express();
const appPort = process.env.PORT || 5000;

backendApp.use(
  corsMiddleware({
    origin: "*"
  })
);
backendApp.use(express.json());

backendApp.get("/message", (request, response) => {
  response.json({
    message: "Backend Server is running."
  });
});

backendApp.post("/submit", (request, response) => {
  const { fullName, userEmail } = request.body;

  if (!fullName || !userEmail) {
    return response.status(400).json({
      error: "Name and email are required."
    });
  }

  response.json({
    confirmation: `Thanks, ${fullName}! We received your email: ${userEmail}`
  });
});

backendApp.listen(appPort, () => {
  console.log(`Server running on port ${appPort}`);
});
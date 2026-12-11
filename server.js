const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("ULTIMATE FOOTBALL 2027 SERVER IS ONLINE!");
});

app.get("/health", (req, res) => {
  res.json({
    status: "online",
    game: "ULTIMATE FOOTBALL 2027"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("Server running on port " + PORT);
});const PORT = process.env.PORT || 300p.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});

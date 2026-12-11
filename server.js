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

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});

import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API routes
app.get("/", (req, res) => {
  res.send("AI Game Universe API is running!");
});

app.post("/move", (req, res) => {
  const { player, action } = req.body;
  res.json({ result: `Player ${player} performed ${action}` });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

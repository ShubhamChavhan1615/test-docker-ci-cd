import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (_req, res) => {
  res.send("🚀 Welcome to server");
});

app.listen(PORT, () => {
  console.log(`Server running → http://localhost:${PORT}`);
});

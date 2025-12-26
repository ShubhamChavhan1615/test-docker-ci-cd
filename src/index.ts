import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (_req, res) => {
  res.send("🚀 Express + TypeScript running on Node 24!");
});

app.listen(PORT, () => {
  console.log(`Server running → http://localhost:${PORT}`);
});

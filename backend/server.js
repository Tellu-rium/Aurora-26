import express from "express";
import connectDB from "./db/connect.js";
import dotenv from "dotenv";
import hackathonRouter from "./routes/hackathon.routes.js";

const app = express();
dotenv.config();
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

connectDB();

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use(express.json());

app.use("/api/hackathon", hackathonRouter);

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
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import mongoose from "mongoose";

import userRoutes from "./routes/userRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

/* -------------------- CORS -------------------- */
const allowlist = ["http://localhost:3000"];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true); // allow Postman / server-to-server
      if (allowlist.includes(origin)) {
        return callback(null, true);
      } else {
        return callback(new Error("Not allowed by CORS"));
      }
    }
  })
);


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* -------------------- Routes -------------------- */
app.use("/api/users", userRoutes);


app.get("/", (req, res) => {
  res.send("Server running");
});

/* -------------------- MongoDB + Server start -------------------- */
const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  }
};

startServer();

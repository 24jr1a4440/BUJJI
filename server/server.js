import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import addressRoutes from "./routes/addressRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api", addressRoutes);

app.get("/", (req, res) => res.send({ status: "BUJJI API is running" }));

const startServer = async () => {
  const connected = await connectDB();
  if (connected) {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  }
};

startServer();

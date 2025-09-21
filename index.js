import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import ProductRoutes from "./routes/ProductRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5001;
app.use("/api/products", ProductRoutes);
const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGOURL);
    app.listen(PORT, () => {
      console.log(
        `Server is running on http://localhost:${PORT} and everything is good`
      );
    });
  } catch (error) {
    console.error("Failed to start the server:", error);
  }
};

startServer();

import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import route from "./routes/productRoute.js";
import cors from "cors";


const app = express();
app.use(cors());
app.use(express.json());
dotenv.config();
app.use('/images', express.static('public/images'));


const PORT = process.env.PORT || 7000;
const MONGODB_URI = process.env.MONGODB_URI;


mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("Database connected successfully");
    app.listen(PORT, () => {
      console.log(`Server is running on port :${PORT}`);
    });
  })
    .catch((error) => console.log(error)); 


app.use("/api", route);
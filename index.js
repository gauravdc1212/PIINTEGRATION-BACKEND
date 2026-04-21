import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import route from "./routes/userRoute.js";
import cors from "cors";
import {connectdb} from "./connect.js"

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

connectdb()

const PORT = process.env.PORT || 7000;


app.use("/api", route);

app.listen(PORT,()=>{
  console.log("Server Started");
})
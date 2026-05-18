import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import mongoose from "mongoose";
import trainerRouter from "./Routes/TrainerRouter.js";
import tradeRouter from "./Routes/TradeRouter.js";
import markRouter from "./Routes/MarkRouter.js";

const app= express();
app.use(express.json());

app.use(cors({
    origin: "http://localhost:5173"
}))
dotenv.config()

const PORT = process.env.PORT || 7070;
const MONGO_URL = process.env.MONGO_URL;

mongoose
        .connect(MONGO_URL)
        .then(() => {
            console.log("MONGO DB CONNECTED SUCCESSFULLY !!!")
            app.listen(PORT, () =>{
                console.log(`Server Is Running on port${PORT}`);
            })
        })
        .catch((Error) => console.log(Error))

app.use("/api",trainerRouter);
app.use("/api",tradeRouter);
app.use("/api",markRouter);
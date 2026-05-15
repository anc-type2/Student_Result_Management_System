import express from "express"
import { createTrade } from "../Controller/TradeController.js";

const tradeRouter = express.Router();

tradeRouter.post("/trade",createTrade);


export default tradeRouter;
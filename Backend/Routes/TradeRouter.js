import express from "express"
import { createTrade, getTrade } from "../Controller/TradeController.js";

const tradeRouter = express.Router();

tradeRouter.post("/trade",createTrade);
tradeRouter.get("/gettrade",getTrade)


export default tradeRouter;
import mongoose from "mongoose";
import express from "express"
import Trade from "../Model/TradeSchema.js";

export const createTrade = async (req,res) => {
    try {
    const {Trade_Id,TradeName} = req.body;

    const newTrade = new Trade({
      Trade_Id,
      TradeName
    })
    await newTrade.save();
    res.status(201).json({message :"Trade Created Successfully !!"})
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Internal Server Error", error})
    }

}

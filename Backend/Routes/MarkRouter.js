import express from "express";
import { createMark, deleteMark, getMark, getSingleMark, updateMarks } from "../Controller/MarkController.js";


const markRouter = express.Router();

markRouter.post("/marks",createMark);
markRouter.get("/getmark",getMark);
markRouter.put("/updatemarks/:id",updateMarks)
markRouter.get("/getmark/:id", getSingleMark)
markRouter.delete("/deletemark/:id",deleteMark)

export default markRouter;
import { createTrainer, getTrainee, updateTrainee, deleteTrainee } from "../Controller/TrainerController.js";
import express from "express"

const trainerRouter = express.Router();

trainerRouter.post("/trainee",createTrainer);
trainerRouter.get("/gettrainee", getTrainee);
trainerRouter.put("/gettrainee/:id",updateTrainee);
trainerRouter.delete("/deletetrainee/:id",deleteTrainee)



export default trainerRouter;
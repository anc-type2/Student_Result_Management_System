import mongoose from "mongoose";
import express from "express"
import Trainer from "../Model/TrainerSchema.js";

export const createTrainer = async (req,res) => {
    try {
    const {Trainee_Id,FirstNames,LastName,Gender,Trade_Id} = req.body;

    const newTrainer = new Trainer({
          Trainee_Id,
          FirstNames,
          LastName,
          Gender,
          Trade_Id
    })
    await newTrainer.save();
    res.status(201).json({message :"Trainer Created Successfully !!"})
    } catch (error) {
  console.log("🔥 FULL ERROR:", error);

  return res.status(500).json({
    message: error.message,
    name: error.name,
    code: error.code,
    stack: error.stack
  });
}

}
// export const createTrainer = async (req, res) => {
//   try {
//     console.log("BODY:", req.body);

//     const trainer = new Trainer(req.body);

//     console.log("BEFORE SAVE");

//     const saved = await trainer.save();

//     console.log("AFTER SAVE");

//     return res.status(201).json(saved);

//   } catch (error) {
//     console.log("🔥 ERROR NAME:", error.name);
//     console.log("🔥 ERROR MESSAGE:", error.message);
//     console.log("🔥 FULL ERROR:", error);

//     return res.status(500).json({
//       message: error.message,
//       name: error.name
//     });
//   }
// };


export const getTrainee = async (req,res) => {
    try {
          const traineeData = await Trainer.find();
          if (!traineeData || traineeData.length === 0) {
            return res.status(404).json({message:"Trainnes not Found"})
          }
          res.status(201).json({message: "Trainee Retrived Successfully !!",traineeData})
    } catch (error) {
        res.status(500).json({message: "Internal Server Error", error})

    }
  


}

export const updateTrainee = async (req,res) => {
    try {
        const id = req.params.id;

        const updateTrainee = await Trainer.findByIdAndUpdate(id,req.body, {
            new: true
        })
        if (!updateTrainee) {
            return res.status(4004).json({message: "Trainee not Found"})
        }
        res.status(201).json({ message: "Trainee Updated Successfully !!!"})
    } catch (error) {
    
        res.status(500).json({message: "Internal Server Error", error})
    }
}


export const deleteTrainee = async (req,res) => {
    try {
        const id = req.params.id;

        const traineeData = await Trainer.findById(id);
        if (!traineeData) {
            res.status(404).json({message: "Trainee not Found"})
        }

        const deletedTrainee = await Trainer.findByIdAndDelete(id);
        res.status(200).json({message: "Trainee Deleted Successfully !!"})
    } catch (error) {
    
        res.status(500).json({message: "Internal Server Error", error})
    }
}
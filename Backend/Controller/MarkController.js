import express from "express";
import Mark from "../Model/MarkSchema.js";

export const createMark = async (req,res) => {
    try {
        const {marks_id,Trainee_Id, Trade, Module_Name,Formative_Assessment, Summative_Assessment ,Total_Marks} = req.body;

        const totalMarks = Number(Formative_Assessment) + Number(Summative_Assessment);
    
        const percentage = totalMarks;
        let decision = "";
    
        if (totalMarks > 70) {
            decision = "COMPETENT";
        }
        else{
            decision = "NOT YET COMPETENT";
        }
    

        const newMark = new Mark ({
            marks_id,
            Trainee_Id, 
            Trade,
            Module_Name,
            Formative_Assessment,
            Summative_Assessment ,
            Total_Marks: totalMarks,
            Decision: decision

        })
        await newMark.save();
        res.status(201).json({message: "Marks Added Successfully !!"})
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Internal Server Error", error})
    }
}

export const getMark = async (req,res) => {
    try {
            const markData = await Mark.find()
            .populate("Trainee_Id", "FirstNames LastName")
           // console.log(markData)
    if (!markData || markData === 0) {
        return res.status(404).json({message: "Marks Not Found !!"})
    }
    res.status(200).json({message: "Data Retrieved Successfully !!", markData})
    } catch (error) {
        res.status(500).json({message: "Intrernal Server Error",error})
    }

    
}

export const getSingleMark = async (req,res) => {
    try {
            const mark = await Mark.findById(req.params.id)
            .populate("Trainee_Id", "FirstNames LastName")
           // console.log(markData)
    if (!mark) {
        return res.status(404).json({message: "Marks Not Found !!"})
    }
    res.status(200).json({message: "Data Retrieved Successfully !!", mark})
    } catch (error) {
        res.status(500).json({message: "Intrernal Server Error",error})
    }

    
}

export const updateMarks = async (req, res) => {
  try {
    const id = req.params.id;

    const {
      marks_id,
      Trainee_Id,
      Trade,
      Module_Name,
      Formative_Assessment,
      Summative_Assessment
    } = req.body;


    const totalMarks =
      Number(Formative_Assessment) + Number(Summative_Assessment);

  
    const decision = totalMarks > 70 ? "COMPETENT" : "NOT YET COMPETENT";

    const updatemark = await Mark.findByIdAndUpdate(
      id,
      {
        marks_id,
        Trainee_Id,
        Trade,
        Module_Name,
        Formative_Assessment,
        Summative_Assessment,
        Total_Marks: totalMarks,
        Decision: decision
      },
      { returnDocument: "after" }
    );

    if (!updatemark) {
      return res.status(404).json({ message: "Mark Not Found" });
    }

    res.status(200).json({
      message: "Mark Updated Successfully !!!",
      updatemark
    });

  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error !!",
      error
    });
  }
};


export const deleteMark = async (req,res) => {
    try {
        const id = req.params.id;
        const markData = await Mark.findById(id);
        if (!markData) {
            res.status(404).json({message: "Mark not Found !!"})
        }
        const deletedMarks = await Mark.findByIdAndDelete(id);
        res.status(200).json({message: "Marks Deleted Successfully !!"})
    } catch (error) {
        res.status(500).json({message: "internal Server Error ",error})
    }
}
import mongoose, { Types } from "mongoose";


const markSchema = new mongoose.Schema({
     marks_id: {
        type: Number,
        required: true,
        unique: true
    },
        Trainee_Id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Trainer",

    },
        Trade: {
        type: String,
        required: true
      
    },
       Module_Name: {
        type: String,
        required: true
      
    },
       Formative_Assessment: {
        type:Number,
        required: true
      
    },
       Summative_Assessment: {
        type:Number,
        required: true
      
    },
       Total_Marks: {
        type:Number,
        required: true
      
    },
    Decision: {
        type: String,
        required: true
    }
})

export default mongoose.model("Mark",markSchema);
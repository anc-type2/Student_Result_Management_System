import mongoose, { Types } from "mongoose";


const trainerSchema = new mongoose.Schema({
    Trainee_Id: {
        type: Number,
        required: true,
        unique: true
      
    },
        FirstNames: {
        type: String,
        required: true,

    },
        LastName: {
        type: String,
        required: true
      
    },
       Gender: {
        type: String,
        required: true
      
    },
       Trade_Id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Trade"  
    }
})

export default mongoose.model("Trainer",trainerSchema);
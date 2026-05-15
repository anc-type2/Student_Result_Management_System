import mongoose from "mongoose";


const tradeSchema = new mongoose.Schema({
    Trade_Id: {
        type: Number,
        required: true,
        unique: true
    },
        TradeName: {
        type: String,
        required: true,

    }
})

export default mongoose.model("Trade",tradeSchema);
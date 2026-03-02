import mongoose from "mongoose";

const quizResultSchema = new mongoose.Schema({
    quizId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "quiz",
        required: true
    },
    studentId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"user",
        required: true
    },
    score:{
        type: Number
    }
},
{
    timestamps: true
});

const quizResultModel = mongoose.models.quizResult || mongoose.model("quizResult", quizResultSchema);
export default quizResultModel;
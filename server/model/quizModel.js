import mongoose from "mongoose";

const quizSchema = new mongoose.Schema({
    classId : {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'class',
        required: true
    },
    title:{
        type: String,
        required : true
    },
    createdBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'user',
        required: true
    }
},
{timestamps: true});

const quizModel = mongoose.models.quiz || mongoose.model ("quiz", quizSchema);
export default quizModel;
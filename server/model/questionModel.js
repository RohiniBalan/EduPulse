import mongoose, { mongo } from "mongoose";

const questionScheme = new mongoose.Schema ({
    quizId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'quiz',
        required: true
    },
    question:{
        type: String,
        required: true
    },
    options: [{
        type: String,
        required: true
    }],
    correctAnswer:{
        type: String,
        required: true
    }
});

const questionModel = mongoose.models.question || mongoose.model("question", questionScheme);
export default questionModel;
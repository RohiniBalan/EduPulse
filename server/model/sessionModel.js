import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({
    classId : {
        type: mongoose.Schema.Types.ObjectId,
        ref:"class",
        required: true
    },
    teacherId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"user", 
        required: true
    },
    startTime:{
        type:Date,
        default: Date.now
    },
    endTime:{
        type:Date,
        default: Date.now
    },
    isActive:{
        type: Boolean,
        default: true
    }
},
{
    timestamps:true
}
);

const sessionModel = mongoose.models.session || mongoose.model("session", sessionSchema);
export default sessionModel;
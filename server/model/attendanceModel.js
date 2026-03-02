import mongoose, { mongo } from "mongoose";

const attendanceSchema = new mongoose.Schema({
    sessionId : {
        type: mongoose.Schema.Types.ObjectId,
        ref:"session",
        required: true
    },
    studentId : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    joinTime : {
        type: Date,
        default: Date.now
    }
})

const attendanceModel = mongoose.models.attendance || mongoose.model("attendance", attendanceSchema);
export default attendanceModel;
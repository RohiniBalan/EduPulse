import mongoose from "mongoose";

const classSchema = new mongoose.Schema({
    className:{
        type:String,
        required:true
    },
    subject:{
        type:String,
        require:true
    },
    classCode:{
        type:String,
        required:true,
        unique:true
    },
    description:{
        type:String
    },
    teacher:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    },
    students:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    }]
},
{
    timestamps:true
}
);

const classModel = mongoose.models.class || mongoose.model("class", classSchema);
export default classModel;
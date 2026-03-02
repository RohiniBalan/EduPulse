import classModel from "../model/classModel.js";
import mongoose from "mongoose";

export const createClass = async (req, res)=>{
    const {className, subject, classCode, description} = req.body;
    if(!className || !subject || !classCode){
        return res.json({success:false, message:"className, Subject and ClassCode are required"});
    }
    try{
        const existingClassCode = await classModel.findOne({classCode})
        if(existingClassCode){
            return res.json({success:false, message:"ClassCode is already exist"})
        }
        const newClass = new classModel({className, subject,classCode, description, teacher: req.user.id});
        await newClass.save();

        return res.json({success:true, message:"Class created successfully", classData: newClass})
    }
    catch(error){
        return res.json({success:false, message:error.message})
    }
}

export const getClassData = async (req, res)=>{
    try{
        const {id} = req.params;
        const classDetail = await classModel.findById(id).populate("teacher", "name email").populate("students", "name email");
        if(!classDetail){
            return res.json({success:false, message:"Class not found"})
        }
        res.json({
            success:true,
            classData:{
                className: classDetail.className,
                subject:classDetail.subject,
                classCode:classDetail.classCode
            }
        })
    }
    catch(error){
        return res.json({success:false, message:error.message})
    }
}

export const getMyClassses = async (req, res)=>{
    try{
        let classes;
        if(req.user.role === 'teacher'){
            classes = await classModel.find({teacher : req.user.id}).populate("students","name email")
        }
        if(req.user.role === 'student'){
            classes = await classModel.find({students: req.user.id}).populate("teacher", "name email");
        }
        return res.json({success:true, classes})
    }
    catch(error){
        return res.json({success:false, message:error.message})
    }
}

export const joinClass = async (req, res)=>{
    try{
        const {classCode}= req.body;
        const classData = await classModel.findOne({classCode});
        if(!classData){
            return res.json({success:false, message:"Invalid class code"})
        }
        if(classData.students.some(id => id.toString() === req.user.id)){
    return res.json({success:true, message:"Already joined this class"});
}
        classData.students.push(req.user.id);
        await classData.save();
        return res.json({success:true, message:"Class joined successfully"})
    }
    catch(error){
        return res.json({success:false, message:error.message})
    }
}


export const getStudentClasses = async (req, res)=>{
    try{
        const studentId= new mongoose.Types.ObjectId(req.user.id);
        const classes = await classModel.find({
            students: studentId}).populate("teacher", "name,email");
        return res.json(classes);

    }
    catch(error){   
        return res.json({success:false, message:"Server Error"})
    }
}

export const getTeacherClasses = async (req, res)=>{
    try{
        const teacherId = new mongoose.Types.ObjectId(req.user.id);
        const classes = await classModel.find({teacher:teacherId}).populate("students","name email");
        return res.json({classes})
    }
    catch(error){
        return res.json({success:false, message:"Server Error"})
    }
}

export const getClassDetail  = async (req, res)=>{
    try{
        const classId = req.params.id;
        const classData = await classModel
            .findById(classId)
            .populate("teacher", "name email")
            .populate("students", "name email");

        if(!classData){
            return res.status(404).json({
                success:false,
                message:"Class not found"
            });
        }

        res.status(200).json({
            success:true,
            classData
        });

    }
    catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
}

export const removeStudentFromClass = async (req, res) => {
  try {
    const { classId, studentId } = req.params;

    const classData = await classModel.findById(classId);

    if (!classData) {
      return res.status(404).json({
        success: false,
        message: "Class not found",
      });
    }

    classData.students = classData.students.filter(
      (id) => id.toString() !== studentId
    );

    await classData.save();

    res.status(200).json({
      success: true,
      message: "Student removed successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
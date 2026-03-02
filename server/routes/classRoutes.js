import express from "express";
import userAuth from "../middleware/userAuth.js";
import { createClass, getClassData, getClassDetail, getMyClassses, getStudentClasses, getTeacherClasses, joinClass, removeStudentFromClass } from "../controller/classController.js";


const classRouter = express.Router();

classRouter.post('/create', userAuth, createClass);
classRouter.get('/my-classes', userAuth, getMyClassses)
classRouter.post('/join', userAuth, joinClass)
classRouter.get('/student',userAuth, getStudentClasses)
classRouter.get("/teacher", userAuth, getTeacherClasses)
classRouter.get('/detail/:id', userAuth, getClassDetail);
classRouter.get('/:id', userAuth, getClassData);
classRouter.delete('/remove-student/:classId/:studentId', userAuth, removeStudentFromClass);

export default classRouter;
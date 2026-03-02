import express from "express";
import userAuth from "../middleware/userAuth.js";
import { endSession, getActiveSession, getLatestSessionByClass, startSession } from "../controller/sessionController.js";
import { getAttendanceStats, getSessionAttendance, getStudentClassAttendance, getStudentOverallAttendance } from "../controller/attendanceController.js";

const sessionRouter = express.Router();

sessionRouter.post('/start', userAuth, startSession);
sessionRouter.post('/end/:sessionId', userAuth, endSession);
sessionRouter.get('/active/:classId', userAuth, getActiveSession);
sessionRouter.get('/attendance/:sessionId', userAuth, getSessionAttendance);
sessionRouter.get('/latest/:classId', userAuth, getLatestSessionByClass);
sessionRouter.get('/stats/:classId', userAuth, getAttendanceStats);
sessionRouter.get('/student/class-attendance/:classId', userAuth, getStudentClassAttendance);
sessionRouter.get('/student/overall-attendance', userAuth, getStudentOverallAttendance);


export default sessionRouter;
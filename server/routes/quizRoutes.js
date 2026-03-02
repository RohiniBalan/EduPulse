import express from 'express';
import userAuth from "../middleware/userAuth.js";
import { addQuestion, createQuiz, getQuizByClass, getRecentQuizResult, getStudentQuizResultsByClass, submitQuiz } from '../controller/quizController.js';

const quizRouter = express.Router();
quizRouter.post('/create', userAuth, createQuiz);
quizRouter.post('/add-question', userAuth, addQuestion);
quizRouter.get('/class/:classId', userAuth, getQuizByClass);
quizRouter.post('/submit-quiz', userAuth, submitQuiz);
quizRouter.get('/student/class/:classId', userAuth, getStudentQuizResultsByClass);
quizRouter.get('/student/recent', userAuth, getRecentQuizResult);

export default quizRouter;
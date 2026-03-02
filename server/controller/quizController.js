import quizModel from "../model/quizModel.js";
import questionModel from "../model/questionModel.js";
import quizResultModel from "../model/quizResultModel.js";

export const createQuiz = async (req, res)=>{
    try{
        const {classId, title} = req.body;
        console.log("BODY:", req.body);
        console.log("USER:", req.user);
        const quiz = await quizModel.create({
            classId, title, createdBy: req.user.id
        });
        return res.status(200).json({success: true, message:"Quiz Created Successfully", quiz});
    }
    catch(error){
        return res.status(400).json({success:false, message:error.message});
    }
}

export const addQuestion = async (req, res)=>{
    try{
        const {quizId, question, options, correctAnswer} = req.body;
        const questions = await questionModel.create({
            quizId, question, options, correctAnswer
        });
        return res.status(200).json({success: true, message:"Questions Created",questions});
    }
    catch(error){
        return res.status(400).json({success:false, message: error.message});
    }
}

export const getQuizByClass = async (req, res)=>{
    try{
        const {classId} = req.params;
        const quiz = await quizModel.findOne({classId});
        if(!quiz){
            return res.json({success:true, quiz: null});
        }
        const questions = await questionModel.find({quizId: quiz._id});
        return res.json({success:true, quiz, questions})
    }
    catch(error){
        return res.json({success:false, message: error.message});
    }
}

export const submitQuiz = async (req, res)=>{
    try{
        const {quizId, answers} = req.body;
        const studentId = req.user.id;
        const questions = await questionModel.find({quizId});
        let score = 0;
        questions.forEach((question) =>{
            const studentAnswer = answers[question._id];
            if(studentAnswer === question.correctAnswer){
                score +=1;
            }
        });
        await quizResultModel.create({
            quizId, studentId, score
        });
        return res.json({success: true, score, total: questions.length})
    }
    catch(error){
        return res.json({success: false, message: error.message});
    }
}

export const getStudentQuizResultsByClass = async (req, res) => {
  try {
    const studentId = req.user.id;
    const { classId } = req.params;

    const quiz = await quizModel.findOne({ classId });
    if (!quiz) {
      return res.json({ success: true, results: [] });
    }

    const results = await quizResultModel.find({
      quizId: quiz._id,
      studentId
    });

    res.json({ success: true, results });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const getRecentQuizResult = async (req, res) => {
  try {
    const studentId = req.user.id;

    const result = await quizResultModel
      .findOne({ studentId })
      .sort({ createdAt: -1 });

    res.json({ success: true, result });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
import { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import { AppContent } from "../../context/AppContext";
import axios from "axios";
import NavbarCommon from "../../common/navbarCommon";
import TeacherFooter from "./teacherFooter";
import { toast } from "react-toastify";

function TeacherQuizPage() {
  const { id } = useParams();

  const [quizTitle, setQuizTitle] = useState("");
  const [quizId, setQuizId] = useState(null);
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctAnswer, setCorrectAnswer] = useState("");

  const { backendUrl } = useContext(AppContent);

  const handleCreateQuiz = async () => {
    try {
      const res = await axios.post(
        backendUrl + "/quiz/create",
        { classId: id, title: quizTitle },
        { withCredentials: true },
      );
      if (res.data.success) {
        setQuizId(res.data.quiz._id);
        toast.success("Quiz Created!");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleAddQuestions = async () => {
    try {
      const res = await axios.post(
        backendUrl + "/quiz/add-question",
        {
          quizId,
          question,
          options,
          correctAnswer,
        },
        { withCredentials: true },
      );
      if (res.data.success) {
        toast.success("Question Added");
        setQuestion("");
        setOptions(["", "", "", ""]);
        setCorrectAnswer("");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="quiz-page border create-quiz">
      <NavbarCommon />
      <div className="m-4">
        <h1 className="text-center">Create a Quiz</h1>
        <div className="px-5 py-4">
          <h4>
            Title <span className="text-danger">*</span>
          </h4>
          <div>
            <input
              type="text"
              placeholder="Enter quiz title"
              value={quizTitle}
              onChange={(e) => setQuizTitle(e.target.value)}
              className="my-2 p-2 ms-2"
              required
            />
            <div>
              <button onClick={handleCreateQuiz} className="btn btn-quiz m-2">
                Create Quiz
              </button>
            </div>
          </div>

          {quizId && (
            <div>
              <h4 className="my-2">Add Questions <span className="text-danger">*</span></h4>
              <input
                type="text"
                placeholder="Enter the question"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                className="my-2 p-2 ms-2"
                required
              />
              <div className="option">
              <h4 className="my-2">Options <span className="text-danger">*</span></h4>
              {options.map((opt, index) => (
                <input
                  key={index}
                  type="text"
                  placeholder={`Option ${index + 1}`}
                  className="my-2 p-2 ms-2 me-5"
                required
                  value={opt}
                  onChange={(e) => {
                    const newOptions = [...options];
                    newOptions[index] = e.target.value;
                    setOptions(newOptions);
                  }}
                />
              ))}
              </div>
              <h4 className="my-2">Correct Answer <span className="text-danger">*</span></h4>
              <input
                type="text"
                placeholder="Enter correct answer"
                value={correctAnswer}
                onChange={(e) => setCorrectAnswer(e.target.value)}
                className="my-2 p-2 ms-2"
                required
              />
              <button onClick={handleAddQuestions} className="btn btn-quiz m-2">Add Questions</button>
            </div>
          )}
        </div>
      </div>
      <TeacherFooter/>
    </div>
  );
}

export default TeacherQuizPage;

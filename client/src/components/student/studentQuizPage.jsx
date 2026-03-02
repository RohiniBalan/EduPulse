import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContent } from "../../context/AppContext";
import NavbarCommon from "../../common/navbarCommon";
import { LifeLine } from "react-loading-indicators";
import StudentFooter from "./studentFooter";
import { toast } from "react-toastify";

function StudentQuizPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { quizData, quizQuestions, getQuizByClass, submitQuiz } =
    useContext(AppContent);

  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  useEffect(() => {
    getQuizByClass(id);
  }, [id]);

  const handleSubmit = async () => {
    const res = await submitQuiz(quizData._id, answers);

    if (res.success) {
      toast.success("Quiz submitted!")
      setResult(res);
    }
  };

  if (!quizData)
    return (
      <p>
        <LifeLine
          color="#32cd32"
          size="medium"
          text="Loading..."
          textColor=""
        />
      </p>
    );

  return (
    <div className="quiz-page border">
      <NavbarCommon />
      {!quizData ? (
      <div className="d-flex justify-content-center align-items-center py-5">
        <LifeLine
          color="#32cd32"
          size="medium"
          text="Loading Quiz..."
        />
      </div>
    ) : (
      <div className="p-4">
        <h2 className="text-center py-3">{quizData.title}</h2>
        <div className="px-5 fs-5">
          {quizQuestions.map((q, index) => (
            <div key={q._id} className="pb-4">
              <p style={{ color: "#2563eb" }}>
                {index + 1}. {q.question}
              </p>
              <div></div>
              {q.options.map((opt, i) => (
                <div key={i}>
                  <input
                    type="radio"
                    name={q._id}
                    value={opt}
                    onChange={(e) =>
                      setAnswers({
                        ...answers,
                        [q._id]: e.target.value,
                      })
                    }
                  />{" "}
                  {opt}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="text-center my-4 class-detail">
          <button onClick={handleSubmit} className="btn btn-quiz outline-none">
            Submit Quiz
          </button>
        </div>

        {result && (
          <h3>
            Your Score: {result.score} / {result.total}
          </h3>
        )}

        <button onClick={()=> navigate('/student/dashboard')}>Cancel</button>
      </div>
    )}
      <StudentFooter />
    </div>
  );
}

export default StudentQuizPage;

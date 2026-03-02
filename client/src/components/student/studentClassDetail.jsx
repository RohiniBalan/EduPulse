import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContent } from "../../context/AppContext";
import axios from "axios";
import NavbarCommon from "../../common/navbarCommon";
import {LifeLine} from "react-loading-indicators";
import StudentFooter from "./studentFooter";

function StudentClassDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const {
    classDetail,
    getClassDetail,
    studentClassAttendance,
    getStudentClassAttendance,
    quizResults,
    getStudentQuizResults,
  } = useContext(AppContent);
  const [activeSession, setActiveSession] = useState(null);

  useEffect(() => {
    getClassDetail(id);
  }, [id]);

  useEffect(() => {
    checkActiveSession();
  }, [id]);

  useEffect(() => {
    if (id) {
      getStudentClassAttendance(id);
    }
  }, [id]);

  useEffect(() => {
    getStudentQuizResults(id);
  }, [id]);

  const checkActiveSession = async () => {
    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/session/active/${id}`,
        { withCredentials: true },
      );
      if (data.success) {
        setActiveSession(data.session);
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div className="class-detail border">
      <NavbarCommon/>

      <div className="p-4">
        {!classDetail ? (
          <LifeLine color="#32cd32" size="medium" text="" textColor="" />
        ) : (
          <>
            <div className="d-flex gap-2">
              <p
                onClick={() => navigate("/student/dashboard")}
                className="navigate-link"
              >
                Dashboard
              </p>
              <p>/</p>
              <p
                onClick={() => navigate("/student/dashboard")}
                className="navigate-link"
              >
                My Classes
              </p>
              <p>/</p>
              <p className="navigate-link">{classDetail.className}</p>
            </div>

            <div className="detail">
              <h3>{classDetail.className}</h3>
              <p><b>Subject :</b> {classDetail.subject}</p>
              <p>
                <b>Teacher :</b> {classDetail.teacher?.name}
              </p>
              <div className="code border p-2 ms-auto bg-light">
                <b>Class Code :</b> {classDetail.classCode}
              </div>
            </div>

            <hr />

            <div className="attendance border p-3 my-3 fs-4">
              {studentClassAttendance ? (
                <>
                 <h2> Attendance : <b>{studentClassAttendance.percentage}%</b> </h2> 
                  ({studentClassAttendance.attended} /{" "}
                  {studentClassAttendance.totalSessions} Sessions)
                </>
              ) : (
                "Attendance: 0%"
              )}
            </div>

            {activeSession && (
              <button
                className="btn btn-live outline-none w-100 my-2"
                onClick={() => navigate(`/student/live/${activeSession._id}`)}
              >
                Join Live Session
              </button>
            )}
            
            <button onClick={() => navigate(`/student/class/${id}/quiz`)} 
              className="btn btn-quiz outline-none w-100 my-3" >
              Attempt Quiz
            </button>
          </>
        )}

        <div>
        <h2>Quiz Performance</h2>

        {quizResults.length === 0 ? (
          <p>No quizzes attempted yet.</p>
        ) : (
          <div>
            <p><b>Total Attempts:</b> {quizResults.length}</p>
            <p><b>Latest Score:</b> {quizResults[quizResults.length - 1].score}</p>
            <p><b>Highest Score:</b> {Math.max(...quizResults.map((r) => r.score))}</p>
          </div>
        )}
        </div>

      </div>
      <StudentFooter/>
    </div>
  );
}

export default StudentClassDetail;

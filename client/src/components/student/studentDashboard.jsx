import { useContext, useEffect } from "react";
import { AppContent } from "../../context/AppContext";
import { useNavigate } from "react-router-dom";
import NavbarCommon from "../../common/navbarCommon";
import StudentFooter from "./studentFooter";

function StudentDashboard() {
  const navigate = useNavigate();

  const {
    userData,
    classes,
    getMyClasses,
    overallAttendance,
    getStudentOverallAttendance,
    recentQuizResult,
    getRecentQuizResult,
  } = useContext(AppContent);

  useEffect(() => {
    getMyClasses();
  }, []);

  useEffect(() => {
    getStudentOverallAttendance();
  }, []);

  useEffect(() => {
    getRecentQuizResult();
  }, []);

  return (
    <div className="stu-dashboard">
      <NavbarCommon />

      <div className="p-5 center-section">
        <div className="main-content">
          <h1 className="mb-3">
            Welcome, {userData ? userData.name : "Student"}!
          </h1>
          <p>Keep track of your classes and activities.</p>
          <button
            className="btn join-class my-3"
            onClick={() => navigate("/student/join-class")}
          >
            Join a New Class
          </button>
        </div>

        <div>
          <div className="border my-3 p-2 px-5 d-flex justify-content-between align-items-center">
            <h2>Attendance</h2>
            <h2>
              {overallAttendance ? (
                <>
                  {overallAttendance.percentage}%
                  <p className="mt-3">
                    ({overallAttendance.attended} /{" "}
                    {overallAttendance.totalSessions} Sessions)
                  </p>
                </>
              ) : (
                <p>0%</p>
              )}
            </h2>
          </div>

          <div className="border my-3 p-2 px-5">
            <h2>Recent Quiz Score</h2>

            {recentQuizResult ? (
              <p>{recentQuizResult.score}</p>
            ) : (
              <p>No quiz attempted yet</p>
            )}
          </div>
        </div>

        <div className="classes my-4">
          <h2>My Classes</h2>
          {!classes || classes.length === 0 ? (
            <p className="text-center">You have not joined any classes yet.</p>
          ) : (
            classes.map((cls) => (
              <div
                key={cls._id}
                className="class-card border my-3 py-2 pt-2 px-3 d-flex justify-content-between align-items-center"
              >
                <div className="d-flex flex-column">
                  <h4 className="pb-2">{cls.className}</h4>
                  <p><b>Teacher :</b> {cls.teacher?.name}</p>
                </div>
                <button
                  className="btn view-btn"
                  onClick={() => navigate(`/student/class/${cls._id}`)}
                >
                  View Class
                </button>
              </div>
            ))
          )}
        </div>
      </div>
      <StudentFooter/>
    </div>
  );
}

export default StudentDashboard;

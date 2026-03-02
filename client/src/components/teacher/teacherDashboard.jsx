import { useContext, useEffect } from "react";
import { AppContent } from "../../context/AppContext";
import { useNavigate } from "react-router-dom";
import NavbarCommon from "../../common/navbarCommon";
import TeacherFooter from "./teacherFooter";

function TeacherDashboard() {
  const navigate = useNavigate();
  const { userData, classes, getMyClasses } = useContext(AppContent);

  useEffect(() => {
    getMyClasses();
  }, []);

  const totalStudents = classes
  ? classes.reduce((total, cls) => total + cls.students.length, 0)
  : 0;

  return (
    <div className="stu-dashboard">
      <NavbarCommon />

      <div className="p-5 center-section">
        <div className="main-content">
          <h1 className="mb-3">
            Welcome, {userData ? userData.name : "Teacher"}!
          </h1>
          <p>Manage your classes and sessions.</p>
          <button
            className="btn class-btn my-3"
            onClick={() => navigate("/teacher/create-class")}
          >
            Create New Class
          </button>
        </div>

        <div className="border my-3 p-2 px-5 d-flex justify-content-between align-items-center">
          <h2>Total Classes</h2> 
          <h2>{classes ? classes.length : 0}</h2>
        </div>

        <div className="border my-3 p-2 px-5 d-flex justify-content-between align-items-center">
          <h2>Total Students</h2>
          <h2>{totalStudents}</h2>
        </div>

        <div className="classes my-4">
          <h2>My Classes</h2>
          {!classes || classes.length === 0 ? (
            <p className="text-center">No classes created yet</p>
          ) : (
            classes.map((cls) => (
              <div
                key={cls._id}
                className="class-card border my-3 py-2 pt-2 px-3 d-flex justify-content-between align-items-center mb-2"
              >
                <div className="d-flex flex-column">
                  <h4>{cls.className}</h4>
                  <p>
                    <b>Students :</b> {cls.students.length}
                  </p>
                </div>
                <button
                  className="btn manage-btn"
                  onClick={() => navigate(`/teacher/class/${cls._id}`)}
                >
                  Manage
                </button>
              </div>
            ))
          )}
        </div>
      </div>
      <TeacherFooter/>
    </div>
  );
}

export default TeacherDashboard;

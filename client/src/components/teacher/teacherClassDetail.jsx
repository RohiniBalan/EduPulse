import { useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContent } from "../../context/AppContext";
import axios from "axios";
import NavbarCommon from "../../common/navbarCommon";
import { LifeLine } from "react-loading-indicators";
import TeacherFooter from "./teacherFooter";
import { toast } from "react-toastify";

function TeacherClassDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const {
    backendUrl,
    classDetail,
    getClassDetail,
    attendanceList,
    getLatestSession,
    attendanceStats,
    getAttendanceStats,
  } = useContext(AppContent);

  useEffect(() => {
    getClassDetail(id);
  }, [id]);

  useEffect(() => {
    if (id) {
      getLatestSession(id);
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      getAttendanceStats(id);
    }
  }, [id]);

  const handleStartLive = async () => {
    try {
      const { data } = await axios.post(
        backendUrl + "/session/start",
        { classId: id },
        { withCredentials: true },
      );
      if (data.session) {
        const sessionId = data.session._id;
        navigate(`/teacher/live/${sessionId}`);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const handleRemoveStudent = async (studentId) => {
    try {
      const { data } = await axios.delete(
        backendUrl + `/classes/remove-student/${id}/${studentId}`,
        { withCredentials: true },
      );

      if (data.success) {
        toast.success("Student removed successfully!");
        getClassDetail(id);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="class-detail border">
      <NavbarCommon />

      <div className="p-4">
        {!classDetail ? (
          <LifeLine color="#32cd32" size="medium" text="" textColor="" />
        ) : (
          <>
            <div className="d-flex gap-2">
              <p
                onClick={() => navigate("/teacher/dashboard")}
                className="navigate-link"
              >
                Dashboard
              </p>
              <p>/</p>
              <p
                onClick={() => navigate("/teacher/dashboard")}
                className="navigate-link"
              >
                My Classes
              </p>
              <p>/</p>
              <p className="navigate-link">{classDetail.className}</p>
            </div>

            <div className="detail">
              <h3>{classDetail.className}</h3>
              <p>
                <b>Subject :</b> {classDetail.subject}
              </p>
              <p>
                <b>Teacher: {classDetail.teacher?.name}</b>
              </p>
              <div className="code border p-2 ms-auto bg-light">
                <b>Class Code :</b> {classDetail.classCode}
              </div>
            </div>

            <hr />

            {classDetail && (
              <div className="attendance border p-3 my-3 fs-4">
                <h2>Total Students : {classDetail.students?.length || 0} </h2>
              </div>
            )}

            <button
              className="btn btn-start-live outline-none w-100"
              onClick={handleStartLive}
            >
              Start Live Session
            </button>

            <button
              onClick={() => navigate(`/teacher/class/${id}/quiz`)}
              className="btn btn-quiz outline-none w-100 my-3"
            >
              Manage Quiz
            </button>
          </>
        )}

        <div className="mt-4">
          <h2>Student List</h2>

          {!classDetail?.students || classDetail.students.length === 0 ? (
            <p className="text-center">
              No students have joined the classes yet.
            </p>
          ) : (
            <table className="table border mt-3">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {classDetail.students.map((student) => (
                  <tr key={student._id}>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>
                      <button
                        onClick={() => handleRemoveStudent(student._id)}
                        className="col-3 btn btn-danger remove-btn justify-content-start"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="mt-4">
          <h2>Attendance List</h2>
          {attendanceList.length === 0 ? (
            <p>No attendance records</p>
          ) : (
            <ol>
              {attendanceList.map((item) => (
                <li key={item._id}>
                  <b>{item.studentId?.name}</b> - {item.studentId?.email}
                </li>
              ))}
            </ol>
          )}
        </div>

        <div className="mt-4">
          <h2>Attendance Percentage</h2>

          {attendanceStats.length === 0 ? (
            <p>No attendance data</p>
          ) : (
            <table className="table border mt-3">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Attended</th>
                  <th>Total Sessions</th>
                  <th>Percentage</th>
                </tr>
              </thead>
              <tbody>
                {attendanceStats.map((student, index) => (
                  <tr key={index}>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.attended}</td>
                    <td>{student.totalSessions}</td>
                    <td>{student.percentage}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
      <TeacherFooter/>
    </div>
  );
}

export default TeacherClassDetail;

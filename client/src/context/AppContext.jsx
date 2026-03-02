import axios from "axios";
import { useEffect } from "react";
import { createContext, useState } from "react";

export const AppContent = createContext();

export const AppContentProvider = (props) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [isLoggedin, setIsLoggedin] = useState(false);
  const [userData, setUserData] = useState(null);
  const [classes, setClasses] = useState([]);
  const [classDetail, setClassDetail] = useState(null);
  const [attendanceList, setAttendanceList] = useState([]);
  const [attendanceStats, setAttendanceStats] = useState([]);
  const [studentClassAttendance, setStudentClassAttendance] = useState(null);
  const [overallAttendance, setOverallAttendance] = useState(null);
  const [quizData, setQuizData] = useState(null);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [quizResults, setQuizResults] = useState([]);
  const [recentQuizResult, setRecentQuizResult] = useState(null);

  useEffect(() => {
    getUserData();
  },[]);

  const logoutUser = async () => {
  try {
    const res = await axios.post(
      `${backendUrl}/api/user/logout`,
      {},
      { withCredentials: true }
    );

    if (res.data.success) {
      setUserData(null);
      setIsLoggedin(false);
    }

  } catch (error) {
    console.log(error);
  }
};

  const getUserData = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/user/data", {
        withCredentials: true,
      });
      data.success ? setUserData(data.userData) : alert(data.error);
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  const getMyClasses = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/classes/my-classes", {
        withCredentials: true,
      });
      data.success ? setClasses(data.classes) : alert(data.error);
    } catch (error) {
      alert(data.error);
    }
  };

  const getClassDetail = async (classId) => {
    try {
      const { data } = await axios.get(
        `${backendUrl}/classes/detail/${classId}`,
        { withCredentials: true },
      );
      data.success ? setClassDetail(data.classData) : alert(data.error);
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  const getSessionAttendance = async (sessionId) => {
    try {
      const res = await axios.get(
        `${backendUrl}/session/attendance/${sessionId}`,
        { withCredentials: true },
      );
      if (res.data.success) {
        setAttendanceList(res.data.attendance);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getLatestSession = async (classId) => {
    try {
      const res = await axios.get(`${backendUrl}/session/latest/${classId}`, {
        withCredentials: true,
      });

      if (res.data.success && res.data.session) {
        getSessionAttendance(res.data.session._id);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getAttendanceStats = async (classId) => {
    try {
      const res = await axios.get(`${backendUrl}/session/stats/${classId}`, {
        withCredentials: true,
      });
      if (res.data.success) {
        setAttendanceStats(res.data.result);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getStudentClassAttendance = async (classId) => {
    try {
      const res = await axios.get(
        `${backendUrl}/session/student/class-attendance/${classId}`,
        { withCredentials: true },
      );
      if (res.data.success) {
        setStudentClassAttendance(res.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getStudentOverallAttendance = async () => {
    try {
      const res = await axios.get(
        `${backendUrl}/session/student/overall-attendance`,
        { withCredentials: true },
      );
      if (res.data.success) {
        setOverallAttendance(res.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getQuizByClass = async (classId) => {
  try {
    const res = await axios.get(
      `${backendUrl}/quiz/class/${classId}`,
      { withCredentials: true }
    );

    if (res.data.success) {
      setQuizData(res.data.quiz);
      setQuizQuestions(res.data.questions);
    }
  } catch (error) {
    console.log(error);
  }
};

const submitQuiz = async (quizId, answers) => {
  try {
    const res = await axios.post(
      `${backendUrl}/quiz/submit-quiz`,
      { quizId, answers },
      { withCredentials: true }
    );

    return res.data;

  } catch (error) {
    console.log(error);
  }
};

const getStudentQuizResults = async (classId) => {
  try {
    const res = await axios.get(
      `${backendUrl}/quiz/student/class/${classId}`,
      { withCredentials: true }
    );

    if (res.data.success) {
      setQuizResults(res.data.results);
    }
  } catch (error) {
    console.log(error);
  }
};

const getRecentQuizResult = async () => {
  try {
    const res = await axios.get(
      `${backendUrl}/quiz/student/recent`,
      { withCredentials: true }
    );

    if (res.data.success) {
      setRecentQuizResult(res.data.result);
    }
  } catch (error) {
    console.log(error);
  }
};

  const value = {
    backendUrl,
    isLoggedin,
    setIsLoggedin,
    logoutUser,
    userData,
    setUserData,
    getUserData,
    classes,
    setClasses,
    getMyClasses,
    classDetail,
    setClassDetail,
    getClassDetail,
    attendanceList,
    setAttendanceList,
    getSessionAttendance,
    getLatestSession,
    attendanceStats,
    setAttendanceStats,
    getAttendanceStats,
    studentClassAttendance,
    setStudentClassAttendance,
    getStudentClassAttendance,
    overallAttendance,
    setOverallAttendance,
    getStudentOverallAttendance,
    quizData, setQuizData, getQuizByClass,
    quizQuestions, setQuizQuestions, submitQuiz,
    quizResults, setQuizResults, getStudentQuizResults,
    recentQuizResult, setRecentQuizResult, getRecentQuizResult
  };
  return (
    <AppContent.Provider value={value}>{props.children}</AppContent.Provider>
  );
};

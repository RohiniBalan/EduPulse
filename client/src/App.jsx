import {Routes, Route} from 'react-router-dom';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from './common/home';
import Login from './common/login';
import Signup from './common/signup';
import StudentDashboard from './components/student/studentDashboard';
import TeacherDashboard from './components/teacher/teacherDashboard';
import CreateClass from './components/teacher/createClass';
import JoinClass from './components/student/joinClass';
import StudentClassDetail from './components/student/studentClassDetail';
import TeacherClassDetail from './components/teacher/teacherClassDetail';
import StudentLive from './components/student/studentLive';
import TeacherLiveClass from './components/teacher/teacherLiveClass';
import TeacherQuizPage from './components/teacher/teacherQuizPage';
import StudentQuizPage from './components/student/studentQuizPage';
import TermsConditions from './common/termsConditions';
import PrivacyPolicy from './common/privacyPolicy';
import NeedHelp from './common/needHelp';



function App(){
  return(
    <>
    <ToastContainer position="top-right" autoClose={3000} />
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/login' element={<Login/>} />
      <Route path='/signup' element={<Signup/>} />
      <Route path='/terms-condition' element={<TermsConditions/>} />
      <Route path='/privacy-policy' element={<PrivacyPolicy/>} />
      <Route path='/need-help' element={<NeedHelp/>} />

      {/* STUDENT ROUTES */}
      <Route path='/student/dashboard' element={<StudentDashboard/>} />
      <Route path='/student/join-class' element={<JoinClass/>} />
      <Route path='/student/class/:id' element={<StudentClassDetail/>} />
      <Route path='/student/live/:sessionId' element={<StudentLive/>} />
      <Route path='/student/class/:id/quiz' element={<StudentQuizPage/>} />

      {/* TEACHER ROUTES */}
      <Route path='/teacher/dashboard' element={<TeacherDashboard/>} />
      <Route path='/teacher/create-class' element={<CreateClass/>} />
      <Route path='/teacher/class/:id' element={<TeacherClassDetail/>} />
      <Route path='/teacher/live/:sessionId' element={<TeacherLiveClass/>} />
      <Route path='/teacher/class/:id/quiz' element={<TeacherQuizPage/>}/>

    </Routes>
    </>
  )
}

export default App;
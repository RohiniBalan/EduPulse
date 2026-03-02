import { useNavigate } from "react-router-dom";

function TeacherFooter(){
    const navigate = useNavigate();
    return(
        <div className="text-center p-3 min-footer">
            <span>© 2026 EduPulse | <span onClick={()=> navigate('/teacher/dashboard')}>Teacher Portal</span> | Manage Smartly</span>
        </div>
    )
}

export default TeacherFooter;
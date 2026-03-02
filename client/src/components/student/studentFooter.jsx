import { useNavigate } from "react-router-dom";

function StudentFooter(){
    const navigate = useNavigate();
    return(
        <div className="d-flex justify-content-between px-4 p-4 min-footer">
            <span className="ps-5">© 2026 EduPulse | <span onClick={()=> navigate('/student/dashboard')}>Student Portal</span></span>
            <span className="pe-5" onClick={()=> navigate('/need-help')}>Need Help?</span>
        </div>
    )
}

export default StudentFooter;
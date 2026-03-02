import { useContext } from "react";
import Logo from "../assets/logo.png";
import { AppContent } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

function NavbarCommon(){

  const {logoutUser} = useContext(AppContent);
  const navigate = useNavigate();

    return(
        <div className="nav-dashboard px-5">
        <div className="text-start d-flex align-items-center">
          <img src={Logo} alt="" height="80px" className="rounded-pills" />
          <span className="h1">EduPulse</span>
          <button className="btn logout ms-auto" onClick={async()=>{await logoutUser(); 
            navigate('/');
          }}>Logout</button>
        </div>
      </div>
    )
}

export default NavbarCommon;
import { useNavigate } from "react-router-dom";
import Logo from "../assets/logo.png";
import { IoMdMail } from "react-icons/io";
import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import Help from "../assets/help.jpg";

function NeedHelp() {
  const navigate = useNavigate();
  return (
    <div className="terms border help">
      <div className="d-flex align-items-center copyright px-5 py-1">
        <img
          src={Logo}
          alt="Logo"
          height="60px"
          className="rounded-pills"
          onClick={() => navigate("/")}
        />
        <span className="fs-2 fw-bold">EduPulse</span>
        <div className="ms-auto">
          <button
            className="btn btn-register"
            onClick={() => navigate("/signup")}
          >
            Register
          </button>
        </div>
      </div>

      <div className="text-center py-4">
        <h2>Need Help?</h2>
      </div>

      <div className="px-5 py-3">
        <h4>Contact Support</h4>
        <p style={{ fontStyle: "italic" }}>
          Have questions or need assistance? Our support team is here to help
          you every step of the way.
        </p>
        <div className="d-flex align-items-center justify-content-evenly">
          <div>
            <div className="d-flex gap-3 contact">
              <IoMdMail className="fs-4 mail text-danger" />
              <p>support@edupulse.com</p>
            </div>
            <div className="d-flex gap-3 contact">
              <FaPhoneAlt className="fs-4 phone text-primary" />
              <p>+91 8056704458</p>
            </div>
            <div className="d-flex gap-3 contact">
              <FaLocationDot className="fs-4 location text-success" />
              <p>Coimbatore, India</p>
            </div>
          </div>
          <div>
            <img src={Help} alt="Help Image" height="180px" />
          </div>
        </div>
      </div>

      <div className="px-5 py-3 d-flex justify-content-between copyright">
        <span>
          © 2026 EduPulse |{" "}
          <span onClick={() => navigate("/privacy-policy")}>
            Privacy Policy
          </span>{" "}
          |{" "}
          <span onClick={() => navigate("/terms-condition")}>
            Terms & Conditions
          </span>
        </span>
        <span className="text-end">© 2026 EduPulse. All reserved.</span>
      </div>
    </div>
  );
}

export default NeedHelp;

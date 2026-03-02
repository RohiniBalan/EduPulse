import { FaSquareInstagram } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import Logo from "../assets/logo.png";
import { IoMdMail } from "react-icons/io";
import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import Nav from "react-bootstrap/Nav";
import { NavLink } from "react-router-dom";

function Footer() {

  const navigate = useNavigate();
  return (
    <div className="footer-section">
    <div className="main-footer px-5 py-5">
      <div className="d-flex justify-content-between px-5">
        <div className="about-footer">
          <img
            src={Logo}
            alt="Logo"
            height="80px"
            className="rounded-pills"
            onClick={() => navigate("/")}
          />
          <span className="fs-2 fw-bold">EduPulse</span>
          <p className="about">A modern LMS for managing classes, attendance, and quizzes.</p>
        </div>

        <div>
          <h4>Quick Links</h4>
            <Nav.Link href="#home" className="footer-link">Home</Nav.Link>
            <Nav.Link href="#features" className="footer-link">Features</Nav.Link>
          <Nav.Link href="#works" className="footer-link">How it Works</Nav.Link>
          <Nav.Link href="#testimonials" className="footer-link">Testimonials</Nav.Link>
        </div>

        <div className="contact">
          <h4>Contact Us</h4>
          <div className="d-flex gap-3">
            <IoMdMail className="fs-4 mail"/>
            <p>support@edupulse.com</p>
          </div>
          <div className="d-flex gap-3">
            <FaPhoneAlt className="fs-4 phone"/>
            <p>+91 8056704458</p>
          </div>
          <div className="d-flex gap-3">
            <FaLocationDot className="fs-4 location" />
            <p>Coimbatore, India</p>
          </div>
          <div className="d-flex gap-3 fs-2">
            <FaSquareInstagram className="insta"/>
            <FaTwitter className="twitter" />
            <FaGithub className="github" />
            <FaLinkedin className="linkedin" />
          </div>
        </div>
      </div>
      <hr />
      <div>
        <div className="px-5 pt-2 d-flex justify-content-between">
          <span>© 2026 EduPulse | <span onClick={()=> navigate('/privacy-policy')}>Privacy Policy</span> | <span onClick={()=>navigate('/terms-condition')}>Terms & Conditions</span></span>
          <span className="text-end">© 2026 EduPulse. All reserved.</span>
        </div>
      </div>
    </div>
    </div>
  );
}

export default Footer;
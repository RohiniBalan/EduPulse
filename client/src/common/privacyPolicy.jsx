import { useNavigate } from "react-router-dom";
import Logo from "../assets/logo.png";
import { IoMdMail } from "react-icons/io";
import { FaLocationDot } from "react-icons/fa6";

function PrivacyPolicy() {
  const navigate = useNavigate();
  return (
    <div className="terms border">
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

      <div className="text-center py-5 main-heading">
        <h2>Privacy Policy</h2>
        <p>Last Updated: February 2026</p>
      </div>

      <div className="px-5 py-4">
        <p>
          Welcome to EduPulse. Your privacy is important to us. This Privacy
          Policy explains how we collect, use, and protect your information when
          you use our Learning Management System.
        </p>
        <ol>
          <li className="h4">Information We Collect</li>
          <dl>
            <dd>We collect the following information when you use EduPulse:</dd>
            <dt>Personal Information:</dt>
            <ul>
              <li>Name</li>
              <li>Email address</li>
              <li>Role (Student / Teacher)</li>
              <li>Department (for students)</li>
            </ul>
            <dt>Academic Data:</dt>
            <ul>
              <li>Attendance records</li>
              <li>Quiz attempts and scores</li>
              <li>Class participation details</li>
            </ul>
            <dt>Technical Information:</dt>
            <ul>
              <li>Login session data (via secure JWT cookies)</li>
              <li>Browser type and device information</li>
            </ul>
          </dl>
          <li className="h4">How We Use Your Information</li>
          <dl>
            <dd>We use the collected information to:</dd>
            <ul>
              <li>Create and manage user accounts</li>
              <li>Authenticate users securely</li>
              <li>Record attendance</li>
              <li>Conduct quizzes and calculate scores</li>
              <li>Improve platform performance</li>
              <li>Provide support services</li>
            </ul>
          </dl>
          <li className="h4">Cookies & Authentication</li>
          <dl>
            <dd>
              EduPulse uses secure HTTP-only cookies to store authentication
              tokens.
            </dd>
            <dd>These cookies:</dd>
            <ul>
              <li>Are not accessible via JavaScript</li>
              <li>Expire automatically after a set duration</li>
              <li>Are used only for secure login sessions</li>
            </ul>
          </dl>
          <li className="h4">Data Security</li>
          <dl>
            <dd>We implement:</dd>
            <ul>
              <li>Password encryption using bcrypt</li>
              <li>JWT-based authentication</li>
              <li>Secure database storage</li>
              <li>Role-based access control</li>
            </ul>
            <dd>
              We do not sell or share your personal data with third parties.
            </dd>
          </dl>
          <li className="h4">Data Retention</li>
          <dl>
            <dd>We retain your data as long as your account remains active.</dd>
            <dd>Users may request account deletion by contacting support.</dd>
          </dl>
          <li className="h4">Your Rights</li>
          <dl>
            <dd>You have the right to::</dd>
            <ul>
              <li>Access your stored data</li>
              <li>Request corrections</li>
              <li>Contact us regarding privacy concerns</li>
            </ul>
          </dl>
          <li className="h4">Contact Us</li>
          <dl>
            <dd>
              If you have any questions regarding this Privacy Policy, contact
              us at:
            </dd>
            <ul>
              <li>
                <div className="d-flex gap-3">
                  <IoMdMail className="fs-4 mail text-danger" />
                  <p>support@edupulse.com</p>
                </div>
              </li>
              <li>
                <div className="d-flex gap-3">
                  <FaLocationDot className="fs-4 location text-success" />
                  <p>Coimbatore, India</p>
                </div>
              </li>
            </ul>
          </dl>
        </ol>
      </div>

      <div className="px-5 py-3 d-flex justify-content-between copyright">
        <span>
          © 2026 EduPulse | <span onClick={()=> navigate('/privacy-policy')}>Privacy Policy</span> |{" "}
          <span onClick={() => navigate("/terms-condition")}>
            Terms & Conditions
          </span>
        </span>
        <span className="text-end">© 2026 EduPulse. All reserved.</span>
      </div>
    </div>
  );
}

export default PrivacyPolicy;

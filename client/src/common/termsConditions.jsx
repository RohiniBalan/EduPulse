import { useNavigate } from "react-router-dom";
import Logo from "../assets/logo.png";

function TermsConditions() {
    const navigate = useNavigate();
  return (
    <div className="terms border">
      <div className="d-flex align-items-center px-5 py-1 copyright">
        <img
          src={Logo}
          alt="Logo"
          height="60px"
          className="rounded-pills"
          onClick={() => navigate("/")}
        />
        <span className="fs-2 fw-bold">EduPulse</span>
        <div className="ms-auto">
            <button className="btn btn-register" onClick={()=> navigate('/signup')}>Register</button>
        </div>
      </div>

      <div className="text-center py-5 main-heading">
        <h2>Terms and Conditions</h2>
        <p>Last Updated: February 2026</p>
      </div>

      <div className="px-5 py-4">
        <p>
          By using EduPulse, you agree to the following terms and conditions.
        </p>
        <ol>
          <li className="h4">Account Responsibility</li>
          <dl>
            <dd>Users musts:</dd>
            <ul>
              <li>Private accurate information</li>
              <li>Maintain confidentiality of login credentials</li>
              <li>Not share accounts with others</li>
            </ul>
          </dl>
          <li className="h4">Acceptable Use</li>
          <dl>
            <dd>You agree NOT to:</dd>
            <ul>
              <li>Use the platform for illegal activities</li>
              <li>Attempt to hack or manipulate data</li>
              <li>Disrupt live classes</li>
              <li>Cheat during quizzes</li>
            </ul>
          </dl>
          <li className="h4">Academic Integrity</li>
          <dl>
            <dd>Students must:</dd>
            <ul>
              <li>Submit original quiz responses</li>
              <li>Avoid impersonation</li>
              <li>Respect academic guidelines</li>
            </ul>
            <dd>Teachers must:</dd>
            <ul>
              <li>Use the system responsibly</li>
              <li>Maintain fair grading standards</li>
            </ul>
          </dl>
          <li className="h4">Platform Availability</li>
          <dl>
            <dd>
              We aim to ensure uninterrupted access, but we do not guarantee:
            </dd>
            <ul>
              <li>Continuous availability</li>
              <li>Error-free performance</li>
              <li>Immediate bug resolution</li>
            </ul>
          </dl>
          <li className="h4">Suspension & Termination</li>
          <dl>
            <dd>EduPulse reserves the right to:</dd>
            <ul>
              <li>Suspend accounts for misuse</li>
              <li>Remove harmful content</li>
              <li>Terminate access for policy violations</li>
            </ul>
          </dl>
          <li className="h4">Limitation of Liability</li>
          <dl>
            <dd>EduPulse is not responsible for:</dd>
            <ul>
              <li>Data loss due to user negligence</li>
              <li>Internet connectivity issues</li>
              <li>External technical failures</li>
            </ul>
          </dl>
        </ol>
      </div>

        <div className="px-5 py-3 d-flex justify-content-between copyright">
          <span>
            © 2026 EduPulse | <span onClick={()=> navigate('/privacy-policy')}>Privacy Policy</span> |{" "}
            <span onClick={()=> navigate('/terms-condition')}>Terms & Conditions</span>
          </span>
          <span className="text-end">© 2026 EduPulse. All reserved.</span>
        </div>

    </div>
  );
}

export default TermsConditions;

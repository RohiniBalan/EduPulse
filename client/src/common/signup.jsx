import { useNavigate } from "react-router-dom";
toast.success("Login successful!");
import { FaLock } from "react-icons/fa";
import { FaGlobe } from "react-icons/fa6";
import { FaUser } from "react-icons/fa";
import { useContext, useState } from "react";
import { AppContent } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [department, setDepartment] = useState("");

  const { backendUrl, setIsLoggedin, getUserData } = useContext(AppContent);

  const submitHandler = async (e) => {
    try {
      e.preventDefault();
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(backendUrl + "/auth/register", {
        name,
        email,
        password,
        role,
        department : role === 'student' ? department : undefined
      });
      if (data.success) {
        toast.success("Registered successfully!")
        setIsLoggedin(true);
        getUserData();
        if(role==='teacher'){
          navigate("/teacher/dashboard");
        }
        else{
          navigate("/student/dashboard");
        }
      } else {
        toast.error(data.error);
      }
    } catch (error) {
      toast.error(data.error);
    }
  };
  return (
    <div className="background background-signup">
    <div className="login-container signup-container text-center py-2">
      <h1 className="py-3">Create Account</h1>
      <form onSubmit={submitHandler}>
        <div className=" text-center d-flex flex-column align-items-center justify-content-evenly  gap-3">
          <div className="d-flex gap-1 align-items-center justify-content-evenly text-feild p-2 rounded-pill">
            <FaUser className="fs-3 icon" />
            <input
              type="text"
              placeholder="Full Name"
              className="input"
              onChange={(e) => setName(e.target.value)}
              value={name}
              required
            />
          </div>
          <div className="d-flex gap-1 align-items-center justify-content-evenly text-feild p-2 rounded-pill">
            <FaGlobe className="fs-3 icon" />
            <input
              type="email"
              placeholder="Email"
              className="input"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              required
            />
          </div>
          <div className="d-flex gap-1 align-items-center justify-content-evenly text-feild p-2 rounded-pill">
            <FaLock className="fs-4 icon" />
            <input
              type="password"
              placeholder="Password"
              className="input"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              required
            />
          </div>
          <div className="d-flex gap-1 align-items-center justify-content-evenly text-feild p-2 rounded-pill">
            <FaUser className="fs-3 icon" />
            <select
              className="input select"
              onChange={(e) => setRole(e.target.value)}
              value={role}
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </select>
          </div>
          {role === "student" && (
            <div className="d-flex gap-1 align-items-center justify-content-evenly text-feild p-2 rounded-pill">
              <FaGlobe className="fs-3 icon" />
              <input
                type="text"
                placeholder="Department"
                className="input"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                required
              />
            </div>
          )}

          <button className="btn">Sign Up</button>
          <p>
            Already have an account? {"  "}
            <span onClick={() => navigate("/login")} className="link">
              Login here
            </span>
          </p>
        </div>
      </form>
    </div>
    </div>
  );
}

export default Signup;

import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaLock } from "react-icons/fa";
import { FaGlobe } from "react-icons/fa6";
import { useContext, useState } from "react";
import { AppContent } from "../context/AppContext";
import axios from "axios";

function Login() {
  const navigate = useNavigate();
  const { backendUrl, setIsLoggedin, getUserData } = useContext(AppContent);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = async (e) => {
    try {
      e.preventDefault();
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(backendUrl + "/auth/login", {
        email,
        password,
      });
      if (data.success) {
        toast.success("Login successful!");
        setIsLoggedin(true);
        await getUserData();
        setEmail("");
        setPassword("");
        const role = data.user.role;
        if (role === "teacher") {
          navigate("/teacher/dashboard");
        } else {
          navigate("/student/dashboard");
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };
  return (
    <div className="background">
      <div className="login-container text-center py-2">
        <h1 className="py-3">Login</h1>
        <form onSubmit={submitHandler}>
          <div className=" text-center d-flex flex-column align-items-center justify-content-evenly  gap-3">
            <div className="d-flex gap-1 align-items-center justify-content-evenly text-feild p-2 rounded-pill">
              <FaGlobe className="fs-3 icon" />
              <input
                type="email"
                placeholder="Email"
                className="input"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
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
              />
            </div>
            <button className="btn">Login</button>
            <p>
              Don't have an account? {"  "}
              <span onClick={() => navigate("/signup")} className="link">
                Sign Up
              </span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;

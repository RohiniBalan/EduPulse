import { useNavigate } from "react-router-dom";
import NavBarSection from "./navbar";
import HomeImage from "../assets/home.png";
import LiveClass from "../assets/live-class.jpg";
import Attendance from "../assets/attendance.jpg";
import Quiz from "../assets/quiz.jpg";
import { FaArrowRight } from "react-icons/fa";
import Footer from "./footer";
import Testimonial from "./testimonial";

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <NavBarSection />
      <div className="home-container">
        <div className="container-fluid" id="home">
          <div className="row align-items-center justify-content-evenly first-section">
            <div className="col-lg-5 ps-5">
              <h1 className="heading">
                Real-Time Classroom <br /> Interaction Platform
              </h1>
              <p>
                Engage students instantly with live <br /> polls, quizes, and
                attendance.
              </p>
              <button
                onClick={() => navigate("/signup")}
                className="btn btn-start p-2"
              >
                Get Started
              </button>
            </div>
            <div className="col-lg-5">
              <img src={HomeImage} alt="" height="500px" width="500px" />
            </div>
          </div>
        </div>

        <div className="text-center features container py-5" id="features">
          <h3>Features</h3>
          <div className="row justify-content-evenly align-items-center">
            <div className="col-lg-3">
              <img src={LiveClass} alt="" height="170px" />
              <h3>Live Classes</h3>
              <p>Conduct interactive live sessions with ease.</p>
            </div>
            <div className="col-lg-3">
              <img src={Attendance} alt="" height="170px" />
              <h3>Attendance Tracking</h3>
              <p>Track students attendance automatically.</p>
            </div>
            <div className="col-lg-3">
              <img src={Quiz} alt="" height="170px" />
              <h3>Quizzes</h3>
              <p>Create and manage quizzes with automatic scoring.</p>
            </div>
          </div>
        </div>

        <div className="container-fluid work-container pt-4 pb-5" id="works">
          <h3 className="text-center">How it Works</h3>
          <div className="d-flex align-items-center justify-content-evenly pt-4">
            <div className=" work border p-3">
              <div
                className="text-center rounded-pill"
                style={{
                  background: "#6e93e4",
                  width: "40px",
                  height: "40px",
                  fontSize: "25px",
                  display: "inline-block",
                }}
              >
                1
              </div>
              <h4 style={{ display: "inline-block", paddingLeft: "10px" }}>
                Sign Up
              </h4>
              <p className="p-2">Create your account in just a few clicks.</p>
            </div>
            <div className=" fs-1 arrow">
              <FaArrowRight />
            </div>
            <div className=" work border p-3">
              <div
                className="text-center rounded-pill"
                style={{
                  background: "#6e93e4",
                  width: "40px",
                  height: "40px",
                  fontSize: "25px",
                  display: "inline-block",
                }}
              >
                2
              </div>
              <h4 style={{ display: "inline-block", paddingLeft: "10px" }}>
                Manage Classes
              </h4>
              <p className="p-2">
                Set up your classes, add students, and track attendance &
                quizzes.
              </p>
            </div>
            <div className=" fs-1 arrow">
              <FaArrowRight />
            </div>
            <div className="work border p-3">
              <div
                className="text-center rounded-pill"
                style={{
                  background: "#6e93e4",
                  width: "40px",
                  height: "40px",
                  fontSize: "25px",
                  display: "inline-block",
                }}
              >
                3
              </div>
              <h4 style={{ display: "inline-block", paddingLeft: "10px" }}>
                Track Progress
              </h4>
              <p className="p-2">
                View results, track attendance and analyse performance.
              </p>
            </div>
          </div>
        </div>

        <Testimonial/>

      </div>

      <div
        className="text-center py-5 first-section"
        style={{ backgroundColor: "#e5eaf4" }}
      >
        <h1>Join Us and Transform Your Teaching!</h1>
        <p>Sign up now and start managing you classes effortlessly.</p>
        <button
          onClick={() => navigate("/signup")}
          className="btn btn-sign px-3 py-2"
        >
          Sign Up Now
        </button>
      </div>

      <Footer />
    </div>
  );
}

export default Home;

import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AppContent } from "../../context/AppContext";
import NavbarCommon from "../../common/navbarCommon";
import StudentFooter from "./studentFooter";
import { toast } from "react-toastify";

function JoinClass() {
  const [classCode, setClassCode] = useState("");
  const navigate = useNavigate();
  const { backendUrl } = useContext(AppContent);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        backendUrl + "/classes/join",
        { classCode },
        { withCredentials: true },
      );

      if (data.success) {
        toast.success("Joined class successfully!")
        navigate("/student/dashboard");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="join-class">
      <div className="create-class border m-auto text-center">
        <div className="join-container create-join-container">
          <NavbarCommon />
          <div className="p-3">
            <h1>Join a Class</h1>
            <p className="text-start px-3 mb-4">
              Enter the class code provided by your teacher.
            </p>

            <form onSubmit={submitHandler}>
              <div className="d-flex flex-column text-start m-2">
                <label>
                  Class Code <span className="require">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter class code"
                  className="my-2 ps-1 ms-2"
                  value={classCode}
                  onChange={(e) => setClassCode(e.target.value)}
                  required
                />
              </div>
              <button className="btn create-btn m-2">Join Class</button>
              <button
                type="button"
                className="btn cancel-btn m-2"
                onClick={() => navigate("/student/dashboard")}
              >
                Cancel
              </button>
            </form>
          </div>
          <StudentFooter/>
        </div>
      </div>
    </div>
  );
}

export default JoinClass;

import { useContext, useState } from "react";
import { AppContent } from "../../context/AppContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import NavbarCommon from "../../common/navbarCommon";
import TeacherFooter from "./teacherFooter";
import { toast } from "react-toastify";

function CreateClass() {
    const navigate = useNavigate();
  const [className, setClassName] = useState("");
  const [subject, setSubject] = useState("");
  const [classCode, setClassCode] = useState("");
  const [description, setDescription] = useState("");

  const { backendUrl } = useContext(AppContent);
  const submitHandler =async (e)=>{
    try{
        e.preventDefault();
        const {data} = await axios.post(backendUrl + "/classes/create",{
            className, subject, classCode, description
        });
        if(data.success){
            toast.success("Class created!")
            navigate('/teacher/dashboard')
        }
        else{   
            toast.error(data.error)
        }
    }
    catch(error){
        toast.error(error.message)
    }
  }

  return (
    <div className="create-class border m-auto text-center mt-2">
      <div className="join-container create-join-container">
          <NavbarCommon/>
      <div className="m-4 create-container">
        <h1>Create New Class</h1>
        
        <form onSubmit={submitHandler}>
          <div className="d-flex flex-column text-start m-2">
            <label>
              Class Name <span className="require">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter class name"
              className="my-2 ps-1 ms-2"
              onChange={(e) => setClassName(e.target.value)}
              value={className}
              required
            />
          </div>

          <div className="d-flex flex-column text-start m-2">
            <label>
              Subject <span className="require">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter subject"
              className="my-2 ps-1 ms-2 outline-none"
              onChange={(e) => setSubject(e.target.value)}
              value={subject}
              required
            />
          </div>

          <div className="d-flex flex-column text-start m-2">
            <label>
              Class Code <span className="require">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter class code"
              className="my-2 ps-1 ms-2"
              onChange={(e) => setClassCode(e.target.value)}
              value={classCode}
              required
            />
          </div>

          <div className="d-flex flex-column text-start m-2">
            <label>
              Description <span className="require">*</span>
            </label>
            <textarea
              placeholder="Enter class description"
              className="my-2 ps-1 ms-2"
              onChange={(e) => setDescription(e.target.value)}
              value={description}
            ></textarea>
          </div>

          <button className="btn create-btn m-2">Create</button>
          <button className="btn cancel-btn m-2" type="button" onClick={()=> navigate("/teacher/dashboard")}>Cancel</button>
        </form>
      </div>
      <TeacherFooter/>
      </div>
    </div>
  );
}

export default CreateClass;

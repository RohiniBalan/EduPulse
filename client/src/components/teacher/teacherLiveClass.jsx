import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import socket from "../../socket";
import axios from "axios";
import NavbarCommon from "../../common/navbarCommon";
import { IoSend } from "react-icons/io5";
import TeacherFooter from "./teacherFooter";
import { toast } from "react-toastify";

function TeacherLiveClass() {
  const { sessionId } = useParams();
  const [liveCount, setLiveCount] = useState(0);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    socket.emit("join-session", sessionId);
    console.log("Teacher joined session:", sessionId);

    socket.on("live-count", (count) => {
      console.log("User in session:", count);
      setLiveCount(count);
    });

    socket.on("receive-message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.emit("leave-session", sessionId);
      socket.off("live-count");
      socket.off("receive-message");
    };
  }, [sessionId]);

  const handleEndSession = async () => {
    try {
      await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/session/end/${sessionId}`,
        {},
        { withCredentials: true },
      );
      navigate("/teacher/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const handleSendMessage = () => {
    if (!message.trim()) return;
    socket.emit("send-message", {
      sessionId,
      message,
      sender: "Teacher",
    });
    setMessage("");
  };

  return (
    <div className="join-class">
    <div className="live-class border">
      <NavbarCommon />
      <div className="my-4 mx-5">
        <h1 className="text-center">Live Chat</h1>
        <div className="text-end my-3 mb-4">
        <button onClick={handleEndSession} className="btn btn-danger">
        End Live Session
      </button>

        </div>
        <div style={{ height: "200px", overflowY: "scroll", padding: "20px" }}>
          {messages.map((msg, index) => (
            <div key={index}>
              <b>{msg.sender}:</b>
              {msg.message} ({msg.time})
            </div>
          ))}
        </div>

        <div className="d-flex justify-content-evenly">
          <input
            type="text"
            placeholder="Type message here ..."
            onChange={(e) => setMessage(e.target.value)}
            value={message}
            className="p-2"
          />
          <button onClick={handleSendMessage} className="p-1 btn send-btn fs-4"><IoSend /></button>
        </div>
      </div>
      <TeacherFooter/>
      
    </div>
    </div>
  );
}

export default TeacherLiveClass;

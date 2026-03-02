import { useEffect, useState } from "react";
import socket from "../../socket";
import { useNavigate, useParams } from "react-router-dom";
import NavbarCommon from "../../common/navbarCommon";
import { IoSend } from "react-icons/io5";
import StudentFooter from "./studentFooter";

function StudentLive() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.emit("join-session", sessionId);
    console.log("Student joined session:", sessionId);

    socket.on("session-message", (data) => {
      console.log("Message from server:", data.message);
    });

    socket.on("live-count", (count) => {
      console.log("User in session:", count);
    });

    socket.on("session-ended", () => {
      alert("Session ended by teacher");
      navigate("/student/dashboard");
    });

    socket.on("receive-message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.emit("leave-session", sessionId);
      socket.off("session-message");
      socket.off("live-count");
      socket.off("session-ended");
      socket.off("receive-message");
    };
  }, [sessionId]);

  const handleSendMessage = () => {
    if (!message.trim()) return;
    socket.emit("send-message", {
      sessionId,
      message,
      sender: "Student",
    });
    setMessage("");
  };

  return (
    <div className="join-class">
    <div className="live-class border">
      <NavbarCommon />
      <div className="my-4 mx-5">
        <h1 className="text-center">Live Chat</h1>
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
      <StudentFooter/>
    </div>
    </div>
  );
}

export default StudentLive;

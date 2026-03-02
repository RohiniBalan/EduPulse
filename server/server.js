import express from "express";
import cors from "cors";
import "dotenv/config";
import cookieParser from "cookie-parser";
import connectDB from "./config/mongodb.js";
import http from "http";
import {Server} from "socket.io";
import loginRouter from "./routes/loginRoutes.js";
import userRouter from "./routes/userRoutes.js";
import classRouter from "./routes/classRoutes.js";
import sessionRouter from "./routes/sessionRoutes.js";
import attendanceModel from "./model/attendanceModel.js";
import jwt from "jsonwebtoken";
import quizRouter from "./routes/quizRoutes.js";

const app = express();
const port = process.env.PORT || 4000;


const allowedOrigin = ['http://localhost:5173']
app.use(express.json());
app.use(cookieParser())
app.use(cors({origin:allowedOrigin, credentials:true}));


app.get('/', (req,res)=>{
    res.send("API Working")
})

app.use('/auth', loginRouter);
app.use('/api/user', userRouter)
app.use('/classes', classRouter);
app.use('/session', sessionRouter);
app.use('/quiz', quizRouter);


const server = http.createServer(app);
const io = new Server(server,{
    cors:{
        origin: 'http://localhost:5173',
        methods: ['GET', 'POST'],
        credentials: true
    }
})
app.set("io", io)

io.use((socket, next)=>{
    try{
        const token = socket.handshake.headers.cookie ?.split("; ").find(row => row.startsWith("token="))?.split('=')[1];
        if(!token){
            return next(new Error("Not Authorized"));
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        socket.userId = decoded.id;
        socket.userRole = decoded.role;
        next();
    }
    catch(error){
        next(new Error("Authentication error"));
    }
})


io.on("connection", (socket)=>{
    console.log("User connected:", socket.id)
    socket.on("join-session", async (sessionId) =>{
        console.log("Socket userId:", socket.userId);
        console.log("Socket role:", socket.userRole);
        socket.join(sessionId);
        if(socket.userRole === 'student'){
            const alreadyMarked = await attendanceModel.findOne({sessionId, studentId: socket.userId});
            if(!alreadyMarked){
                await attendanceModel.create({
                    sessionId, studentId: socket.userId
                });

            console.log("Attendance Marked")
            }
            else {
                console.log("Attendance already exists");
            }
        }

        const room = io.sockets.adapter.rooms.get(sessionId);
        const userCount  = room ? room.size : 0;
        io.to(sessionId).emit("live-count", userCount);
    });

    socket.on("leave-session", (sessionId) =>{
        socket.leave(sessionId);
        const room = io.sockets.adapter.rooms.get(sessionId);
        const userCount = room ? room.size : 0;
        io.to(sessionId).emit("live-count", userCount);
    });

    socket.on("send-message", ({sessionId, message, sender})=>{
        io.to(sessionId).emit("receive-message",{
            sender, message, time: new Date().toLocaleTimeString()
        })
    });

    socket.on("disconnect",()=>{
        console.log("User disconnected:", socket.id)
    })
})

const startServer = async () => {
  try {
    await connectDB();

    server.listen(port, () => {
      console.log(`Server is running on port: ${port}`);
    });

  } catch (error) {
    console.error("Server startup error:", error.message);
  }
};

startServer();
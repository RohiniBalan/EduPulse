import express from "express";
import { login, logout, register } from "../controller/loginController.js";

const loginRouter = express.Router();

loginRouter.post('/register', register);
loginRouter.post('/login', login);
loginRouter.post('/logout', logout);


export default loginRouter;
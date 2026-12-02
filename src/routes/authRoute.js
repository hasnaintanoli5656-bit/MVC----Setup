import express from "express"
import { login, signup, updateUser } from "../controller/authController.js";

const authRoute = express.Router();

authRoute.post("/signup", signup)
authRoute.post("/login", login)
authRoute.put("/update" , updateUser)



export default authRoute
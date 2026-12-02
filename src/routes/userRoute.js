import express from "express"
import { getAllUser } from "../controller/getAllUser.js"

const userRoute = express.Router()

userRoute.get("/" , getAllUser)

export {userRoute}
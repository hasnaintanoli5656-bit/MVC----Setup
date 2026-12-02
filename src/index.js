import express from "express"
import dns from "node:dns";
import dotenv from "dotenv"
import authRoute from "./routes/authRoute.js"
import connectDB from "./db/connectDB.js";
import { userRoute } from "./routes/userRoute.js";

dns.setServers(["8.8.8.8", "8.8.4.4"]);
dotenv.config();
const app = express();
app.use(express.json())

app.use("/api/auth" , authRoute)
app.use("/api/user" , userRoute)

app.listen(process.env.PORT , () => {
    console.log(`Server Is Lietening From The Port ${process.env.PORT}`)
    connectDB()  
}) 
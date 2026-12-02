import mongoose  from "mongoose";

const userSchema = new mongoose.Schema({
    name : String,
    email : {
        type : String,
        unique : true,
        require : [true , "Email must be required"]
    },
    password : {
        type : String,
        require : [true , "Password must be required"]
    }
})

const User = mongoose.model("user" , userSchema)
export default User
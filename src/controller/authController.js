import User from "../model/userModel.js";
import { errorRes, successRes } from "../utilis/responseHandler.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { sendEmailOTP } from "../service/emailsend.js";
import { v4 as uuidv4 } from 'uuid';

const signup = async (req, res) => {
  try {
    const body = req.body;
    // console.log("BODY ARAhi HA ===> ", body);

    const hashPassword = await bcrypt.hash(body.password, 10);
    // console.log("Hash Password Agaya ===> ", hashPassword);
    // await User.create(body)
    const user = new User(body);
    user.password = hashPassword;
    await user.save();
    const otp = uuidv4().slice(0,6)
    console.log("OTP Agaya ha " , otp)
    sendEmailOTP(req.body.email , otp)
    successRes(200, "True", "User Signup Successfully!", res);
  } catch (error) {
    errorRes(400, "False", error.message, res);
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const findUser = await User.findOne({ email });
    if (!findUser) {
      errorRes(400, "False", "User Not Found", res);
    }
    const isMatch = await bcrypt.compare(password, findUser.password);
    if (isMatch) {
      const token = jwt.sign(
        { id: findUser._id, email: findUser.email },
        process.env.JWT_SECRET_KEY,
        { expiresIn: "1h" },
      );
      res.status(200).json({
        status: "True",
        message: "user fined",
        token: token,
      });
    } else {
      return errorRes(400 , "False" , "Invalid Credentials!" , res)
    }
  } catch (error) {}
};

const updateUser = async (req, res) => {
  try {
    const token =
      req.headers.authorization && req.headers.authorization.split(" ")[1];
    if (!token) {
      return errorRes(400 , "False" , "NO Token Provided!" , res)
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    await User.findByIdAndUpdate(decoded.id, req.body);

    successRes(200 , "True" , "User Updated Successfully" , res)
  } catch (error) {
    errorRes(400 , "False" , error.message , res)
  }
};

export { signup, login, updateUser };

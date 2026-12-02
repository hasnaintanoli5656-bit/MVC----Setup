import User from "../model/userModel.js";
import { errorRes, successRes } from "../utilis/responseHandler.js";
import jwt from "jsonwebtoken";

const signup = async (req, res) => {
  try {
    const body = req.body;
    console.log("BODY ARAhi HA ===> ", body);

    // await User.create(body)
    const user = new User(body);
    await user.save();
    successRes(200, "True", "User Signup Successfully!", res);
  } catch (error) {
    errorRes(400, "False", error.message, res);
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const findUser = await User.findOne({ email });
    console.log(findUser);
    if (!findUser) {
      return res.status(400).json({
        status: "false",
        message: "Invalid Email Credentials!",
      });
    }
    if (findUser.password !== password) {
      return res.status(400).json({
        status: "false",
        message: "Invalid Password Credentials!",
      });
    }
    const token = jwt.sign(
      { id: findUser._id, email: findUser.email },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "1h" },
    );
    return res.status(200).json({
      status: "True",
      message: "user fined",
      token: token,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const token =
      req.headers.authorization && req.headers.authorization.split(" ")[1];
    if (!token) {
      return res.status(404).json({
        status: "False",
        message: "No Token Provided!",
      });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    const userUpdate = await User.findByIdAndUpdate(decoded.id , req.body)

    res.status(200).json({
        status : "True",
        message : 'User Updated Successfully'
    })
  } catch (error) {
    res.status(400).json({
      status: "False",
      message: error.message,
    });
  }
};

export { signup, login, updateUser };

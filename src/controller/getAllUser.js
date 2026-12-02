import User from "../model/userModel.js"
import { errorRes, successRes } from "../utilis/responseHandler.js"

const getAllUser = async (req , res) => {
    try {
        const  limit = req.query.limit * 1 || 10 
        const  page = req.query.page * 1 || 1
        const  skip = (page - 1) * limit
        
        // console.log('LIMIT' , limit);
        // console.log('PAGE' , page);
        // console.log('SKIP' , skip);
        const alluser = await User.find().limit(limit).skip(skip)
        if(alluser){
            successRes(200 , "True" , 'All User Has Been Fetched' , res , alluser)
        }
    } catch (error) {
       errorRes(400,"False",error.message,res) 
    }
}

export {getAllUser}
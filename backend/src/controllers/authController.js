import userService from "../services/userService.js";
import AppError from "../utils/AppError.js";
import jwt from 'jsonwebtoken';

const signToken = (id) => {
    return jwt.sign({id},process.env.JWT_SECRET,{
        expiresIn: process.env.JWT_EXPIRES_IN
    });

};

export const signup  = async (req,res) => {
    console.log(req.body)
    const newUser = await userService.createUser(req.body);
    console.log(newUser);
    const token = signToken(newUser.id);
    res.status(202).json({
        status: 'success',
        token: token,
        data: {user: newUser}
    })
}

export const login = async (req,res,next) => {
    const {email,password} = req.body;
    if (!email || !password){
        return next(new AppError("Please Provide email and password both",400))
    }
    const user = await userService.findUserbyEmail(email)
    
    if(!user || !(await userService.comparePassword(password,user.password))){
        return next(new AppError("Incorrect email or password", 401));
    }

    const token = signToken(user.id);
    res.status(200).json({
        status: 'success',
        token
    })
}


import userService from "../services/userService.js";
import AppError from "../utils/AppError.js";
import jwt from 'jsonwebtoken';
import sendEmail from "../utils/email.js";


const signToken = (id) => {
    return jwt.sign({id},process.env.JWT_SECRET,{
        expiresIn: process.env.JWT_EXPIRES_IN
    });

};

export const signup  = async (req,res) => {
    const newUser = await userService.createUser(req.body);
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


export const forgotPassword = async (req, res, next) => {
    const user = await userService.findUserbyEmail(req.body.email);
    if (!user) {
        return next(new AppError("There is no user with this email address", 404));
    }

    const resetToken = await userService.createPasswordResetToken(user);
    const resetURL = `http://localhost:3000/reset-password/${resetToken}`;
    const message = `Forgot your password? Submit a PATCH request with your new password to ${resetURL}.\nIf you didn't forget the password, please ignore this email.`;

    try {
        await sendEmail({
            email: user.email,
            subject: "Your password reset token (valid for 10 min)",
            message
        });

        res.status(200).json({
            status: 'success',
            message: "Token sent to email!"
        });

    } catch (err) {
        await userService.clearResetPassword(user.id); 
        return next(new AppError("There was an error sending the email. Try again later!", 500));
    }
};


export const resetPassword = async (req,res,next) => {
    const user = await userService.findUserByResetToken(req.params.token);
    if (!user){
        return next(new AppError("Token is invalid or has expired",400))
    }
    await userService.resetUserPassword(user.id,req.body.password);
    const token = signToken(user.id);
    res.status(200).json({
        status:'success',
        token
    })

}


export const personDetails = async(req,res,next) => {
    res.status(200).json({
        status: 'success',
        data: {
            user: req.user
        }
    })
}

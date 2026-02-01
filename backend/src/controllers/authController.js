import userService from "../services/userService.js";

const registerUser = async (req,res,next)  => {
    const {fullName, email, password} = req.body;
    const existingUser = await userService.findUserbyEmail(email);
    if (existingUser){
        res.status(400).json({
            status:"fail",
            message:"User with this email already exists"})
    }
    const user = await userService.createUser({fullName, email, password});
    res.status(201).json({
        status: "success",
        data:{user}
    })

};

export {registerUser};
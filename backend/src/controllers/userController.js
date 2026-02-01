import userService from "../services/userService.js";


export const getAllUsers = async (req,res,next) => {
    const users = await userService.getAllUsers();
    res.status(200).json({
        status:"success",
        results: users.length,
        data:{users}
    });
};
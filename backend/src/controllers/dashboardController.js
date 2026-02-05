import dashboardService from "../services/dashboardService.js";
import AppError from "../utils/AppError.js";

export const getDashboardStats = async (req,res, next) => {
    try{
        const stats = await dashboardService.getStats();
        res.status(200).json({
            status: 'success',
            data: {stats}
        })

    }catch(err){
        next(new AppError(err.message,400))
    }
}

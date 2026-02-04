import inventoryService from "../services/inventoryService.js";
import AppError from "../utils/AppError.js";

export const getAllInventory = async (req,res,next) => {
    try{

        const items = await inventoryService.getAllInventory()
        res.status(200).json({
            status:'success',
            results: items.length,
            data: {items}
        })

    }catch(err){
        next(new AppError(err.message,400))
    }
} 


export const addItem = async (req,res,next) => {
    try{
        const newItem = await inventoryService.createItem(req.body);
        res.status(200).json({
            status: 'success',
            data: {item: newItem}
        })
    }catch(err){
        next(new AppError(err.message,400))
    }
}
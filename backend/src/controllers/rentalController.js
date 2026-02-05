import rentalService from "../services/rentalService.js";
import AppError from "../utils/AppError.js";
import pdfService from "../services/pdfService.js";


export const createQuotation = async (req,res,next) => {
    try{
        const {items, ...rentalData} = req.body;
        if (!items || items.length == 0){
            return next(new AppError("A rental must have atleast one item",400))
        }
        const formattedRentalData = {
            ...rentalData,
            startDate:new Date(rentalData.startDate),
            endDate: new Date(rentalData.endDate)
        };
        const newRental = await rentalService.createQuotation(formattedRentalData, items);
        res.status(201).json({
            status: 'success',
            data: {rental: newRental}
        })
    }catch(err){
        next(new AppError(err.message,400))
    }

}


export const confirmRental = async(req,res,next) => {
    try{
        const {id} = req.params;
        const confirmedOrder = await rentalService.confirmRental(id)
        res.status(200).json({
            status: 'success',
            message: "Order confirmed and stock reserved",
            data: {order: confirmedOrder}
        })
        
    }catch(err){
        next(new AppError(err.message,400))
    }
}


export const getAllRentals = async (req,res, next) => {
    try {
        const rentals = await rentalService.getAllRentals();
        res.status(200).json({
            status: 'success',
            results: rentals.length,
            data: {rentals}
        })
    }catch(err){
        next(new AppError(err.message,400))
    }

}


export const completedRental = async(req,res,next) => {
    try{
        const {id} = req.params;
        const rental = await rentalService.completeRental(id);
        res.status(200).json({
            status: 'success',
            message: "Rental complete and stock returned to inventory",
            data: {rental}
        })
    }catch(err){
        next(new AppError(err.message,400))
    }
}


export const downloadInvoice = async (req,res,next) => {
    try{
        const {id} = req.params;
        res.setHeader("Content-Type",'application/pdf');
        res.setHeader('Content-Disposition',`attachement; filenname=invoice-${id}.pdf`);
        await pdfService.generateInvoice(parseInt(id),res);
        

    }catch(err){
        next(new AppError(err.message, 400))
    }
}
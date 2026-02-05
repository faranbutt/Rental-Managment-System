import express from 'express';
import { getAllRentals,createQuotation, confirmRental, completedRental, downloadInvoice } from '../controllers/rentalController.js'; 
import { protect } from '../middleware/authMiddleware.js';


const rentalRouter = express.Router();
rentalRouter.use(protect);

rentalRouter.route('/')
            .get(getAllRentals)
            .post(createQuotation);


rentalRouter.patch('/:id/confirm',confirmRental);
rentalRouter.patch('/:id/complete',completedRental);
rentalRouter.get('/:id/invoice/download',downloadInvoice);
export {rentalRouter};


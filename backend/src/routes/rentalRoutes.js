import express from 'express';
import { getAllRentals,createQuotation, confirmRental } from '../controllers/rentalController.js'; 
import { protect } from '../middleware/authMiddleware.js';


const rentalRouter = express.Router();
rentalRouter.use(protect);

rentalRouter.route('/')
            .get(getAllRentals)
            .post(createQuotation);


rentalRouter.patch('/:id/confirm',confirmRental);

export {rentalRouter};


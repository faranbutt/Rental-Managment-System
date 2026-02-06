import express from 'express';
import {signup, login, forgotPassword, resetPassword} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import { personDetails } from '../controllers/authController.js';
const authRouter = express.Router();

authRouter.post('/signup',signup);
authRouter.post('/login',login);
authRouter.post('/forgotpassword',forgotPassword);
authRouter.patch('/resetpassword/:token',resetPassword);
authRouter.get('/me',protect,personDetails);


export {authRouter};

import express from 'express';
import {signup, login, forgotPassword, resetPassword} from '../controllers/authController.js';

const authRouter = express.Router();

authRouter.post('/signup',signup);
authRouter.post('/login',login);
authRouter.post('/forgotpassword',forgotPassword);
authRouter.post('/resetpassword',resetPassword);



export {authRouter};

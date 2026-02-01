import express from 'express';
import { registerUser } from '../controllers/authController.js';
import { getAllUsers } from '../controllers/userController.js';
const authRouter = express.Router();

authRouter.post('/register',registerUser);
authRouter.get('/all-users',getAllUsers);

export {authRouter};

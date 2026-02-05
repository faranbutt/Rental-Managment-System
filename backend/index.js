import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import { userRouter } from "./src/routes/userRoutes.js";
import { authRouter } from "./src/routes/authRoutes.js";
import { inventoryRouter } from "./src/routes/inventoryRoutes.js";
import { rentalRouter } from "./src/routes/rentalRoutes.js";
import { dashboardRouter } from "./src/routes/dashboardRoutes.js";
import errorMiddleware from "./src/middleware/errorMiddleware.js";
import AppError from "./src/utils/AppError.js";


dotenv.config();
const PORT= Number(process.env.PORT) || 5000;

const app = express();
app.use(cors());
app.use(express.json());
if (process.env.NODE_ENV === 'development'){
    app.use(morgan('dev'));
}

app.get('/api/health',(req,res) => {
    res.status(200).json({
        status:"success",
        message:'Server is healthy and running',
        timestamp: new Date().toISOString(),

    })

})

//Routes
app.use('/api/users',userRouter);
app.use('/api/auth',authRouter);
app.use('/api/inventory',inventoryRouter);
app.use('/api/rentals',rentalRouter);
app.use('/api/dashboard',dashboardRouter);
app.get('/',(req,res) => {
    res.send('Welcome to the Nextron LMS Backend Server');  
});


//404 handler
app.all('/*splat',(req,res,next) => {
    next(new AppError(`Can't find ${req.originalUrl} on this server!`,404));
});

//Global Error Handling Middleware
app.use(errorMiddleware);

app.listen(PORT,() => {
    console.log(`
        Server is firing up...
        Server is running on port ${PORT}
        Environment: ${process.env.NODE_ENV || 'development'}
    `);
});
import express from 'express';
import { getAllInventory, addItem } from '../controllers/inventoryController.js';
import { protect } from '../middleware/authMiddleware.js';
const inventoryRouter = express.Router();
inventoryRouter.use(protect);

inventoryRouter.route('/')
                .get(getAllInventory)
                .post(addItem)

export { inventoryRouter };

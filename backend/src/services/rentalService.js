import {db} from '../db/index.js';
import { rentals, rentalItems } from '../models/rentalSchema.js';
import { eq } from 'drizzle-orm';
import inventoryService from './inventoryService.js';

class RentalService {

    async createQuotation(rentalData, items){
        return await db.transaction(async (tx) => {
            const [newRental] = await tx.insert(rentals).values(rentalData).returning();
            const itemsWithRentalId = items.map(item => ({
                rentalId: newRental.id,
                inventoryId: item.id,
                quantity: item.quantity
            }))
            await tx.insert(rentalItems).values(itemsWithRentalId);
            return newRental;
        })
    }
    async confirmRental(rentalId){
        return await db.transaction(async (tx) => {
            const items = await tx.select().from(rentalItems).where(eq(rentalItems.rentalId, rentalId));
            for (const item of items){
                await inventoryService.checkAndReserveStock(tx,item.inventoryId,item.quantity);
            }
            const [updated] = await tx.update(rentals).set({status:'active'}).where(eq(rentals.id,rentalId)).returning();
            return updated;
        })
    }

    async getAllRentals(){
        return await db.select().from(rentals);
    }

} 


export default new RentalService();
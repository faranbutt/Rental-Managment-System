import { inventory } from "../models/inventorySchema.js";
import {db} from '../db/index.js';
import { eq, sql } from "drizzle-orm";
import { rentalItems } from "../models/rentalSchema.js";


class InventoryService {
    async createItem(itemData) {
        const [newItem] = await db.insert(inventory).values(itemData).returning();
        return newItem;
    }

    async getAllInventory(){
        return await db.select().from(inventory);
    }

    async updateItem(id, updateData){
        const [updatedItem] = await db.update(inventory).set({...updateData, updatedAt:new Date()})
                                    .where(eq(inventory.id,id))
                                    .returning();

        return updatedItem
    }


    async deleteItem(id){
        return await db.delete(inventory).where(eq(inventory.id,id));
    }
    async checkAndReserveStock(tx,itemId,requestedQty){
        const [item] = await tx.select().from(inventory).where(eq(inventory.id,itemId)).for('update');
        if (!item || item.availableStock < requestedQty){
            throw new Error(`Insufficient stock for item: ${item?.name || itemId}`);
        }

        return await tx.update(inventory)
                        .set({availableStock:sql`${inventory.availableStock} - ${requestedQty}`})
                        .where(eq(inventory.id,itemId))
                        .returning();

    }

    async releaseStock(tx,itemId, quantity){
        return await tx.update(inventory)
                        .set({availableStock: sql`${inventory.availableStock} + ${quantity}`})
                        .where((eq(inventory.id,itemId)))
    }

    async completeRental(rentalId){
        return await db.transaction(async (tx) => {
            const items = await tx.select().from(rentalItems).where(eq(rentalItems.id,rentalId));
            for (const item in items){
                await this.releaseStock(tx,item.inventoryId,item.quantity);

            }

            const [updated] = await tx.update(rentals)
                                      .set({status:"completed"})
                                      .where(eq(rentals.id,rentalId))
                                      .returning();
            return updated;
        } )
    }
}


export default new InventoryService();
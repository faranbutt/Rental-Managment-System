import { db } from "../db/index.js";
import { rentals } from "../models/rentalSchema.js";
import { inventory } from "../models/inventorySchema.js";
import { invoices } from "../models/invoiceSchema.js";
import { sql,eq, sum, count} from "drizzle-orm";    

class DashboardService {
    async getStats(){
        const [revenue] = await db.select({value: sum(rentals.totalAmount)}).from(rentals).where(eq(rentals.status,'completed'));
        const [activeCount] = await db.select({value:count(rentals.id)}).from(rentals).where(eq(rentals.status, 'active'));
        const [outOfStock] = await db.select({value: count(inventory.id)}).from(inventory).where(eq(inventory.availableStock,0));
        const recentRentals = await db.select().from(rentals).orderBy(sql`${rentals.createdAt} DESC`).limit(5)
        return {
            totalRevenue: revenue?.value || "0.00",
            activeRentals: activeCount.value || 0,
            outOfStockItems: outOfStock?.value || 0,
            recentRentals
        }
    }
}


export default new DashboardService();

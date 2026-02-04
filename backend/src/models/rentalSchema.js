import { pgTable,serial, integer, text, timestamp, decimal, pgEnum } from "drizzle-orm/pg-core";
import {users} from '../models/userSchema.js';
import { inventory } from "./inventorySchema.js";


export const statusEnum = pgEnum('rental_status',['quotation','active','completed','cancelled']);

export const rentals = pgTable('rentals',{
    id:serial('id').primaryKey(),
    orderNumber: text('order_number').unique().notNull(),
    userId: integer('user_id').references(() => users.id),
    clientName: text('client_name').notNull(),
    clientEmail: text('client_email'),
    status: statusEnum('status').default('quotation'),
    startDate: timestamp('start_date').notNull(),
    endDate: timestamp('end_date').notNull(),
    totalAmount: decimal('total_amount', { precision: 10, scale: 2 }),
    createdAt: timestamp('created_at').defaultNow(),
})


export const rentalItems = pgTable('rental_items',{
    id: serial('id').primaryKey(),
    rentalId: integer('rental_id').references(() => rentals.id),
    inventoryId: integer('inventory_id').references(() => inventory.id),
    quantity: integer('quantity').notNull(),
})
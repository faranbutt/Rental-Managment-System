import {pgTable, serial, text, integer, decimal, timestamp} from 'drizzle-orm/pg-core';
export const inventory = pgTable('inventory',{
    id: serial('id').primaryKey(),
    name: text('name').notNull(),
    sku: text('sku').unique().notNull(),
    category: text('category'),
    totalStock: integer('total_stock').notNull().default(1),
    availableStock: integer('available_stock').notNull().default(1),
    pricePerDay: decimal('price_per_day',{precision:10,scale:2}).notNull(),
    imageURL: text('image_url'),
    status:text('status').default('available'),
    updatedAt:timestamp('updated_at').defaultNow()
})
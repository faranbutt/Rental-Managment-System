import { pgTable, serial, integer, text, timestamp, decimal } from "drizzle-orm/pg-core";
import { rentals } from "./rentalSchema.js";

export const invoices = pgTable('invoices', {
    id: serial('id').primaryKey(),
    rentalId: integer('rental_id').references(() => rentals.id).notNull(),
    invoiceNumber: text('invoice_number').unique().notNull(),
    amountPaid: decimal('amount_paid', { precision: 10, scale: 2 }).default('0.00'),
    status: text('status').default('unpaid'),
    dueDate: timestamp('due_date'),
    createdAt: timestamp('created_at').defaultNow(),
});
import { pgTable, serial, text, varchar, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
    id: serial('id').primaryKey(),
    name: text('name').notNull(), 
    email: text('email').notNull().unique(),
    password: text('password').notNull(),
    role: varchar('role', { length: 20 }).notNull().default('user'),
    passwordResetToken: text('password_reset_token'),
    passwordResetExpires: timestamp('password_reset_expires'),
    createdAt: timestamp('created_at').defaultNow(), 

});

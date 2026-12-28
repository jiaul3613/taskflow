import { integer, pgTable, timestamp, varchar } from "drizzle-orm/pg-core"

export const userTable = pgTable("users", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: varchar({ length: 150 }).notNull(),
	age: integer().notNull(),
	email: varchar({ length: 150 }).notNull().unique(),
	phone: varchar({ length: 20 }).unique(),
	//password: varchar({ length: 150 }),
	createAt: timestamp("create_at").defaultNow().notNull(),
	updateAt: timestamp("update_at"),
})

export type User = typeof userTable.$inferSelect
export type NewUser = typeof userTable.$inferInsert

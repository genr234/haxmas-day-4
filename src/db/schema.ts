import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core"

export const naughtyKids = sqliteTable("naughtyKids", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    name: text("name").notNull(),
    reason: text("reason").notNull(),
    dob: text("dob").notNull(),
    createdAt: integer("createdAt").notNull(),
});

export const niceKids = sqliteTable("niceKids", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    name: text("name").notNull(),
    gift: text("gift").notNull(),
    dob: text("dob").notNull(),
    createdAt: integer("createdAt").notNull(),
});
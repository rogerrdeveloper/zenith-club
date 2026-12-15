import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const inquiries = sqliteTable("inquiries", {
  id: text("id").primaryKey(),
  created: integer("created").notNull(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  age: text("age").notNull(),
  interest: text("interest").notNull(),
  campaign: text("campaign").notNull(),
  rateKey: text("rate_key").notNull()
});
export const revisions = sqliteTable("revisions", {
  id: integer("id").primaryKey({autoIncrement:true}),
  created: integer("created").notNull(),
  author: text("author").notNull(),
  contents: text("contents").notNull()
});

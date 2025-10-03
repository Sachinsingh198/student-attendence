import { int } from "drizzle-orm/mysql-core";
import { integer, varchar } from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";

export const GRADES = pgTable("grades", {
  id: integer("id").primaryKey(),
  grade: varchar("grade", { length: 10 }).notNull(),
});


export const STUDENTS = pgTable("students", {
  id:integer("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  grade: varchar("grade", { length: 10 }).notNull(),
  contact: varchar("contact", { length: 11 }).notNull(),
  address: varchar("address", { length: 255 }),

})
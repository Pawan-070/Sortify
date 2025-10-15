import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const wasteScan = pgTable("waste_scan", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  category: text("category").notNull(),
  itemName: text("item_name").notNull(),
  imageUrl: text("image_url").notNull(),
  confidence: real("confidence").notNull(),
  description: text("description").notNull(),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

export const insertWasteScanSchema = createInsertSchema(wasteScan).omit({
  id: true,
  timestamp: true,
});

export type InsertWasteScan = z.infer<typeof insertWasteScanSchema>;
export type WasteScan = typeof wasteScan.$inferSelect;

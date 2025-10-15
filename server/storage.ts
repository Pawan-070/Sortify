import { wasteScan, type WasteScan, type InsertWasteScan } from "@shared/schema";
import { db } from "./db";
import { desc } from "drizzle-orm";

export interface IStorage {
  createWasteScan(scan: InsertWasteScan): Promise<WasteScan>;
  getRecentScans(limit?: number): Promise<WasteScan[]>;
}

export class DatabaseStorage implements IStorage {
  async createWasteScan(insertScan: InsertWasteScan): Promise<WasteScan> {
    const [scan] = await db
      .insert(wasteScan)
      .values(insertScan)
      .returning();
    return scan;
  }

  async getRecentScans(limit: number = 10): Promise<WasteScan[]> {
    const scans = await db
      .select()
      .from(wasteScan)
      .orderBy(desc(wasteScan.timestamp))
      .limit(limit);
    return scans;
  }
}

export const storage = new DatabaseStorage();

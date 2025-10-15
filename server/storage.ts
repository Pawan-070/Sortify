import { type WasteScan, type InsertWasteScan } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createWasteScan(scan: InsertWasteScan): Promise<WasteScan>;
  getRecentScans(limit?: number): Promise<WasteScan[]>;
}

export class MemStorage implements IStorage {
  private scans: Map<string, WasteScan>;

  constructor() {
    this.scans = new Map();
  }

  async createWasteScan(insertScan: InsertWasteScan): Promise<WasteScan> {
    const id = randomUUID();
    const scan: WasteScan = {
      ...insertScan,
      id,
      timestamp: new Date(),
    };
    this.scans.set(id, scan);
    return scan;
  }

  async getRecentScans(limit: number = 10): Promise<WasteScan[]> {
    return Array.from(this.scans.values())
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, limit);
  }
}

export const storage = new MemStorage();

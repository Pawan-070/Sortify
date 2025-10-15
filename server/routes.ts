import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import OpenAI from "openai";
import { insertWasteScanSchema } from "@shared/schema";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/classify-waste", async (req, res) => {
    try {
      const { imageData } = req.body;

      if (!imageData) {
        return res.status(400).json({ error: "No image data provided" });
      }

      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `You are a waste classification expert. Analyze the image and classify the waste item into one of these categories:
- "dry": Non-biodegradable items that can't be recycled easily (plastic wrappers, covers, tetra packs, non-recyclable plastics, cloth, polythene)
- "wet": Biodegradable organic waste (vegetable peels, fruit peels, food scraps, leftover food, garden waste)
- "recyclable": Items that can be processed and reused (plastic bottles, glass bottles, metal cans, paper, cardboard, clean plastic containers)

Respond with a JSON object with these fields:
- category: must be exactly "dry", "wet", or "recyclable"
- itemName: specific name of the item (e.g., "Potato Peel", "Plastic Bottle")
- confidence: number between 0.0 and 1.0
- description: brief description of the item and why it belongs to this category`,
          },
          {
            role: "user",
            content: [
              {
                type: "image_url",
                image_url: {
                  url: imageData,
                },
              },
              {
                type: "text",
                text: "What type of waste is this? Classify it as dry, wet, or recyclable and respond with JSON only.",
              },
            ],
          },
        ],
        max_tokens: 300,
        response_format: { type: "json_object" },
      });

      const content = response.choices[0]?.message?.content;
      if (!content) {
        throw new Error("No response from AI");
      }

      let result;
      try {
        result = JSON.parse(content);
      } catch (parseError) {
        console.error("Failed to parse AI response:", content);
        throw new Error("AI returned invalid JSON response");
      }

      if (!result.category || !result.itemName || typeof result.confidence !== 'number') {
        throw new Error("AI response missing required fields");
      }

      if (!['dry', 'wet', 'recyclable'].includes(result.category)) {
        throw new Error(`Invalid category: ${result.category}`);
      }
      
      const scanData = insertWasteScanSchema.parse({
        category: result.category,
        itemName: result.itemName,
        imageUrl: imageData.substring(0, 100) + "...", // Store truncated version
        confidence: result.confidence,
        description: result.description,
      });

      const scan = await storage.createWasteScan(scanData);

      res.json(scan);
    } catch (error) {
      console.error("Classification error:", error);
      res.status(500).json({ 
        error: "Failed to classify waste item",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  app.get("/api/scans", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const scans = await storage.getRecentScans(limit);
      res.json(scans);
    } catch (error) {
      console.error("Error fetching scans:", error);
      res.status(500).json({ error: "Failed to fetch scan history" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

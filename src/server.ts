import "dotenv/config";
import express, { Request, Response } from "express";
import fs from "fs/promises";
import path from "path";

const app = express();
const port = Number(process.env.PORT) || 8000;
const jsonPath = path.resolve(process.cwd(), "data", "pokedex.json");

app.get("/api/items", async (_req: Request, res: Response) => {
  try {
    const raw = await fs.readFile(jsonPath, "utf-8");
    const data = JSON.parse(raw);
    res.json(data);
  } catch (err) {
    console.error("Error reading JSON file: ", err);
    res.status(500).json({ error: "Could not fetch data." });
  }
});

app.listen(port, () => {
  console.log(`Listening on http://localhost:${port}`);
});

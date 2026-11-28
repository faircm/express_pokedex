import "dotenv/config";
import express, { Request, Response } from "express";
import fs from "fs/promises";
import path from "path";

const app = express();
const port = Number(process.env.PORT) || 8000;
const jsonPath = path.resolve(process.cwd(), "data", "pokedex.json");

app.get("/pokemon/:id", async (req, res) => {
  try {
    const raw = await fs.readFile(jsonPath, "utf-8");
    const data = JSON.parse(raw);
    const pokemon = data.find(
      (pkmn: { id: number }) => pkmn.id === Number.parseInt(req.params.id),
    );

    if (pokemon) {
      res.json(pokemon);
    } else {
      throw new Error(`Could not find Pokemon with number ${req.params.id}`);
    }
  } catch (err) {
    console.error(err);
    res.status(400).json(err);
  }
});

app.get("/pokemon", async (req, res) => {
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

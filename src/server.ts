import "dotenv/config";
import express, { Request, Response } from "express";
import fs from "node:fs/promises";
import path from "node:path";

const app = express();
const port = Number(process.env.PORT) || 8000;
const jsonPath = path.resolve(process.cwd(), "data", "pokedex.json");

app.use(express.json());
interface Pokemon {
  id: number;
  name: {
    english: string;
    japanese: string;
    chinese: string;
    french: string;
  };
  type: string[];
  base: {
    HP: number;
    Attack: number;
    Defense: number;
    "Sp. Attack": number;
    "Sp. Defense": number;
    Speed: number;
  };
  species: string;
  description: string;
  evolution: {
    next: [string[]];
  };
  profile: {
    height: string;
    weight: string;
    egg: string[];
    ability: [string[]];
    gender: string;
  };
  image: {
    sprite: string;
    thumbnail: string;
    hires: string;
  };
}

app.post("/pokemon/nameReport", async (req: Request, res: Response) => {
  try {
    const raw = await fs.readFile(jsonPath, "utf-8");
    const data = JSON.parse(raw) as Pokemon[];
    const beginning = req.body.start.toLowerCase();
    const pokemon = data.filter((pkmn) =>
      pkmn.name.english.toLowerCase().startsWith(beginning),
    );

    if (pokemon)
      res.status(200).json({
        count: pokemon.length,
        list: pokemon.map((pokemon) => pokemon.name.english),
      });
    else {
      throw new Error(
        `Could not find Pokemon starting with the letter ${beginning}.`,
      );
    }
  } catch (err) {
    console.error(err);
    res.status(400).json(err);
  }
});

app.get("/pokemon/:id", async (req: Request<{ id: string }>, res: Response) => {
  try {
    const raw = await fs.readFile(jsonPath, "utf-8");
    const data = JSON.parse(raw);
    const pokemon = data.find(
      (pkmn: { id: number }) => pkmn.id === Number.parseInt(req.params.id, 10),
    );

    if (pokemon) {
      res.status(200).json(pokemon);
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

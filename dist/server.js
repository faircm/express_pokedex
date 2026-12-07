"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const app = (0, express_1.default)();
const port = Number(process.env.PORT) || 8000;
const jsonPath = node_path_1.default.resolve(process.cwd(), "data", "pokedex.json");
app.use(express_1.default.json());
app.post("/pokemon/nameReport", async (req, res) => {
    try {
        const raw = await promises_1.default.readFile(jsonPath, "utf-8");
        const data = JSON.parse(raw);
        const beginning = req.body.start.toLowerCase();
        const pokemon = data.filter((pkmn) => pkmn.name.english.toLowerCase().startsWith(beginning));
        if (pokemon)
            res.status(200).json({
                count: pokemon.length,
                list: pokemon.map((pokemon) => pokemon.name.english),
            });
        else {
            throw new Error(`Could not find Pokemon starting with the letter ${beginning}.`);
        }
    }
    catch (err) {
        console.error(err);
        res.status(400).json(err);
    }
});
app.get("/pokemon/:id", async (req, res) => {
    try {
        const raw = await promises_1.default.readFile(jsonPath, "utf-8");
        const data = JSON.parse(raw);
        const pokemon = data.find((pkmn) => pkmn.id === Number.parseInt(req.params.id, 10));
        if (pokemon) {
            res.status(200).json(pokemon);
        }
        else {
            throw new Error(`Could not find Pokemon with number ${req.params.id}`);
        }
    }
    catch (err) {
        console.error(err);
        res.status(400).json(err);
    }
});
app.get("/pokemon", async (req, res) => {
    try {
        const raw = await promises_1.default.readFile(jsonPath, "utf-8");
        const data = JSON.parse(raw);
        res.json(data);
    }
    catch (err) {
        console.error("Error reading JSON file: ", err);
        res.status(500).json({ error: "Could not fetch data." });
    }
});
app.listen(port, () => {
    console.log(`Listening on http://localhost:${port}`);
});
//# sourceMappingURL=server.js.map
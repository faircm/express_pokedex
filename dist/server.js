"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const promises_1 = __importDefault(require("fs/promises"));
const path_1 = __importDefault(require("path"));
const app = (0, express_1.default)();
const port = Number(process.env.PORT) || 8000;
const jsonPath = path_1.default.resolve(process.cwd(), "data", "pokedex.json");
app.get("/api/items", async (_req, res) => {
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
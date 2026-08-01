import { promises as fs } from "fs";
import style from "./style.js";
await fs.writeFile("style.json", JSON.stringify(style, null, 2));

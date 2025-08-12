import fs from "fs/promises";
import zlib from "zlib";

const buffer = await fs.readFile("zlib.mjs.txt");
console.info(buffer, toString());
const resultUn = zlib.unzipSync(buffer);
const resultGun = zlib.gunzipSync(buffer);
console.info(resultUn.toString());
console.info(resultGun.toString());

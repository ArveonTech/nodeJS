// zlib adalah sebuah library kompresi data yang umum digunakan di berbagai bahasa pemrograman, termasuk Node.js, C, dan lainnya. Tujuan utamanya adalah untuk mengompres (memadatkan) dan mendekompres (menguraikan) data agar lebih efisien dalam penyimpanan atau pengiriman, misalnya dalam file, jaringan, atau stream.

import zlib from "zlib";
import fs from "fs/promises";

const source = await fs.readFile("zlib-compress.mjs");
const result = zlib.gzipSync(source);

console.info(source.toString());
console.info("\n");
console.info(result.toString());
console.info("\n");
await fs.writeFile("zlib.mjs.txt", result);
console.info(await fs.readFile("zlib.mjs.txt"));

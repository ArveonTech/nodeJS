// Encoding = proses mengubah data dari format A ke format B, biasanya dari teks ke bentuk biner (byte).

import { Buffer } from "buffer";

const buffer = Buffer.from("Aku adalah aku", "ascii");
console.info("1 : " + buffer.toString("base64"));
console.info("2 : " + buffer.toString("base64url"));
console.info("3 : " + buffer.toString("binary"));
console.info("4 : " + buffer.toString("hex"));
console.info("5 : " + buffer.toString("latin1"));
console.info("6 : " + buffer.toString("ucs-2"));
console.info("7 : " + buffer.toString("utf-16le"));
console.info("8 : " + buffer.toString("utf-8"));
console.info("9 : " + buffer.toString("utf16le"));
console.info("10 : " + buffer.toString("utf8"));
console.info("11 : " + buffer.toString("ascii"));

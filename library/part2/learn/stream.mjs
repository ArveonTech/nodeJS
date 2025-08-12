// Stream di Node.js itu cara mengelola data yang besar secara bertahap, bukan semuanya langsung diambil sekaligus.

import fs from "fs";
const writter = fs.createWriteStream("target.log");
writter.write("Aku\n");
writter.write("Adalah\n");
writter.write("Aku\n");
writter.close();

const reader = fs.createReadStream("target.log");
reader.on("data", function (data) {
  console.info(data.toString());
});

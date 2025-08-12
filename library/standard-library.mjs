// const os = require("os");
// pada saat sebelum module js ada node memakai require(tidak masalah pakai .js)

import os from "os";

console.info(os.platform());
console.table(os.cpus());
console.log(process.arch);
console.log(os.homedir());
console.log(os.loadavg());
console.log(os.getPriority())

// jika ingin pakai module node maka pakai extension .mjs

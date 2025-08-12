// util di Node.js adalah modul bawaan (built-in module) yang menyediakan fungsi-fungsi "utility" — alias alat bantu — yang berguna untuk berbagai keperluan pemrograman tingkat rendah, terutama saat bekerja dengan objek, debugging, dan mewariskan class.

import util from "util";

const firstName = "Aku";
const lastName = "adalah";
console.info(`Hello ${firstName} ${lastName}`);
console.info(util.format("Hello %s", firstName, lastName));

const person = {
  firstName: "Aku",
  lastName: "saya",
};

console.info(`Person : ${JSON.stringify(person)}`);
console.info(util.format("Person : %j", person));

// Timer adalah fitur bawaan Node.js yang memungkinkan kamu:
// Menunda eksekusi fungsi
// Menjadwalkan fungsi berjalan berulang
// Menjalankan fungsi secepat mungkin setelah pekerjaan selesai

// import process from "process";
// setTimeout(() => console.log("2. timeout"), 1000); // posisi kedua
// process.nextTick(() => console.log("1. nextTick")); // paling prioritas muncul
// setImmediate(() => console.log("3. immediate")); // posisi ketiga/setelah i/o selasi (dia akan muncul duluan dibanding setTIme/inter karena ya fungsi mereka kan mendelay )

import timers from "timers/promises";

console.info(new Date());
const name = await timers.setTimeout(1000, "Aku");
console.info(new Date());
console.info(name);

for await (const startTime of timers.setInterval(2000, "ignore")) {
  console.info(`Start Timer at ${new Date()}`);
}

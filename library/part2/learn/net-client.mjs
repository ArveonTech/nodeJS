// 🔌 1. net adalah built-in module di Node.js
// Module ini dipakai untuk membuat koneksi TCP (Transmission Control Protocol).
// Dia bisa digunakan untuk:
// membuat TCP server,
// membuat TCP client.
// Koneksi TCP itu seperti jalur komunikasi dua arah antara dua komputer (client ↔ server), yang stabil dan berurutan.
 
import net from "net";
import process from "process";

const client = net.createConnection({ port: 3000, host: "localhost" });

client.on("error", (err) => {
  console.error("Terjadi error pada client:", err.message);
});

client.addListener("data", (data) => {
  console.info(`Receive data from server ${data.toString()}`);
});

setInterval(() => {
  client.write(`${process.argv[2]}\r\n`);
}, 2000);

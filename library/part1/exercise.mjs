import fs from "fs/promises";
import path from "path";
import dns from "dns/promises";
import os from "os";
// 🧾 Kasus
// Kamu diminta membuat alat bantu untuk membaca file .txt yang berisi daftar URL, lalu:
const isi = "https://openai.com\nhttps://github.com\nhttps://nodejs.org";
try {
  await fs.writeFile("file.txt", isi);
} catch (error) {
  console.info(error);
}
// Menampilkan informasi file tersebut
// basename
try {
  console.info("📁 Nama File : " + path.basename("file.txt"));
} catch (error) {
  console.error(error);
}
// extension
try {
  console.info("📄 Extension file : " + path.extname("file.txt"));
} catch (error) {
  console.info(error);
}
// lokasi file
try {
  console.info("📍 Lokasi File : " + path.dirname("library/part1/file.txt"));
} catch (error) {
  console.error(error);
}
// ukuran file
try {
  const pathDir = path.resolve("file.txt");
  const size = await fs.stat(pathDir);
  console.info("📐 Ukuran File : " + size.size);
} catch (error) {
  console.error(error);
}

console.info("\n");
// Menampilkan isi file
let file;
try {
  console.info("📑 isi file");
  file = await fs.readFile("./file.txt", { encoding: "utf-8" });
  console.info(file);
} catch (error) {
  console.info(error);
}

console.info("\n");
// Menampilkan semua domain di dalam file
console.info("🌐 Domain ditemukan");
const listDomain = file.split("\n");
for (const url of listDomain) {
  try {
    console.info(url);
  } catch (error) {
    console.error(domain, "error:", error.message);
  }
}

console.info("\n");
// Menampilkan IP dari setiap domain
for (const url of listDomain) {
  try {
    const domain = new URL(url).hostname;
    const ipList = await dns.resolve4(domain);
    console.log(`${domain} ➜ ${ipList.join(", ")}`);
  } catch (error) {
    console.error(domain, "error:", error.message);
  }
}

console.info("\n");
// Menampilkan informasi sistem saat ini
// platform
try {
  console.info("Platform info : " + os.platform());
} catch (error) {
  console.error(error);
}
// CPU cores
try {
  console.info("CPU cores info : " + os.cpus().length);
} catch (error) {
  console.info(error);
}
// Total memory
try {
  console.info("Total Memory : " + (os.totalmem() / 1024 / 1024 / 1024).toFixed(2) + " GB");
} catch (error) {
  console.info(error);
}
// hostname
try {
  console.info("Hostname : " + os.hostname());
} catch (error) {
  console.info(error);
}

// output
// 📁 Nama file     : daftar.txt
// 📄 Ekstensi file : .txt
// 📍 Lokasi file   : /Users/ar/project/files/daftar.txt
// 📐 Ukuran file   : 125 bytes

// 📑 Isi file:
// https://openai.com
// https://github.com
// https://nodejs.org

// 🌐 Domain ditemukan:
// - openai.com ➜ 104.18.30.97
// - github.com ➜ 140.82.114.4
// - nodejs.org ➜ 104.20.23.46

// 🖥 Info Sistem:
// - Platform     : linux
// - CPU Cores    : 8
// - Total Memory : 8 GB
// - Hostname     : ar-pc

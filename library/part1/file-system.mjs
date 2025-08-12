// fs (file system) =  dipakai untuk mengakses, membaca, menulis, menghapus, dan memodifikasi file atau folder di hard drive kamu secara langsung.

import fs from "fs";

// ✅ 1. Cek apakah file/folder ada
console.log("File exists:", fs.existsSync("data.txt"));
// 👉 true/false → cek file "data.txt" ada atau nggak

// ✅ 2. Baca file (synchronous)
const data = fs.readFileSync("data.txt", "utf8");
console.log("Isi file:", data);
// 👉 baca isi file secara langsung

// ✅ 3. Tulis file (overwrite atau bikin baru)
fs.writeFileSync("baru.txt", "Halo Ar!\n");
// 👉 bikin file "baru.txt" atau ganti isinya

// ✅ 4. Tambah isi ke file (append)
fs.appendFileSync("baru.txt", "Tambah baris baru\n");
// 👉 isi lama tetap, ditambah baris baru

// ✅ 5. Hapus file
// fs.unlinkSync("baru.txt");
// 👉 hapus file (awas: permanen!)

// ✅ 6. Buat folder
// fs.mkdirSync("folderBaru");
// 👉 bikin folder baru

// ✅ 7. Baca isi folder
const list = fs.readdirSync(".");
console.log("Isi folder saat ini:", list);
// 👉 tampilkan semua file/folder di direktori sekarang

// ✅ 8. Hapus folder (harus kosong)
if (fs.existsSync("folderKosong")) {
  fs.rmdirSync("folderKosong");
  console.log("Folder dihapus!");
}

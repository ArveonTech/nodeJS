// path =  buat memanipulasi path file dan direktori secara cross-platform — artinya bisa jalan dengan benar di Windows, Linux, atau macOS tanpa harus mikirin perbedaan tanda slash (\ vs /) ingat " Menganalisis / memanipulasi string path yang kita kasih."

import path from "path";

console.log("📁 PATH MODULE CHECK");

// Ambil direktori dari path
console.log("dirname:      ", path.dirname("/user/docs/file.txt"));
// 👉 Hasil: '/user/docs' → Ambil direktori dari path lengkap

// Ambil nama file dari path
console.log("basename:     ", path.basename("/user/docs/file.txt"));
// 👉 Hasil: 'file.txt' → Ambil nama file terakhir

// Ambil ekstensi dari file
console.log("extname:      ", path.extname("/user/docs/file.txt"));
// 👉 Hasil: '.txt' → Ekstensi file

// Gabungkan beberapa bagian path
console.log("join:         ", path.join("/user", "docs", "file.txt"));
// 👉 Hasil: '/user/docs/file.txt' (cross-platform safe)

// Gabungkan tapi bisa "balik" pakai '..'
console.log("normalize:    ", path.normalize("/user/docs/../images/photo.png"));
// 👉 Hasil: '/user/images/photo.png' → Dirapikan

// Path absolut atau relatif?
console.log("isAbsolute:   ", path.isAbsolute("/user/docs"));
// 👉 true → karena dia bukan relatif

// Gabungkan dari root ke akhir
console.log("resolve:      ", path.resolve("folder", "file.txt"));
// 👉 Hasil: path absolut dari cwd → seperti '/home/user/project/folder/file.txt'

// Dapatkan relative path
console.log("relative:     ", path.relative("/a/b", "/a/b/c/d.txt"));
// 👉 Hasil: 'c/d.txt' → dari /a/b ke /a/b/c/d.txt

// Parse path jadi object
console.log("parse:        ", path.parse("/user/docs/file.txt"));
// 👉 { root, dir, base, ext, name }

// Balik lagi dari object ke string path
console.log(
  "format:       ",
  path.format({
    dir: "/user/docs",
    name: "file",
    ext: ".txt",
  })
);
// 👉 '/user/docs/file.txt' → dari object ke path string

// ✅ debugger itu paling cocok: Dipakai di dalam fungsi buat berhentiin eksekusi di titik tertentu ➜ supaya kamu bisa ngeliat isi variabel, urutan panggilan, dan kenapa dia error

function hitungTotal(a, b) {
  const total = a + b;
  debugger; // ⛔ Berhenti di sini
  return total;
}

const hasil = hitungTotal(4, 3);
console.log(hasil);

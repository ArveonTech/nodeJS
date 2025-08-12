// os = standard library yang bisa digunakan untuk mendapatkan informasi tentang sistem operasi yg digunakan 

import os from "os";

console.log("🧠 SYSTEM INFO");
console.log("Type:           ", os.type()); // Jenis OS: 'Linux', 'Windows_NT'
console.log("Platform:       ", os.platform()); // Platform: 'win32', 'linux', dst
console.log("Release:        ", os.release()); // Versi kernel OS
console.log("Version:        ", os.version()); // Versi lengkap OS
console.log("Arch:           ", os.arch()); // Arsitektur CPU: 'x64', 'arm64', dll
console.log("Machine:        ", os.machine()); // Jenis mesin: 'x86_64', dll
console.log("Hostname:       ", os.hostname()); // Nama host komputer
console.log("Uptime (sec):   ", os.uptime()); // Lama sistem aktif dalam detik
console.log("Home dir:       ", os.homedir()); // Direktori home user
console.log("Temp dir:       ", os.tmpdir()); // Direktori sementara sistem
console.log("EOL Symbol:     ", JSON.stringify(os.EOL)); // Simbol End-Of-Line sesuai OS ('\n' atau '\r\n')

console.log("\n💾 MEMORY INFO");
console.log("Free memory:    ", os.freemem(), "bytes"); // Memori bebas (dalam byte)
console.log("Total memory:   ", os.totalmem(), "bytes"); // Total RAM (dalam byte)

console.log("\n⚙️ CPU INFO");
console.log("Available CPU:  ", os.availableParallelism()); // Jumlah CPU thread yang tersedia
console.table("CPU Details:    ", os.cpus()); // Detail masing-masing core CPU

console.log("\n🌐 NETWORK INTERFACES");
console.table(os.networkInterfaces()); // Daftar network interface + IP address

console.log("\n📊 LOAD AVERAGE (Unix only)");
console.log(os.loadavg()); // Load average 1m, 5m, 15m (khusus Unix/Mac)

console.log("\n🔐 USER INFO");
console.log(os.userInfo()); // Info user login sekarang (username, uid, shell, dll)

console.log("\n🔧 PRIORITY INFO");
try {
  console.log("Current Priority:", os.getPriority()); // Prioritas proses saat ini
  // os.setPriority(0, 5);                            // Set prioritas PID 0 (harus ada izin)
} catch (err) {
  console.log("Priority Error:  ", err.message); // Jika gagal karena izin
}

console.log("\n📦 CONSTANTS (ringkas)");
console.log("Signals:        ", Object.keys(os.constants.signals).slice(0, 5), "..."); // Konstanta sinyal (SIGINT, SIGTERM, dst)
console.log("Errno:          ", Object.keys(os.constants.errno).slice(0, 5), "..."); // Kode-kode error
console.log("Priority Const: ", os.constants.priority); // Konstanta nilai prioritas proses

console.log("\n✅ Selesai cek semua!");

// readline adalah module bawaan Node.js yang mempermudah kita untuk baca input baris demi baris dari user di terminal.

import process from "process";
import readline from "readline/promises";

const input = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const nama = await input.question("Siapa nama anda? :");
console.log(`Hello ${nama}`);
input.close();

// | Properti                  | Tipe       | Kegunaan                                                                 |
// | ------------------------- | ---------- | ------------------------------------------------------------------------ |
// | `input`                   | `Readable` | **(WAJIB)** Sumber input (biasanya `process.stdin`)                      |
// | `output`                  | `Writable` | Tempat untuk mencetak output (biasanya `process.stdout`)                 |
// | `prompt`                  | `string`   | Teks prompt default saat pakai `rl.prompt()`                             |
// | `terminal`                | `boolean`  | Untuk aktifkan fitur terminal seperti backspace/tab dsb (`true` default) |
// | `completer`               | `function` | Untuk buat autocomplete saat user ngetik                                 |
// | `historySize`             | `number`   | Jumlah maksimal input yang disimpan dalam riwayat                        |
// | `removeHistoryDuplicates` | `boolean`  | Hindari input yang sama disimpan berulang                                |
// | `crlfDelay`               | `number`   | Delay pengenalan `\n`, `\r`, `\r\n` jadi akhir baris (default: `100`)    |


// | Fungsi           | Kegunaan                       |
// | ---------------- | ------------------------------ |
// | `rl.question()`  | Tanya 1 kali                   |
// | `rl.setPrompt()` | Ubah teks prompt               |
// | `rl.prompt()`    | Tampilkan prompt ke user       |
// | `rl.on("line")`  | Jalankan saat user tekan Enter |
// | `rl.pause()`     | Hentikan sementara input       |
// | `rl.resume()`    | Lanjutkan input setelah pause  |
// | `rl.close()`     | Tutup readline                 |
// | `rl.on("close")` | Jalankan saat readline ditutup |


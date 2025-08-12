// report = dia kayak menapilkan eror yg tidak ditangani oleh catch dia juga sebagai gerbang terakhir kalau misal error itu lewat dari catch

import process from "process";

process.report.reportOnFatalError = true;
process.report.reportOnUncaughtException = true;
process.report.reportOnSignal = true;
process.report.filename = "report.json";

function sampleError() {
  throw Error("Upps");
}

sampleError();

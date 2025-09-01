import cluster from "cluster";
import os from "os";
import http from "http";
import process from "process";

if (cluster.isPrimary) {
  // jalankan worker
  console.info(`primary : ${process.pid}`);
  for (let i = 0; i < os.cpus().length; i++) {
    cluster.fork();
  }
  cluster.addListener("exit", (worker) => {
    console.info(`Worker-${worker.id} is exit`);
    cluster.fork();
  });
}
if (cluster.isWorker) {
  console.log(`Worker : ${process.pid}`);

  const server = http.createServer((req, res) => {
    res.write(`Response from process ${process.pid}`);
    res.end();
    process.exit();
  });

  server.listen(3000);
}

import { threadId, parentPort } from "worker_threads";

parentPort.on("message", (mess) => {
  for (let i = 0; i < mess; i++) {
    console.log(`Threads-${threadId} send message ${i}`);
    parentPort.postMessage(i);
  }

  parentPort.close();
});

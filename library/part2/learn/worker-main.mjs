import { threadId, Worker } from "worker_threads";

const worker1 = new Worker("./worker.mjs");
const worker2 = new Worker("./worker.mjs");

worker1.addListener("message", (mess) => {
  console.info(`Threads-${threadId} receive from worker 1 : ${mess}`);
});

worker1.addListener("message", (mess) => {
  console.info(`Threads-${threadId} receive from worker 2 : ${mess}`);
});

worker1.postMessage(10);
worker2.postMessage(10);

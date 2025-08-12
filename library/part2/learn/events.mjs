// events = mirip eventlistener di dom tapi ini di device

import { EventEmitter } from "events";

// buat object baru kalau ingin dipakai
const emitter = new EventEmitter();
emitter.addListener("hello", (name) => {
  console.info(`hallo ${name}`);
});

emitter.addListener("hllo", (name) => {
  console.info(`hello ${name}`);
});

emitter.emit("hello", "aku");

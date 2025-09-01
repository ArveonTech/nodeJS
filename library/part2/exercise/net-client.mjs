import net from "net";
import process from "process";
import fs from "fs/promises";
import Fs from "fs";
import zlib from "zlib";
import readline from "readline/promises";

const port = 3000;
const client = net.createConnection(port);

client.on("error", (error) => {
  console.info(`Error : ${error.message}`);
});

client.on("close", (error) => {
  console.info(`Error : ${error.message}`);
});

let messageQuestion = null;

async function createFile() {
  const messageResult = messageQuestion.result.split("|");
  const question = messageQuestion.question;
  const year = new Date(messageQuestion.date).getFullYear();
  const month = new Date(messageQuestion.date).getMonth();
  const date = new Date(messageQuestion.date).getDate();
  const hours = new Date(messageQuestion.date).getHours();
  const minutes = new Date(messageQuestion.date).getMinutes();
  const time = `${hours}_${minutes}-${year}_${month}_${date}`;
  const message = `pengguna : ${messageQuestion.nickname} \n benar : ${messageResult[0]} \n salah : ${messageResult[1]} \n soal : ${question} \n waktu : ${hours}:${minutes}|${year}:${month}:${date}`;

  // untuk data yg berulang dan banyak, karena dia akan di angsur la 
  // const openFile = Fs.createWriteStream(`${messageQuestion.nickname}-${time}.txt`);
  // openFile.write(message);

  await fs.writeFile(`${messageQuestion.nickname}-${time}.txt`, message);
  const file = await fs.readFile(`${messageQuestion.nickname}-${time}.txt`, "utf-8");


  const gzip = zlib.gzipSync(file);
  await fs.writeFile("zlib.mjs.txt", gzip);
  await fs.unlink(`${messageQuestion.nickname}-${time}.txt`);
  messageQuestion = null;
}

const input = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const main = async () => {
  const inputNickname = await input.question("Masukkan Nama kamu : ");
  const inputLevel = await input.question("Masukkan level  (easy | medium | hard) : ");

  const inputField = {
    type: "form",
    message: {
      nickname: inputNickname,
      level: inputLevel,
    },
  };

  return inputField;
};

client.on("connect", async () => {
  client.write(JSON.stringify(await main()));

  input.on("line", (data) => {
    client.write(JSON.stringify(data));
  });
});

client.on("end", async () => {
  process.stdin.pause();
});

client.on("data", async (data) => {
  let chunks = data.toString().split("\n");

  for (let chunk of chunks) {
    if (chunk.trim() !== "") {
      let dataClient = JSON.parse(chunk);
      if (dataClient.type === "info") {
        console.log(dataClient.message);
      } else if (dataClient.type === "end") {
        messageQuestion = dataClient.message;
        await createFile();
      }
    }
  }
});

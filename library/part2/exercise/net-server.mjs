import net from "net";

const port = 3000;
const server = net.createServer();

server.addListener("error", (error) => {
  console.info(`Error : ${error.message}`);
});

let clientArray = [];
server.addListener("connection", (client) => {
  let nickname = `user${Date.now().toString(36)}`;
  console.info("Selamat datang client");
  let dataClient = { socket: client, nickname };
  clientArray.push(dataClient);

  const handleDis = () => {
    let found = clientArray.find((c) => c.socket === client);

    if (found) {
      console.info(`nickname ${found.nickname} keluar`);
      clientArray.splice(clientArray.indexOf(found),1);
    }
  };

  client.on("error", (err) => {
    console.error(`Error pada ${nickname}: ${err.message}`);
  });

  client.on("end", () => {
    console.log(`${nickname} mengakhiri koneksi secara normal`);
  });

  client.on("close", handleDis);

  client.addListener("data", (data) => {
    let dataClient = data.toString();
    if (dataClient === "/list") {
      client.write(clientArray.map((c) => c.nickname).join(","));
    } else {
      for (const c of clientArray) {
        if (c.socket !== client) {
          c.socket.write(dataClient);
        }
      }
    }
  });
});

server.listen(port);

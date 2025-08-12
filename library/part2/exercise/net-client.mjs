import net from "net";

const port = 3000;
const client = net.createConnection(port);

client.addListener("error", (error) => {
  console.info(`Error : ${error.message}`);
});

client.addListener("connect", () => {
  // client.write(`halo ${client.localPort}`);
  client.write(`/list`);
});

client.addListener("data", (data) => {
  let dataClient = data.toString();

  console.info(dataClient);
});

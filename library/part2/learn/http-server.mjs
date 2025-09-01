import http from "http";

const server = http.createServer((request, response) => {
  //   console.info(request.method);
  //   console.info(request.url);
  //   //   console.table(request.headers);
  //   console.info(request.httpVersion);

  //   if (request.url === "/ar") {
  //     response.write("Hallo Ar");
  //   } else {
  //     response.write("Hallo anonim");
  //   }

  if (request.method === "POST") {
    request.addListener("data", (data) => {
      const dataClient = JSON.parse(data);
      response.setHeader("Content-Type", "application/json");
      response.write(JSON.stringify(dataClient));
      response.end();
    });
  } else {
    if (request.url === "/ar") {
      response.write("Hallo Ar");
    } else {
      response.write("Hallo anonim");
    }
    response.end();
  }
});

server.listen(3000);

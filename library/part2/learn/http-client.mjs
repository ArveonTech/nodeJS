import https from "https";

const endpoint = "https://eoy5vi1tlwy9tl9.m.pipedream.net";
const request = https.request(
  endpoint,
  {
    method: "POST",
    headers: {
      "content-type": "application/json",
      Accept: "application/json",
    },
  },
  (response) => {
    response.addListener("data", (data) => {
      console.info(`Received data : ${data}`);
    });
  }
);

const body = JSON.stringify({
  firstName: "A",
  lastName: "R",
});

request.write(body);
request.end();

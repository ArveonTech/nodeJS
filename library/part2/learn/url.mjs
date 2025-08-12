// Url module yg bekerja dengan url

import { URL } from "url";

const url = new URL("https://www.youtube.com/watch?v=b39Xqf5iyjo&t=9276s");

console.info(url.toString());
console.info(url.hostname);
console.info(url.href);
console.info(url.password);
console.info(url.protocol);
console.info(url.host);
console.info(url.pathname);
console.info(url.searchParams);

url.host = "www.khanedy.com";
const searchParams = url.searchParams;
searchParams.append("status", "premium");

console.info(url.toString());

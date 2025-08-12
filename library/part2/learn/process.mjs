// process = anggap itu process si node nya langsung, beda dengan event dia apa yg ada di node nya bukan node itu
import process from "process";

process.addListener("exit", (exitcode) => {
  console.info(`NodeJS exit with code ${exitcode}`);
});

console.info(process.version);
console.table(process.argv);
console.info(process.report);
console.info(process.env);

process.exit(1);
console.info("Not Printed already exit");

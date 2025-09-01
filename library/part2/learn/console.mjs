// biasanya console muncul di terminal tapi ini akan muncul diifle yg telah kita atur

import { Console } from "console";
import fs from "fs";

const logFile = fs.createWriteStream("application.log");

const log = new Console({
  stdout: logFile,
  stderr: logFile,
});

const person = {
  firstName: "arch",
  lastName: "veon",
};

log.info("Hallo");
log.error("ups");
log.table(person);

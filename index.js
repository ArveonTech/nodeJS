let kalimat = ["a", "k", "u", " ", "a", "d", "a", "l", "a", "h", " ", "a", "k", "u"];
let curretText = "";
let index = 0;
let lagiNgetik = true;
const interval = setInterval(() => {
  if (lagiNgetik) {
    curretText += kalimat[index];
    console.log(curretText);
    if (index === kalimat.length - 1) {
      lagiNgetik = false;
    }
    index++;
  } else {
    curretText = curretText.slice(0, -1);
    console.log(curretText);
    if (curretText.length === 0) {
      lagiNgetik = true;
      index = 0;
    }
  }
}, 500);

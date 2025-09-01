import net from "net";

const port = 3000;
const server = net.createServer();
let userListArray = [];

// handle error and close
server.addListener("error", (error) => {
  console.info(`Error : ${error.message}`);
});
server.addListener("close", (error) => {
  console.info(`Error : ${error.message}`);
});

// handle question with level
const handleQuestion = (levelChoice) => {
  const level = levelChoice;
  let collectionOfQuestions = [];

  if (level === "easy") {
    for (let i = 0; i < 10; i++) {
      collectionOfQuestions.push(Math.floor(Math.random() * 10) + 1);
    }
  } else if (level === "medium") {
    for (let i = 0; i < 20; i++) {
      collectionOfQuestions.push(Math.floor(Math.random() * 20) + 1);
    }
  } else if (level === "hard") {
    for (let i = 0; i < 30; i++) {
      collectionOfQuestions.push(Math.floor(Math.random() * 30) + 1);
    }
  }

  return collectionOfQuestions;
};

// handle Leaderboard
const handleLeaderboard = () => {
  const position = userListArray.sort((a, b) => b.userCorrectAnswer - a.userCorrectAnswer);
  const leaderboard = position.map((client) => ({
    nickname: client.nickname,
    correctAnswer: client.userCorrectAnswer,
  }));

  return leaderboard;
};

server.addListener("connection", (client) => {
  // create variables for the number of questions and question index
  let totalQuestion = null;
  let indexquestion = 0;
  let question = [];

  // get data from client
  client.on("data", (data) => {
    // conver buffer to string
    const dataClient = JSON.parse(data.toString().trim());

    if (dataClient.type === "form") {
      // push client to array userList
      if (["easy", "medium", "hard"].includes(dataClient.message.level.toLowerCase())) {
        userListArray.push({ socket: client, nickname: dataClient.message.nickname, difficult: dataClient.message.level, question: handleQuestion(dataClient.message.level), userCorrectAnswer: 0 });
        const userInArray = userListArray.find((c) => c.socket === client);

        question = userInArray.question;
        // set total question
        totalQuestion = question.length;

        // show difficulty level, distance numbers
        userInArray.socket.write(JSON.stringify({ type: "info", message: `Kesulitan : ${userInArray.difficult.toLowerCase()}` }) + "\n");
        userInArray.socket.write(JSON.stringify({ type: "info", message: `jumlah soal : ${totalQuestion} | Silahkan tebak angka 1-${totalQuestion}` }) + "\n");
      } else {
        // If no easy/medium/hard level is entered when first connecting, it will send a warning message and terminate the configured socket.
        client.write(JSON.stringify({ type: "info", message: `Masukkan level terlebih dahulu` }) + "\n");
        client.end();
        return;
      }
    }

    const userList = userListArray.map((c) => c.nickname);
    // show user list when user is connected
    console.log(`Daftar Pengguna : ${userList}`);

    const userInArray = userListArray.find((c) => c.socket === client);

    // // if client input /quit end socket and terminal
    if (dataClient === "/quit") {
      const answerClient = { type: "info", message: `selamat tinggal!` };
      console.log(`${userInArray.nickname} keluar`);
      userInArray.socket.write(JSON.stringify(answerClient) + "\n");
      userInArray.socket.end();
      userListArray = userListArray.filter((c) => c.socket !== client);
      return;
    } else {
      // capture user questions from the list of users that have been added
      const question = userInArray.question;

      // show questions
      console.log(`${userInArray.nickname} :  ${question.join("|")}`);

      // If the answer is correct then add the correct answer to the user object
      if (Number(dataClient) === question[indexquestion]) {
        console.log("benar");
        userListArray = userListArray.map((c) => (c.socket === client ? { ...c, userCorrectAnswer: c.userCorrectAnswer + 1 } : c));
      }

      // Always update the user leaderboard list, each user enters an answer
      console.log(handleLeaderboard());

      // If the question is finished, close it and display the correct answer on the server and client.
      if (indexquestion + 1 === totalQuestion) {
        const date = new Date();
        const messageEndedQuestion = {
          nickname: userInArray.nickname,
          result: `benar : ${userInArray.userCorrectAnswer} | salah : ${totalQuestion - userInArray.userCorrectAnswer}`,
          question: `${question.join("|")}`,
          date: date,
        };
        userInArray.socket.write(JSON.stringify({ type: "info", message: "quiz telah selesai" }) + "\n");
        userInArray.socket.write(JSON.stringify({ type: "info", message: `${userInArray.nickname} , kamu benar : ${userInArray.userCorrectAnswer}` }) + "\n");
        userInArray.socket.write(JSON.stringify({ type: "end", message: messageEndedQuestion }) + "\n");
        userInArray.socket.end();

        // remove client from user list
        userListArray = userListArray.filter((c) => c.socket !== client);
        return;
      }

      // add index to go to the next question
      indexquestion++;
    }
  });
});

server.listen(port);

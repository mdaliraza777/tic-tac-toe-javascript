let boxes = document.querySelectorAll(".box");
let msgContainer = document.querySelector(".msg-container");
let msgPara = document.querySelector(".msg");
let newGameBtn = document.querySelector(".new-game");
let resetGameBtn = document.querySelector("#reset-btn");

let count = 0;
let turnO = true; //turn of O

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const resetGame = () => {
  turnO = true;
  count = 0;
  enableBoxes();
  msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log(`Box was clicked ${++count} times`);

    if (count == 9) {
      console.log("Draw");
      msgContainer.classList.remove("hide");
      msgPara.innerText = `Not bad!, Game has Drawn`;
    }

    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }

    if (box.innerText == "O") {
      box.style.color = "##7F8068";
    } else {
      box.style.color = "#20201D";
    }

    box.disabled = true;
    checkWinner();
  });
});

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.innerText = "";
    box.disabled = false;
  }
};

const showWinner = (winner) => {
  msgContainer.classList.remove("hide");
  msgPara.innerText = `Congratulation, Winner is ${winner}`;
  disableBoxes();
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1text = boxes[pattern[0]].innerText;
    let pos2text = boxes[pattern[1]].innerText;
    let pos3text = boxes[pattern[2]].innerText;

    if (pos1text != "" && pos2text != "" && pos3text != "") {
      if (pos1text === pos2text && pos2text === pos3text) {
        console.log(`winner: ${pos1text}`);
        showWinner(pos1text);
      }
    }
  }
};

resetGameBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", resetGame);


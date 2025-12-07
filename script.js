const board = document.querySelector(".board");
const startBtn = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
const startGameModal = document.querySelector(".start-game");
const gameOverModal = document.querySelector(".game-over");
const restartBtn = document.querySelector(".btn-restart");

const highScoreDiv = document.querySelector("#high-score");
const currentScoreDiv = document.querySelector("#score");
const timeDiv = document.querySelector("#time");

const blockHeight = 50;
const blockWidth = 50;

let speed = 300;

let timeIntervalId = null;

let highScore = localStorage.getItem("highScore") ? parseInt(localStorage.getItem("highScore")) : 0;
let currentScore = parseInt(currentScoreDiv.innerText);
let time = `00-00`;

highScoreDiv.textContent = highScore.toString();

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

const blocks = [];
let snake = [{ x: 1, y: 3 },
{ x: 1, y: 4 },
{ x: 1, y: 5 }
];
let food = { x: Math.floor(Math.random()* rows), y: Math.floor(Math.random()* cols) };
let direction = "down";
let intervalId=null;

// for(let i=0; i<rows*cols; i++){
//     const block = document.createElement("div");
//     block.classList.add("block");
//     board.appendChild(block);
// }

for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
        const block = document.createElement("div");
        block.classList.add("block");
        board.appendChild(block);
        blocks[`${r},${c}`] = block;
    }
}


function render() {

    blocks[`${food.x},${food.y}`].classList.add("food");

        let head = { ...snake[0] };
    if (direction === "left") {
        head.y -= 1;
    } else if (direction === "right") {
        head.y += 1;
    } else if (direction === "up") {
        head.x -= 1;
    } else if (direction === "down") {
        head.x += 1;
    }

    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    
        clearInterval(intervalId);
        modal.style.display = "flex";
        startGameModal.style.display = "none";
        gameOverModal.style.display = "flex";
        return;
    }

    if (head.x === food.x && head.y === food.y) {
        // eat the food
        blocks[`${food.x},${food.y}`].classList.remove("food");
        food.x = Math.floor(Math.random() * rows);
        food.y = Math.floor(Math.random() * cols);
        blocks[`${food.x},${food.y}`].classList.add("food");
        snake.unshift(head);

        currentScore += 10;
        currentScoreDiv.innerText = parseInt(currentScore);
        if (currentScore > highScore) {
            highScore = currentScore;
            highScoreDiv.textContent = highScore;
            localStorage.setItem("highScore", highScore.toString());
        }
    }
    
        snake.forEach(segment => {
            blocks[`${segment.x},${segment.y}`].classList.remove("fill");
        })
    snake.unshift(head);
    snake.pop();

    snake.forEach(segment => {
        blocks[`${segment.x},${segment.y}`].classList.add("fill");
    })
}

// Start the game on button click

startBtn.addEventListener("click", ()=>{
    modal.style.display="none";

intervalId = setInterval(() => {

    render();
}, speed);

timeIntervalId = setInterval(() => {
    let [mins, secs] = time.split("-");
    let min = parseInt(mins);
    let sec = parseInt(secs);
    if (sec == 59) {
        min +=1
        sec = 0;
    }
    else {
        sec += 1;
    }

    time = `${min.toString().padStart(2, "0")}-${sec.toString().padStart(2, "0")}`;
    timeDiv.innerText = time;
 }, 1000)
})

// Restart the game
restartBtn.addEventListener("click", ()=>{
    restartGame();
    modal.style.display="none";
    gameOverModal.style.display="none";
    timeIntervalId = setInterval(() => {
    let [mins, secs] = time.split("-");
    let min = parseInt(mins);
    let sec = parseInt(secs);
    if (sec == 59) {
        min +=1
        sec = 0;
    }
    else {
        sec += 1;
    }

    time = `${min.toString().padStart(2, "0")}-${sec.toString().padStart(2, "0")}`;
    timeDiv.innerText = time;
 }, 1000)
})



function restartGame() {

    currentScore = 0;
    currentScoreDiv.innerText = parseInt(currentScore);

    time = `00-00`;
    timeDiv.innerText = time;

    clearInterval(timeIntervalId);

blocks[`${food.x},${food.y}`].classList.remove("food");
snake.forEach(segment => {
    blocks[`${segment.x},${segment.y}`].classList.remove("fill");
})

snake = [{ x: 1, y: 3 },
{ x: 1, y: 4 },
{ x: 1, y: 5 }
];
direction = "down";
food = { x: Math.floor(Math.random()* rows), y: Math.floor(Math.random()* cols) };

intervalId = setInterval(() => {

    render();
}, speed);
}


addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
        direction = "left";
    } else if (e.key === "ArrowRight") {
        direction = "right";
    }
    else if (e.key === "ArrowUp") {
        direction = "up";
    }
    else if (e.key === "ArrowDown") {
        direction = "down";
    }
});



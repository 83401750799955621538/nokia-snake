const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const scoreDisplay = document.getElementById("score");

const box = 20;
const rows = canvas.height / box;
const cols = canvas.width / box;

let snake;
let food;
let direction;
let nextDirection;
let score;
let gameOver;
let gameLoop;

function startGame() {
    snake = [
        { x: 10, y: 10 },
        { x: 9, y: 10 },
        { x: 8, y: 10 }
    ];

    direction = "RIGHT";
    nextDirection = "RIGHT";
    score = 0;
    gameOver = false;

    scoreDisplay.textContent = "Score: 0";

    createFood();

    if (gameLoop) clearInterval(gameLoop);

    gameLoop = setInterval(update, 120);
    draw();
}

// Create food at a random location
function createFood() {
    food = {
        x: Math.floor(Math.random() * cols),
        y: Math.floor(Math.random() * rows)
    };

    // Don't place food inside the snake
    while (snake.some(segment => segment.x === food.x && segment.y === food.y)) {
        food = {
            x: Math.floor(Math.random() * cols),
            y: Math.floor(Math.random() * rows)
        };
    }
}

// Control the snake
document.addEventListener("keydown", function(event) {
    const key = event.key;

    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(key)) {
        event.preventDefault();
    }

    if (key === "ArrowUp" && direction !== "DOWN") {
        nextDirection = "UP";
    } else if (key === "ArrowDown" && direction !== "UP") {
        nextDirection = "DOWN";
    } else if (key === "ArrowLeft" && direction !== "RIGHT") {
        nextDirection = "LEFT";
    } else if (key === "ArrowRight" && direction !== "LEFT") {
        nextDirection = "RIGHT";
    }
});

// Update game
function update() {
    if (gameOver) return;

    direction = nextDirection;

    const head = { ...snake[0] };

    if (direction === "UP") head.y--;
    if (direction === "DOWN") head.y++;
    if (direction === "LEFT") head.x--;
    if (direction === "RIGHT") head.x++;

    // Wall collision
    if (head.x < 0 || head.x >= cols ||
        head.y < 0 || head.y >= rows) {
        endGame();
        return;
    }

    // Check if eating food
    const eating = head.x === food.x && head.y === food.y;

    // Self collision (allow moving into the tail if it moves away)
    const bodyToCheck = eating ? snake : snake.slice(0, -1);

    if (bodyToCheck.some(segment =>
        segment.x === head.x && segment.y === head.y
    )) {
        endGame();
        return;
    }

    snake.unshift(head);

    if (eating) {
        score++;
        scoreDisplay.textContent = "Score: " + score;
        createFood();
    } else {
        snake.pop();
    }

    draw();
}

// Draw game
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Grid
    ctx.strokeStyle = "rgba(255,255,255,0.04)";
    for (let x = 0; x < canvas.width; x += box) {
        for (let y = 0; y < canvas.height; y += box) {
            ctx.strokeRect(x, y, box, box);
        }
    }

    // Draw snake
    snake.forEach((segment, index) => {
        ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
        ctx.fillRect(segment.x * box + 1, segment.y * box + 1, box - 2, box - 2);

        ctx.strokeStyle = "#166534";
        ctx.strokeRect(segment.x * box + 1, segment.y * box + 1, box - 2, box - 2);
    });

    // Draw food dot
    ctx.fillStyle = "#f43f5e";
    ctx.beginPath();
    ctx.arc(
        food.x * box + box / 2,
        food.y * box + box / 2,
        box / 2 - 3,
        0,
        Math.PI * 2
    );
    ctx.fill();
}

// Game over
function endGame() {
    gameOver = true;
    clearInterval(gameLoop);

    draw();

    ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "white";
    ctx.textAlign = "center";
    ctx.font = "bold 35px Arial";
    ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2 - 20);

    ctx.font = "20px Arial";
    ctx.fillText("Score: " + score, canvas.width / 2, canvas.height / 2 + 20);
}

// Restart game
function restartGame() {
    startGame();
}

// Start the game
startGame();
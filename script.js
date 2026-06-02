const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const box = 20;

let snake = [
    { x: 200, y: 200 }
];

let direction = null;

food = generateFood();

let score = 0;

document.addEventListener("keydown", changeDirection);

function changeDirection(event) {

    if (event.key === "ArrowUp" && direction !== "DOWN")
        direction = "UP";

    else if (event.key === "ArrowDown" && direction !== "UP")
        direction = "DOWN";

    else if (event.key === "ArrowLeft" && direction !== "RIGHT")
        direction = "LEFT";

    else if (event.key === "ArrowRight" && direction !== "LEFT")
        direction = "RIGHT";
}

function collision(head, snake) {

    for (let i = 0; i < snake.length; i++) {

        if (
            head.x === snake[i].x &&
            head.y === snake[i].y
        ) {
            return true;
        }
    }

    return false;
}

function generateFood() {

    let newFood;

    do {

        newFood = {
            x: Math.floor(Math.random() * 20) * box,
            y: Math.floor(Math.random() * 20) * box
        };

    } while (
        snake.some(
            segment =>
                segment.x === newFood.x &&
                segment.y === newFood.y
        )
    );

    return newFood;
}

function gameOver() {

    clearInterval(game);

    document.getElementById("gameOverText").style.display = "block";
    document.getElementById("restartBtn").style.display = "block";
}

function draw() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);

    snake.forEach((part, index) => {

        if (index === 0)
            ctx.fillStyle = "green";
        else
            ctx.fillStyle = "lime";
    
        ctx.fillRect(part.x, part.y, box, box);
    
        ctx.strokeStyle = "black";
        ctx.strokeRect(part.x, part.y, box, box);
    });

    let headX = snake[0].x;
    let headY = snake[0].y;

    if (direction === "UP")
        headY -= box;

    if (direction === "DOWN")
        headY += box;

    if (direction === "LEFT")
        headX -= box;

    if (direction === "RIGHT")
        headX += box;

    if (headX === food.x && headY === food.y) {

        score++;
        document.getElementById("score").innerText =
            "Score: " + score;

        food = {
            x: Math.floor(Math.random() * 20) * box,
            y: Math.floor(Math.random() * 20) * box
        };

    } else {

        snake.pop();
    }

    let newHead = {
        x: headX,
        y: headY
    };
    
    if (collision(newHead, snake)) {
        alert("Game Over! Score: " + score);
        location.reload();
    }
    
    snake.unshift(newHead);

    if (
        headX < 0 ||
        headY < 0 ||
        headX >= canvas.width ||
        headY >= canvas.height
    ) {
        gameOver();
        return;
    }
}

const game = setInterval(draw, 100);

document
    .getElementById("restartBtn")
    .addEventListener("click", () => {

        location.reload();

    });
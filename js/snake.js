const canvas =

document.getElementById("game");

const ctx =

canvas.getContext("2d");

const scoreText =

document.getElementById("score");

const restartBtn =

document.getElementById("restart");

const box = 20;

let snake = [

    {
        x: 9 * box,
        y: 10 * box
    }
];

let direction = "RIGHT";

let score = 0;

let food = {

    x: Math.floor(Math.random() * 19) * box,

    y: Math.floor(Math.random() * 19) * box
};

document.addEventListener("keydown", changeDirection);

restartBtn.addEventListener("click", restartGame);

function changeDirection(event){

    if(event.key === "ArrowLeft" &&
    direction !== "RIGHT"){

        direction = "LEFT";
    }

    else if(event.key === "ArrowUp" &&
    direction !== "DOWN"){

        direction = "UP";
    }

    else if(event.key === "ArrowRight" &&
    direction !== "LEFT"){

        direction = "RIGHT";
    }

    else if(event.key === "ArrowDown" &&
    direction !== "UP"){

        direction = "DOWN";
    }
}

function collision(head, array){

    for(let i=0;i<array.length;i++){

        if(head.x === array[i].x &&
        head.y === array[i].y){

            return true;
        }
    }

    return false;
}

function drawGame(){

    ctx.fillStyle = "#222";

    ctx.fillRect(0,0,400,400);

    for(let i=0;i<snake.length;i++){

        ctx.fillStyle =

        i === 0
        ? "lime"
        : "white";

        ctx.fillRect(

            snake[i].x,
            snake[i].y,
            box,
            box
        );
    }

    ctx.fillStyle = "red";

    ctx.fillRect(

        food.x,
        food.y,
        box,
        box
    );

    let snakeX = snake[0].x;

    let snakeY = snake[0].y;

    if(direction === "LEFT"){

        snakeX -= box;
    }

    if(direction === "UP"){

        snakeY -= box;
    }

    if(direction === "RIGHT"){

        snakeX += box;
    }

    if(direction === "DOWN"){

        snakeY += box;
    }

    if(snakeX === food.x &&
    snakeY === food.y){

        score++;

        scoreText.innerHTML =

        `Score: ${score}`;

        food = {

            x: Math.floor(Math.random()*19)*box,

            y: Math.floor(Math.random()*19)*box
        };
    }

    else{

        snake.pop();
    }

    const newHead = {

        x: snakeX,
        y: snakeY
    };

    if(

        snakeX < 0 ||
        snakeY < 0 ||
        snakeX >= 400 ||
        snakeY >= 400 ||

        collision(newHead, snake)
    ){

        clearInterval(game);

        scoreText.innerHTML =

        `💀 Game Over | Score: ${score}`;
    }

    snake.unshift(newHead);
}

function restartGame(){

    snake = [

        {
            x: 9 * box,
            y: 10 * box
        }
    ];

    direction = "RIGHT";

    score = 0;

    scoreText.innerHTML =

    "Score: 0";

    food = {

        x: Math.floor(Math.random()*19)*box,

        y: Math.floor(Math.random()*19)*box
    };

    clearInterval(game);

    game = setInterval(drawGame,100);
}

let game =

setInterval(drawGame,100);
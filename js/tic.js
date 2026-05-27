const cells = document.querySelectorAll(".cell");

const statusText =

document.getElementById("status");

const restartBtn =

document.getElementById("restart");

let currentPlayer = "X";

let gameRunning = true;

let board = [

    "", "", "",
    "", "", "",
    "", "", ""
];

const winPatterns = [

    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
];

cells.forEach(cell => {

    cell.addEventListener("click", cellClick);
});

restartBtn.addEventListener("click", restartGame);

function cellClick(){

    const index = this.dataset.index;

    if(board[index] !== "" || !gameRunning){

        return;
    }

    board[index] = currentPlayer;

    this.innerHTML = currentPlayer;

    checkWinner();
}

function checkWinner(){

    let roundWon = false;

    for(let i=0;i<winPatterns.length;i++){

        const pattern = winPatterns[i];

        let a = board[pattern[0]];
        let b = board[pattern[1]];
        let c = board[pattern[2]];

        if(a === "" || b === "" || c === ""){

            continue;
        }

        if(a === b && b === c){

            roundWon = true;

            break;
        }
    }

    if(roundWon){

        statusText.innerHTML =

        `🎉 Player ${currentPlayer} Wins!`;

        gameRunning = false;

        return;
    }

    if(!board.includes("")){

        statusText.innerHTML =

        "🤝 Match Draw!";

        gameRunning = false;

        return;
    }

    currentPlayer =

    currentPlayer === "X"
    ? "O"
    : "X";

    statusText.innerHTML =

    `Player ${currentPlayer} Turn`;
}

function restartGame(){

    currentPlayer = "X";

    gameRunning = true;

    board = [

        "", "", "",
        "", "", "",
        "", "", ""
    ];

    statusText.innerHTML =

    "Player X Turn";

    cells.forEach(cell => {

        cell.innerHTML = "";
    });
}
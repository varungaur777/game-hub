function play(userChoice){

    let choices = [

        "Rock",
        "Paper",
        "Scissors"
    ];

    let computerChoice =

    choices[
        Math.floor(Math.random()*3)
    ];

    let result = "";

    if(userChoice === computerChoice){

        result = "🤝 Draw!";
    }

    else if(

        (userChoice === "Rock" &&
        computerChoice === "Scissors")

        ||

        (userChoice === "Paper" &&
        computerChoice === "Rock")

        ||

        (userChoice === "Scissors" &&
        computerChoice === "Paper")
    ){

        result = "🎉 You Win!";
    }

    else{

        result = "💻 Computer Wins!";
    }

    document.getElementById("result").innerHTML =

    `
    You: ${userChoice} <br><br>

    Computer: ${computerChoice} <br><br>

    ${result}
    `;
}
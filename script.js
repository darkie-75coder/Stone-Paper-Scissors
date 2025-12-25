let compScore = document.querySelector("#comp-score");
let userScore = document.querySelector("#user-score");
let msg = document.querySelector("#msg");

const choice = document.querySelectorAll(".choice");

const compRand = () => {
    let opt = ["rock", "paper", "scissors"];
    return opt[Math.floor(Math.random() * 3)];
};

const draw = () => {
    console.log("It was a draw!");
};

const playGame = (userChoice) => {
    let compChoice = compRand();

    if (userChoice === compChoice) {
        draw();
        msg.innerText = "It was draw!"
        msg.style.backgroundColor = "grey";
    } 
    else if (userChoice === "rock" && compChoice === "paper") {
        compScore.innerText = Number(compScore.innerText) + 1;
        msg.innerText = "paper beats rock!";
        msg.style.backgroundColor = "red";
    } 
    else if (userChoice === "rock" && compChoice === "scissors") {
        userScore.innerText = Number(userScore.innerText) + 1;
        msg.innerText = "rock beats scissors!";
        msg.style.backgroundColor = "green";
    } 
    else if (userChoice === "paper" && compChoice === "scissors") {
        compScore.innerText = Number(compScore.innerText) + 1;
        msg.innerText = "scissors beats paper!";
        msg.style.backgroundColor = "red";
    } 
    else if (userChoice === "paper" && compChoice === "rock") {
        userScore.innerText = Number(userScore.innerText) + 1;
        msg.innerText = "paper beats rock!";
        msg.style.backgroundColor = "green";
    } 
    else if (userChoice === "scissors" && compChoice === "rock") {
        compScore.innerText = Number(compScore.innerText) + 1;
        msg.innerText = "rock beats scissors!";
        msg.style.backgroundColor = "red";
    } 
    else {
        userScore.innerText = Number(userScore.innerText) + 1;
        msg.innerText = "scissors beats paper!";
        msg.style.backgroundColor = "green";
    }


    
};

choice.forEach((choice) => {
    choice.addEventListener("click", () => {
        let userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});

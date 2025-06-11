/* Create a function named getComputerChoice
Create list of options between Rock Paper Scissors
Write code that gives the user either rock paper or scissors randomly



*/






function getComputerChoice(str1, str2, str3) {
    
    return [str1, str2, str3] [Math.floor(Math.random() * 3)];
}

console.log(getComputerChoice("rock", "paper", "scissors"));


function getHumanChoice() {

let userInput = prompt("Enter rock, paper, or scissors");
{
    if (userInput === "rock") {console.log("rock")};
}
{
    if (userInput === "paper") {console.log("paper")};

}
{
    if (userInput === "scissors") {console.log("scissors")};
}
}

console.log(getHumanChoice());

const humanScore = 0;
const computerScore = 0;
let humanChoice = getHumanChoice;
let computerChoice = getComputerChoice;

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase() === humanChoice.toUpperCase();

    if (getHumanChoice === "rock" && getComputerChoice === "paper") {
        console.log("You lose! Paper beats Rock!");
    }

}

console.log(playRound(getHumanChoice, getComputerChoice));
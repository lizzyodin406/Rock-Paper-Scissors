/* Create a function named getComputerChoice
Create list of options between Rock Paper Scissors
Write code that gives the user either rock paper or scissors randomly



*/






function getComputerChoice(str1, str2, str3) {
    return [str1, str2, str3] [Math.floor(Math.random() * 3)];
}

console.log(getComputerChoice("rock", "paper", "scissors"));


function getHumanChoice(opt1, opt2, opt3) 
{
const userInput = prompt("Enter rock, paper, or scissors");
}

prompt(getHumanChoice("rock", "paper", "scissors"));
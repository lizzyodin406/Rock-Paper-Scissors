/* Create a function named getComputerChoice
Create list of options between Rock Paper Scissors
Write code that gives the user either rock paper or scissors randomly

*/






/*function getComputerChoice(str1, str2, str3) {
    
    return [str1, str2, str3] [Math.floor(Math.random() * 3)];
} */



    function getComputerChoice() {
        const choices = ["rock", "paper", "scissors"];
        let result = choices[Math.floor(Math.random() * 3)]
        console.log("Computer chose: " + result);
        return result;
        
    }
    




function getHumanChoice() {

    const userInput = prompt("Enter rock, paper, or scissors").toLowerCase();

{
    if (userInput === "rock") {console.log("Human chose: rock")};
}
{

    if (userInput === "paper") {console.log("Human chose:paper")};

}
{

    if (userInput === "scissors") {console.log("Human chose: scissors")};
};
    return userInput;
}



//console.log(getHumanChoice()); ??




/*
Create function named playRound
add parameters humanChoice & computerChoice
Define the parameters to use the human and computer choices as arguments

*/



/*function playRound(humanChoice, computerChoice) {
    
    if (
        (humanChoice === "rock" && computerChoice === "paper") ||
        (humanChoice === "paper" && computerChoice === "scissors") ||
        (humanChoice === "scissors" && computerChoice === "rock")
    )
    {
       console.log(`You lose! ${humanChoice} does not beat ${computerChoice}!`);
        
    }
    if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
)
    {
     console.log(`You win! ${humanChoice} beats ${computerChoice}! Score is now Human: ${humanScore++} & Computer: ${computerScore++}`);
    }
    if (
        (humanChoice === "rock" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "paper")
    )
        {
         console.log(`You tied! You both picked ${computerChoice}`);
        }
}
*/

let humanScore = 0;
let computerScore = 0;

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();





/*
Write a function named playGame
Call playRound in the function
Have this function keep score
Have this function declare a winner
*/

function playGame(playRound) {

    function playRound(humanChoice, computerChoice) {
    
        if (
            (humanChoice === "rock" && computerChoice === "paper") ||
            (humanChoice === "paper" && computerChoice === "scissors") ||
            (humanChoice === "scissors" && computerChoice === "rock")
        )
        {
           console.log(`You lose! ${humanChoice} does not beat ${computerChoice}!`);
            
        }
        if (
            (humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper")
    )
        {
            console.log(`You win! ${humanChoice} beats ${computerChoice}! Score is now Human: ${humanScore++} & Computer: ${computerScore++}`);
        }
        if (
            (humanChoice === "rock" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "paper")
        )
            {
             console.log(`You tied! You both picked ${computerChoice}`);
            }
    }
    playRound(humanSelection, computerSelection);
}


playGame();
playGame();
playGame();
playGame();
playGame();



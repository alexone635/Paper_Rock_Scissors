/** create the functionality in javascript */

const playerDisplay = document.getElementById("player-choice");
const computerDisplay = document.getElementById("computer-choice");
const resultDisplay = document.getElementById("resultDisplay");

const choices = ["Rock", "Paper", "Scissors"];

function Game(playerChoice){
    /**This will be the computer choice, make it random selection
     * floor will give you whole number (bottom? so if 2.99 i think will give 2)
     * math.random gives you values 0-1
     */
    const computerChoice = choices[Math.floor(Math.random() * 3)];


    /** instead of using if/else, use ternary operator (much shorter then if else statements) */
    const getResult = (playerChoice, computerChoice) =>
        
    playerChoice === computerChoice ? "IT'S A TIE!🥹" : 

    (playerChoice === "Rock" && computerChoice === "Scissors") ||
    (playerChoice === "Paper" && computerChoice === "Rock") ||
    (playerChoice === "Scissors" && computerChoice === "Paper")
    ? "YOU WIN! 😉"

    : "YOU LOSE! 🥲";


    const result = getResult(playerChoice, computerChoice);
    //access the text inside the result display div and change it
    resultDisplay.textContent = result;
    playerDisplay.textContent = `PLAYER: ${playerChoice}`;
    computerDisplay.textContent = `COMPUTER: ${computerChoice}`;

    //change color based on if you win, lose, tie, for result div
    resultDisplay.style.backgroundColor = 
    result === "IT'S A TIE!🥹"
    ? "blue"
    : result === "YOU WIN! 😉"
    ? "green"
    :"red";
    //change the border as well of result
    resultDisplay.style.border = "2px solid transparent";
    resultDisplay.style.color = "white";
}
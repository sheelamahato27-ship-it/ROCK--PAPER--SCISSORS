let userScore=0;
let compScore=0;

const choices = document.querySelectorAll('.choice');
const msg = document.querySelector('#msg');
const userScorepara = document.querySelector('#user-score');
const compScorepara = document.querySelector('#comp-score')

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const ranIdx = Math.floor(Math.random()* 3);
    return options[ranIdx];
};

const drawGame = () => {
    console.log("game was draw." );
    msg.innerText = "game was draw. Play Again";
    msg.style.backgroundColor = "yellow";
    msg.style.color = "green";
   
};

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin) {
        userScore++;
        userScorepara.innerText = userScore;
        msg.innerText = `You Win! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
        msg.style.color = "yellow";
    }
    else {
        compScore++;
        compScorepara.innerText = compScore;
        msg.innerText =`Comp Wins! ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";
        msg.style.color = "black";
    }

};

const playGame = (userChoice) => {
console.log("user choice = ", userChoice);
// computer choices.
const compChoice = genCompChoice();
console.log("computer choice =", compChoice);
if (userChoice == compChoice) {
    drawGame();
    
}
else {
    let userWin = true;
    if(userChoice == "rock") {
        // paper, scissors
      userWin = compChoice === "paper"? false : true;  
    }
     else if(userChoice === "paper") {
        // scissors, rock
         userWin = compChoice === "scissors"? false: true;   
    } 
    else {
        // rock, paper
        userWin = compChoice === "rock" ? false : true;
    }
        
   showWinner(userWin, userChoice, compChoice); 
}
 
}; 




choices.forEach((choice) => {
    console.log(choice);
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        
        playGame(userChoice);
       

    })
});
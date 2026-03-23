let userScore=0;
let compScore=0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");

const genCompChoice=()=>{
    const options = ["rock","paper","scissors"];
    const randIdx = Math.floor(Math.random()*3);
    return options[randIdx];
};

const drawGame = () =>{
    msg.innerText="Game was Draw. play again.";
    msg.style.backgroundColor = "#fff513";
};
const showWinner = (userWin,userChoice,compChoice) => {
    if (userWin){
        userScore++;
        userScorePara.innerText=userScore;
        msg.innerText =`You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="#081"
    }else{
        compScore++;
        compScorePara.innerText=compScore;
        msg.innerText =`You lost ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor="red";
    }
};
const playGame = (userChoice)=>{
    //generate computer choice first so we can compare and get result
    const compChoice=genCompChoice();
    if(userChoice===compChoice){
        //Draw Game
        drawGame();
    }else{
        let userWin=true;
        if(userChoice==="rock"){
            //scissor lose and paper win 
            userWin = compChoice==="paper"?false: true;
        }else if(userChoice==="paper"){
            //scissor wins and rock lose
            userWin=compChoice==="scissors"?false:true;
        }else{
            userWin=compChoice==="rock"?false:true;
        }
        showWinner(userWin,userChoice,compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
    
});
// Array.from(choices).forEach((choice) => {
//     choice.addEventListener("click", () => {
//         console.log("clicked:",choice.id);
//         const userChoice=choice.id;
//         playGame(userChoice);
//     });
// });
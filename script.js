const name1 = prompt("Enter Player-1 name : ");
const player1 = document.querySelector(".p1");
player1.innerText = name1;

const name2 = prompt("Enter Player-2 name : ");
const player2 = document.querySelector(".p2");
player2.innerText = name2;

let boxes = document.querySelectorAll(".box");
let start = document.querySelector(".start-btn");
let set = document.querySelector(".set-btn");
let msg = document.querySelector(".msg");
let games = document.querySelector(".game");
let score1 = document.querySelector(".p1-score");
let score2 = document.querySelector(".p2-score");

let s1 = 0;
let s2 = 0;
let turnO = true;
let count = 0;

const winningPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

set.addEventListener("click", ()=>{
    s1=0;
    s2=0;
    score1.innerText = `${s1}`;
    score2.innerText = `${s2}`;
})

boxes.forEach(box => {
    box.addEventListener("click", () =>{
        count++;
        if(turnO){
            box.innerText = "O";
            box.style.color = "white";
            turnO=false;
        } else {
            box.innerText = "X";
            box.style.color = "black";
            turnO=true;
        }
        box.disabled=true;
        checkWinner();
    })
});

const disableBoxes = () =>{
    for(let box of boxes){
        box.disabled=true;
    }
}

const enableBoxes = () =>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}

const showWinner = (winner) =>{
    if(winner==="O"){
        s1++;
        score1.innerText = `${s1}`;
        msg.innerText = `🏆${name1} won!🏆`;
    } else{
        s2++;
        score2.innerText = `${s2}`;
        msg.innerText = `🏆${name2} won!🏆`;
    }
    msg.classList.remove("hide");
    disableBoxes();
}

const checkWinner=()=>{
    for(let pattern of winningPatterns){
        pos1= boxes[pattern[0]].innerText;
        pos2= boxes[pattern[1]].innerText;
        pos3= boxes[pattern[2]].innerText;

        if(pos1!="" && pos2!="" && pos3!=""){
            if(pos1===pos2 && pos2===pos3){
                showWinner(pos1);
            }
        }
        if(count===9){
            if(msg.innerText == ""){
                msg.innerText = "🤝Draw🤝";
                msg.classList.remove("hide");
            }
        }
    }
}

const resetGame = () =>{
    turnO=true;
    enableBoxes();
    msg.classList.add("hide");
}

start.addEventListener("click", resetGame);
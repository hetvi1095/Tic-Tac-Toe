//select elements
const boxes = document.querySelectorAll(".box");
const resetBtn = document.querySelector("#resetBtn");
const newGameBtn = document.querySelector("#newBtn");
const msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
// const winLine = document.querySelector(".win-line");

// Turn tracker
let turnO = true;

// Winning patterns
const winPatterns = [
    [0 , 1 , 2],
    [3 , 4 , 5],
    [6 , 7 , 8],
    [0 , 3 , 6],
    [1 , 4 , 7],
    [2 , 5 , 8],
    [0 , 4 , 8], 
    [2 , 4 , 6],
];

// Reset game
const resetGame = () =>{
    turnO = true;
    enableboxes();
    msgContainer.classList.add("hide");
    // winLine.classList.add("hide");
};

// Box click logic
boxes.forEach( ( box ) =>{
    box.addEventListener( "click", () => {
        if( turnO ){
            box.innerText = "O";
            box.style.color = "blue";
            turnO = false;
        }
        else{
            box.innerText = "X"
            box.style.color = "maroon";
            turnO = true;
        }

        box.disabled = true;

        checkWinner();
    });
});

// Disable boxes
const disableboxes = () =>{
    for(let box of boxes){
        box.disabled = true;
    }
};

// Enable boxes
const enableboxes = () =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};


// Show winner
const showWinner = (winner) => {
    msg.innerText = `Congratulations !! Winner is ${winner} `;
    msgContainer.classList.remove("hide");
    disableboxes();
};


// Check winner
const checkWinner = () =>
    {
    for (let pattern of winPatterns)
    {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val != "" && pos3Val != "")
            {
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                showWinner(pos1Val);
                // winLine.classList.remove("hide");
                // winLine.style.transform = "translate(-50% , -50% ) rotate(odeg)";
                return;
            }
        }
        
    } 
};

// let isDraw = true;
//         boxes.forEach((box) =>{
//             if ( box.innerText = ""){
//                 isDraw = false;
//             }
//         });
//         if (isDraw){
//             msg.innerText = "Match was Draw !";
//             // msgContainer.classList.remove("hide");
//             disableboxes();
//         }

// Button events
newGameBtn.addEventListener ("click",resetGame);
resetBtn.addEventListener ("click",resetGame);
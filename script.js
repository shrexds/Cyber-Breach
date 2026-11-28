console.log("CYBER//BREACH SYSTEM INITIALIZED");

//registration elements
const registrationScreen = document.getElementById("registration-screen");
const playerNameInput = document.getElementById("player-name-input");
const registerButton = document.getElementById("register-btn");
const gameDashboard = document.getElementById("game-dashboard");
const terminal = document.getElementById("terminal-output");

//player data
let playerName="";

//hide the game dashboard
gameDashboard.style.display="none";

//registration event
registerButton.addEventListener("click", function(){
    playerName=playerNameInput.value.trim();
    if(playerName===""){
        alert("ERROR: USERNAME REQUIRED");
        return;
    }
    registrationScreen.style.display="none";
    gameDashboard.style.display="block";

    terminal.replaceChildren();
    
    const messages = [
        "> CONNECTION ESTABLISHED",
        `> WELCOME, ${playerName}`,
        "> PLAYER PROFILE CREATED",
        "> WAITING FOR MISSION COMMAND..."
    ];

    messages.forEach(function(message) {
        const paragraph = document.createElement("p");
        paragraph.textContent = message;
        terminal.appendChild(paragraph);
    });
});
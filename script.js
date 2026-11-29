console.log("CYBER//BREACH SYSTEM INITIALIZED");

//registration elements
const registrationScreen = document.getElementById("registration-screen");
const playerNameInput = document.getElementById("player-name-input");
const registerButton = document.getElementById("register-btn");
//game dashboard
const gameDashboard = document.getElementById("game-dashboard");
const terminal = document.getElementById("terminal-output");
const dashboardPlayerName = document.getElementById("dashboard-player-name");
const accessMissionButton = document.getElementById("access-mission-btn");

//player data
let playerName="";

//hide the game dashboard initially
gameDashboard.style.display="none";

//registration event
registerButton.addEventListener("click", function(){
    playerName=playerNameInput.value.trim();
    if(playerName===""){
        alert("ERROR: USERNAME REQUIRED");
        return;
    }
    dashboardPlayerName.textContent=playerName;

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

//missions screen
const missionScreen = document.getElementById("mission-screen");

//hide the mission-screen intitially
missionScreen.style.display ="none";
// MISSION SELECTION ELEMENTS
const selectMission1 = document.getElementById("select-mission-1");
const selectMission2 = document.getElementById("select-mission-2");

//opening the mission-dashboard-screen
accessMissionButton.addEventListener("click",function(){
    gameDashboard.style.display="none";
    missionScreen.style.display="block";
});



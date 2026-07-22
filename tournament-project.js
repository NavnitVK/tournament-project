const players = [];
let round1 = [];  
let round2 = [];  
let finalRound = [];    

const rounds = {
    1: round1,
    2: round2,
    3: finalRound
};
//Test
const bracketSizeSelect = document.getElementById('bracketSizeSelect');

const resetTournament = document.getElementById("resetTournament");

const playerSlots = document.querySelectorAll(".player-slot");

const buttons = document.querySelectorAll(".winnerButton");

//Removed select element event listener temorarily to just display the finished project.
  

/*bracketSizeSelect.addEventListener('change', (event) => {
    generateBracket.innerHTML = '';
      //Get the currently selected value
      const selectedSize = bracketSizeSelect.value;
    

if (selectedSize === '8') {
    generateBracket.innerHTML += `
    <form action="">
      <input type="text" oninput="this.value = this.value.toUpperCase()" id="playerInput"><button id="addPlayer">submit</button>
      <div id="contenderList" class="contender-list"></div>
    </form>
    
    `;*/


contenderList.addEventListener("click", (event) => {

    if (event.target.classList.contains("delete")) {

        const index = Number(event.target.dataset.index);

        players.splice(index, 1);

        displayContenders();

    }


    if (event.target.classList.contains("edit")) {

        const index = Number(event.target.dataset.index);

        const newName = prompt("Enter new player name").toUpperCase();

        if (newName === null || newName.trim() === "") {
            return;
        }

        players[index].name = newName.trim();

        displayContenders();

    }

});



resetTournament.addEventListener("click", () => {

players.length = 0;

round1.length = 0;

round2.length = 0;

finalRound.length = 0

contenderList.innerHTML = "";



playerSlots.forEach(slot => {

    slot.textContent = "";

});



buttons.forEach(button => {

    
    button.disabled = false;

});

playerSlots.forEach(slot => {
    slot.textContent = "";
    slot.classList.remove("winner");

document.getElementById("champion").textContent = "";

});

});
  

  function displayContenders() {
    
    const contenderList = document.getElementById("contenderList");

    contenderList.innerHTML = "";
    
    players.forEach((player, index) => {
    contenderList.innerHTML += `
        <p>
            ${player.name}
            <button class="edit" data-index="${index}">Edit</button>
            <button class="delete"data-index="${index}">Delete</button>
        </p>`;
    });

    if (players.length === 8) {

    contenderList.innerHTML += `
    <button id="createTournament">
        Create Tournament
    </button>
`;

const createTournament = document.getElementById("createTournament");

    createTournament.addEventListener("click", (event) => {

        event.preventDefault();
      

        round1 = createRound(players);

        displayRound1();
 
    });

    }

}


  addPlayer.addEventListener('click', (event) => {
    event.preventDefault(); //Stop the page from refreshing



const playerName = playerInput.value;

    if (playerName === "") {
      alert("Enter a player name.");
     return;
    }

    players.push ({
      name: playerName
    });

    displayContenders();




    playerInput.value = "";
    playerInput.focus();

  
    
  });

  function createRound(players) {

    const round = [];

    for (let i = 0; i < players.length; i += 2) {

        round.push({
            player1: players[i],
            player2: players[i + 1],
            winner: null
        });

  } 
  return round;

};

function displayRound1() {

    document.getElementById("match1Player1").textContent =
        round1[0].player1.name;

    document.getElementById("match1Player2").textContent =
        round1[0].player2.name;

    document.getElementById("match2Player1").textContent =
        round1[1].player1.name;

    document.getElementById("match2Player2").textContent =
        round1[1].player2.name;

    document.getElementById("match3Player1").textContent =
        round1[2].player1.name;

    document.getElementById("match3Player2").textContent =
        round1[2].player2.name;

    document.getElementById("match4Player1").textContent =
        round1[3].player1.name;

    document.getElementById("match4Player2").textContent =
        round1[3].player2.name;

}

document.addEventListener("click", (event) => {
  if (event.target.classList.contains("winnerButton")) {

    handleWinnerClick(event);
    
}


});


function checkRoundComplete(round) {

  return round.every(match => match.winner !== null);

}


function createNextRound(previousRound) {

    const nextRound = [];

    for (let i = 0; i < previousRound.length; i += 2) {

        nextRound.push({
            player1: previousRound[i].winner,
            player2: previousRound[i + 1].winner,
            winner: null
        });

      }
       return nextRound;

}

/*function displayRound2() {

    document.getElementById("match5Player1").textContent =
        round2[0].player1.name;

    document.getElementById("match5Player2").textContent =
        round2[0].player2.name;

    document.getElementById("match6Player1").textContent =
        round2[1].player1.name;

    document.getElementById("match6Player2").textContent =
        round2[1].player2.name;
  }*/

function displayRound(round, playerElements) {
  let index = 0;

    round.forEach(match => {

        document.getElementById(playerElements[index]).textContent =
           match.player1 ? match.player1.name : "";

        index++;

        document.getElementById(playerElements[index]).textContent =
            match.player2 ? match.player2.name : "";

        index++;

    });

}

function displayChampion() {

    document.getElementById("champion").textContent =
        finalRound[0].winner.name;

}

function displayFinal() {

    document.getElementById("finalPlayer1").textContent =
        finalRound[0].player1.name;

    document.getElementById("finalPlayer2").textContent =
        finalRound[0].player2.name;

}



function highlightWinner(roundNumber, matchIndex, playerNumber) {


 const playerSlot = document.querySelector(
    `.player-slot[data-round="${roundNumber}"][data-match="${matchIndex}"][data-player="${playerNumber}"]`
    );

    if (!playerSlot) {
        return;
    }




  playerSlot.classList.add("winner");

}

function disableWinnerButtons(roundNumber, matchIndex) {

   const buttons = document.querySelectorAll(
        `.winnerButton[data-round="${roundNumber}"][data-match="${matchIndex}"]`);        

         buttons.forEach(button => {

        button.disabled = true;

  });


}
function handleWinnerClick(event) {
  
    const matchIndex = event.target.dataset.match;
    const playerNumber = event.target.dataset.player;
    const roundNumber = event.target.dataset.round;

    let currentRound;


  

    if (roundNumber === "1") {
        currentRound = round1;
    }
    
    if (roundNumber === "2") {
        currentRound = round2;
    }

    if (roundNumber === "3") {
      currentRound = finalRound;
    }

    if (currentRound[matchIndex].winner !== null) {

    return;

    }

/*if (playerNumber === "1") {

    currentRound[matchIndex].winner =
        currentRound[matchIndex].player1;

      highlightWinner(roundNumber, matchIndex, playerNumber);

      disableWinnerButtons(roundNumber, matchIndex);


  }


  if (playerNumber === "2") {

    currentRound[matchIndex].winner =
        currentRound[matchIndex].player2;

    highlightWinner(roundNumber, matchIndex, playerNumber);

    disableWinnerButtons(roundNumber, matchIndex);
}
*/

const match = currentRound[Number(matchIndex)];

match.winner = match["player" + playerNumber];

highlightWinner(roundNumber, matchIndex, playerNumber);

disableWinnerButtons(roundNumber, matchIndex);

advanceTournament(roundNumber, currentRound);

/*if (roundNumber === "1" && checkRoundComplete(round1)) {

  round2 = createNextRound(round1);

  displayRound2();



  }
if (roundNumber === "2" && checkRoundComplete(round2)) {

    finalRound = createNextRound(round2);

     displayFinal();

   

}

if (roundNumber === "3" && checkRoundComplete(finalRound)) {

    displayChampion();

}*/
}

function advanceTournament(roundNumber, currentRound) {

if (roundNumber === "1" && checkRoundComplete(currentRound)) {

    round2 = createNextRound(currentRound);

    rounds[2] = round2;

   displayRound(round2, [
    "match5Player1",
    "match5Player2",
    "match6Player1",
    "match6Player2"
]);

}


if (roundNumber === "2" && checkRoundComplete(currentRound)) {

    finalRound = createNextRound(currentRound);
    rounds[3] = finalRound;

    displayRound(finalRound, [
    "finalPlayer1",
    "finalPlayer2"
]);

}


if (roundNumber === "3" && checkRoundComplete(currentRound)) {

    displayChampion();

}

}

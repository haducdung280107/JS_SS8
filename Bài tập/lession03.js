const players =[
    "Messi - Forward",
    "Ronaldo - Forward",
    "Neymar - Forward",
    "De bruyne - Midfielder",
    "Kante - Midfielder",
    "Van dijk - Defender",
    "Aliss - Goalkeeper",
];
function filterPlayersByPosition(position ,array){
    return array.filter((playerString) => {
        const parts = playerString.split(" - ");
        const playerPosition = parts[1];
        return playerPosition === position;
  }); 
}
console.log(filterPlayersByPosition("Midfielder", players));
console.log(filterPlayersByPosition("Forward", players));
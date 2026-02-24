const players =[
    "Messi - Forward - 25",
    "Ronaldo - Forward - 30",
    "Neymar - Forward - 18",
    "De bruyne - Midfielder - 8",
    "Kante - Midfielder - 2",
    "Van dijk - Defender - 5",
    "Aliss - Goalkeeper - 0",
];
function getReversedNames(array){
    const namesOnly = array.map((playerString) => {
    const parts = playerString.split(" - ");
    return parts[0];
    });
    const playersreversed =[...namesOnly].reverse();
    return playersreversed;
}
console.log(getReversedNames(players));
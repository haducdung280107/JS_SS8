const playerNames =[
    "Messi",
    "ronaldo",
    "Neymar",
    "De Bruyne",
    "Kante",
    "Van Dijk",
    "Alisson",
];
const getUpperNames= playerNames.map (function(element){
    return element.toUpperCase();
});
console.log(getUpperNames);
const players = [
    "Messi - Forward - 25 - 15",
    "Ronaldo - Forward - 30 - 10",
    "Neymar - Forward - 18 - 20",
    "De Bruyne - Midfielder - 8 - 25",
    "Kante - Midfielder - 2 - 5",
    "Van Dijk - Defender - 5 - 3",
    "Alisson - Goalkeeper - 0 - 1",
];
function reportTopPerformers(minPerformance, playersArray) {
    const totalPerformance = playersArray.map((player) => {
            const [name, position, goals, assists] = player.split(" - ");
            return {
                name: name,
                performance: Number(goals) + Number(assists)
            };
        })
        .filter((player) => player.performance >= minPerformance)
        .map((player) => {
            console.log(`${player.name}: ${player.performance}`);
            return player.performance;
        })
        .reduce((sum, current) => sum + current, 0);

    console.log(`Tổng hiệu suất: ${totalPerformance}`);
    return totalPerformance;
}

reportTopPerformers(30, players);
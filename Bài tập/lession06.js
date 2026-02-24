const players = [
    "Messi - Forward - 25 - 15 - 34",
    "Ronaldo - Forward - 30 - 10 - 38",
    "Neymar - Forward - 18 - 20 - 32",
    "De Bruyne - Midfielder - 8 - 25 - 35",
    "Kante - Midfielder - 2 - 5 - 36",
    "Van Dijk - Defender - 5 - 3 - 33",
    "Alisson - Goalkeeper - 0 - 1 - 37",
];

function reportByPosition(playersArray) {
    const minGoals = 5;
    const processedPlayers = playersArray
        .map(item => {
            const parts = item.split(" - ");
            return {
                name: parts[0],
                pos: parts[1],
                g: Number(parts[2]),
                a: Number(parts[3]),
                m: Number(parts[4])
            };
        })
        .filter(p => p.g >= minGoals);
    const positions = [...new Set(processedPlayers.map(p => p.pos))];

    console.log("BÁO CÁO HIỆU SUẤT THEO VỊ TRÍ");
    positions.map(currentPos => {
        const group = processedPlayers.filter(p => p.pos === currentPos);
        
        const count = group.length;
        const totalG = group.reduce((sum, p) => sum + p.g, 0);
        const totalA = group.reduce((sum, p) => sum + p.a, 0);
        const totalM = group.reduce((sum, p) => sum + p.m, 0);
        const avg = ((totalG + totalA) / totalM).toFixed(2);

        console.log(`${currentPos}:`);
        console.log(`- Số cầu thủ: ${count}`);
        console.log(`- Tổng bàn thắng: ${totalG}`);
        console.log(`- Tổng kiến tạo: ${totalA}`);
        console.log(`- Tổng số trận: ${totalM}`);
        console.log(`- Trung bình hiệu suất/trận: ${avg}`);
        console.log("");
    });
    const teamTotalGoals = processedPlayers.reduce((sum, p) => sum + p.g, 0);
    console.log("-----------------------");
    console.log(`Tổng bàn thắng toàn đội : ${teamTotalGoals}`);
}

reportByPosition(players);
const squad = [
    ["Nguyen Van A", 10, "FW"],
    ["Tran Van B", 5, "MF"],
    ["Le Van C", 2, "DF"],
    ["Pham Van D", 12, "FW"],
    ["Hoang Van E", 0, "GK"],
    ["Dang Van F", 7, "MF"]
];

let choose;
do {
    choose = prompt(`--- QUẢN LÝ ĐỘI BÓNG ---
1. Xem danh sách
2. Tìm kiếm (Find)
3. Lọc vị trí (Filter)
4. Tổng bàn thắng (Reduce)
5. Kiểm tra hiệu suất (Some/Every)
0. Thoát chương trình`);

    switch (Number(choose)) {
        case 1:
            show();
            break;
        case 2:
            searchForPlayer();
            break;
        case 3:
            filterByPosition();
            break;
        case 4:
            totalGoals();
            break;
        case 5:
            checkPerformance();
            break;
        case 0:
            console.log("Thoát chương trình");
            break;
        default:
            console.log("Lựa chọn không hợp lệ!");
            break;
    }
} while (choose != 0);

function show() {
    console.log("--- DANH SÁCH ĐỘI BÓNG ---");
    squad.forEach((player) => {
        console.log(`${player[0]} (${player[2]}): ${player[1]} bàn thắng`);
    });
}

function searchForPlayer() {
    let nameSearch = prompt("Nhập tên cầu thủ cần tìm:");
    let result = squad.find((player) => 
        player[0].toLowerCase().includes(nameSearch.toLowerCase())
    );

    if (result) {
        console.log(`=> TÌM THẤY: ${result[0]} - Vị trí: ${result[2]} - Bàn thắng: ${result[1]}`);
    } else {
        console.log("=> LỖI: Không tìm thấy cầu thủ này!");
    }
}

function filterByPosition() {
    let posSearch = prompt("Nhập vị trí muốn lọc (FW/MF/DF/GK):").toUpperCase();
    let results = squad.filter((player) => player[2] === posSearch);

    console.log(`=> KẾT QUẢ LỌC (${posSearch}):`);
    if (results.length > 0) {
        results.forEach(p => console.log(`- ${p[0]} (${p[1]} bàn)`));
    } else {
        console.log("- Không có cầu thủ nào ở vị trí này.");
    }
}

function totalGoals() {
    let total = squad.reduce((sum, player) => sum + player[1], 0);
    console.log(`=> Tổng số bàn thắng hiện tại là: ${total}`);
}

function checkPerformance() {
    let hasNotScored = squad.some((player) => player[1] === 0);
    if (hasNotScored) {
        console.log("- Có cầu thủ chưa ghi bàn");
    }

    let allScored = squad.every((player) => player[1] > 0);
    if (allScored) {
        console.log("- Tất cả cầu thủ đều đã ghi bàn");
    } else {
        console.log("- Không phải tất cả cầu thủ đều đã ghi bàn");
    }
}
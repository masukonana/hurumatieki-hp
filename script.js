// 時刻表データ
const upTimetable = [[6,[18,42]], [7,[3,16,28,41,53]], [8,[6,19,34,52]], [9,[12,32,52]], [10,[12,32,52]], [11,[12,32,52]], [12,[12,32,52]], [13,[12,32,52]], [14,[12,32,52]], [15,[12,32,52]], [16,[12,32,50]], [17,[5,20,35,50]], [18,[5,20,35,50]], [19,[5,25,45]], [20,[12,32,52]], [21,[12,32,52]], [22,[12,42]], [23,[12,45]], [0,[15]]];
const downTimetable = [[6,[16,43]], [7,[6,18,30,42,55]], [8,[7,21,36,51]], [9,[11,31,51]], [10,[11,31,51]], [11,[11,31,51]], [12,[11,31,51]], [13,[11,31,51]], [14,[11,31,51]], [15,[11,31,51]], [16,[6,21,36,51]], [17,[6,21,36,51]], [18,[6,21,36,51]], [19,[11,31,51]], [20,[11,31,51]], [21,[11,41]], [22,[11,41]], [23,[15,40]], [0,[10]]];

// 1. テーブル作成（一覧用）
function createTable(data, tableId) {
    const table = document.getElementById(tableId);
    table.innerHTML = "<tr><th>時</th><th>分</th></tr>";
    data.forEach(row => {
        const tr = document.createElement("tr");
        const minText = row[1].map(m => m.toString().padStart(2, "0")).join("　");
        tr.innerHTML = `<td>${row[0]}</td><td style="text-align:left; padding-left:15px;">${minText}</td>`;
        table.appendChild(tr);
    });
}

// 2. 「次の電車」を計算して自動表示
function updateNextTrain() {
    const now = new Date();
    const nowTotal = now.getHours() * 60 + now.getMinutes();
    
    function findNext(data) {
        let allTrains = [];
        data.forEach(row => {
            const h = row[0];
            row[1].forEach(m => {
                if (typeof m === 'number') {
                    const total = (h === 0 ? 24 : h) * 60 + m;
                    allTrains.push({ h, m, total });
                }
            });
        });
        let next = allTrains.find(t => t.total > nowTotal);
        if (!next) next = allTrains[0];
        return `${next.h}:${next.m.toString().padStart(2, '0')}`;
    }

    document.getElementById('nextUpTime').innerText = findNext(upTimetable);
    document.getElementById('nextDownTime').innerText = findNext(downTimetable);
}

// 3. 一覧の開閉
function toggleAccordion(id) {
    const content = document.getElementById(id);
    content.classList.toggle('open');
    const arrow = content.previousElementSibling.querySelector('span');
    arrow.innerText = content.classList.contains('open') ? '▲' : '▼';
}

// 初期実行
createTable(upTimetable, "upTable");
createTable(downTimetable, "downTable");
updateNextTrain();

// 1分ごとに表示を自動で更新
setInterval(updateNextTrain, 60000);
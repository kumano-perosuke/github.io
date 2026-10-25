function updateDate() {
    const now = new Date();
    const year = String(now.getFullYear()).padStart(2, '0');
    const month = String(now.getMonth () + 1).padStart(2, '0');
    const date  = String(now.getDate()).padStart(2, '0');
    const days = ['日', '月', '火', '水', '木', '金', '土'];
    document.getElementById('realtime-date').textContent = year + "年" + month + "月" + date + "日" + "（" + days[now.getDay()] + '）\n';
}
function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    document.getElementById('realtime-clock').textContent = `${hours}:${minutes}:${seconds}`;
}
updateDate();
setInterval(updateClock, 1000);
updateClock(); // 初回表示
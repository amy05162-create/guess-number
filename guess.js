let answer = Math.floor(Math.random() * 100) + 1;
let count = 0;

function guessNumber() {
    const input = document.getElementById("guessInput");
    const result = document.getElementById("result");
    const value = Number(input.value);

    count++;

    if (!value || value < 1 || value > 100) {
        result.textContent = "請輸入 1~100 的數字";
        return;
    }

    if (value > answer) {
        result.textContent = "太大了！";
    } else if (value < answer) {
        result.textContent = "太小了！";
    } else {
        result.textContent = `🎉 猜對了！答案是 ${answer}，你猜了 ${count} 次`;
    }

    input.value = "";
}
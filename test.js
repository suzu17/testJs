let hoge
function janken() {
    hoge = Math.floor(Math.random() * 3) + 1;
}

const btngu = document.getElementById("gu");
const btnchoki = document.getElementById("choki");
const btnpa = document.getElementById("pa");

btngu.addEventListener("click", () => {
    janken();
    if ( hoge == 1 ) {
        alert("あいこだね。もう一回勝負だ！")
    } else if (hoge == 2) {
        alert("わー僕の負け～")
    } else {
        alert("わーいっ僕の勝ち～")
    }
})

btnchoki.addEventListener("click", () => {
    janken();
    if ( hoge == 2 ) {
        alert("あいこだね。もう一回勝負だ！")
    } else if (hoge == 3) {
        alert("わー僕の負け～")
    } else {
        alert("わーいっ僕の勝ち～")
    }
})

btnpa.addEventListener("click", () => {
    janken();
    if ( hoge == 3 ) {
        alert("あいこだね。もう一回勝負だ！")
    } else if (hoge == 1) {
        alert("わー僕の負け～💦")
    } else {
        alert("わーいっ僕の勝ち～")
    }
})

// btnpa.style.width = "150px";
// btnpa.style.height = "150px";
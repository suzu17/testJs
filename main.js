document.getElementById("misuzu").textContent = "name"

const name = "Alice";
let age;
let isStudent = true;

age = 25;

console.log(name, age, isStudent);

// テンプレートリテラル
const user = "Bob";
console.log(`Hello, ${user}! Welcome!`);

const score = 78;

if ( score >=80 ) {
    console.log("Good!")
} else if ( score >= 60 ) {
    console.log("OK")
} else {
    console.log("Bad...")
}

// Switch文
const day = 3;
switch (day) {
    case 1:
        console.log("switch文：Mon");
        break;
    case 2:
        console.log("witch文：Tue");
        break;
    case 3:
        console.log("switch文：Wed");
        break;
    default:
        console.log("switch文：Other day");
}

// for文
for ( let i = 1 ; i <=5 ; i++ ) {
    console.log(`for文：${i}`);
}

// while文
let n = 3;
while (n > 0) {
    console.log(`while文${n}`);
    n--;
}

function add(a, b) {
    return a + b;
}
console.log(`関数${add(3,5)}`);

// アロー関数
const multiply = (a,b) => a * b;
    console.log(`アロー関数：${multiply(2,6)}`);

const nums = [1,2,3];
nums.forEach(n => console.log(`forEach：${n * 2}`))
const doubled = nums.map(n => n * 2);
console.log(`map${doubled}`)
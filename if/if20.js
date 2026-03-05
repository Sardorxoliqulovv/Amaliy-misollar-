let n = Number(prompt("Son kiriting"));

let a = Math.floor(n / 10000);
let b = Math.floor(n / 1000) % 10;
let c = Math.floor(n / 100) % 10;
let d = Math.floor(n / 10) % 10;
let e = n % 10;
let max = a;
let index = 1;
if (b > max) {
    max = b;
    index = 2;
}
if (c > max) {
    max = c;
    index = 3;
}
if (d > max) {
    max = d;
    index = 4;
}
if (e > max) {
    max = e;
    index = 5;
}
console.log("Max:", max);
console.log("Index:", index);
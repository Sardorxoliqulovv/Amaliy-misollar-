let a = 25;
let b = 32;
let c = 21;
let max = a;
if(b > max) {
    max = b;
} else if(c > max) {
    max = c;
} else {
    max = a;
}
console.log(max);
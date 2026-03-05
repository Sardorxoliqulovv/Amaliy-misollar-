let a = -7;
let s;
if (a > 0 && a % 2 !== 0) {
  s = "musbat toq son";
} else if (a > 0 && a % 2 === 0) {
  s = "musbat juft son";
} else if (a < 0 && a % 2 !== 0) {
  s = "manfiy toq son";
} else if (a < 0 && a % 2 === 0) {
  s = "manfiy juft son";
} else {
  s = `son ${a} ga teng`;
}
console.log(s);
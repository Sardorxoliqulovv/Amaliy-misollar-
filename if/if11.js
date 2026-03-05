let a = 245;
let s;
if (a > 9 && a < 100 && a % 2 !== 0) {
  s = "Ikki xonali toq son";
} else if (a > 9 && a < 100 && a % 2 === 0) {
  s = "Ikki xonali juft son";
} else if (a > 99 && a < 999 && a % 2 !== 0) {
  s = "Uch xonali toq son";
} else if (a > 99 && a < 999 && a % 2 === 0) {
  s = "Uch xonali juft son";
}
console.log(s);
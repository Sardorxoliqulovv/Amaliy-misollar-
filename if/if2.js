let a = 50;
let b = 89;
let c = 1;
if(a < b && b < c) {
  console.log(b);
} else if(b < a && a < c) {
  console.log(a);
} else if(c < a && c < b) {
  console.log(c)
}
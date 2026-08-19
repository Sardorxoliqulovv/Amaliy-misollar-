let x = [-3, -4, 5];
let k = ('All negative');
for(let i = 0; i < x.length; i++) {
  if(x[i] > 0) {
    k = ('At least one non-negative')
  }
}
console.log(k);
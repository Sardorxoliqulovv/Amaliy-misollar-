let x = [1,0,7];
let k = ('All positive');
for (let i = 0; i < x.length; i++) {
  if(x[i] <= 0) {
    k = ('At least one non-positive')
  }
}
console.log(k)
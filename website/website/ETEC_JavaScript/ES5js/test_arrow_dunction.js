// Noaml Function
function sum() {
  console.log(10 + 5);
  console.log("Hello Node.js");
}
sum();
// arrow function
const sub=()=>{
  console.log("sub=",10-5);
}
sub();

const product=(a,b)=>{
  console.log("product",a*b);

}
product(5,2);
// return function
const device=()=>{
  return (10/2);
}
console.log("device=",device());
const device1=(x,y)=>{
  return (x/y);
}
console.log("device1=",device1(9,3));;

// find
let arrayvalue=[12,22,2,33,2,4,99];
// Find first number less than 20
let findArr=arrayvalue.find(num=>num<20);
console.log(findArr);
let findrrIndex = arrayvalue.findIndex(n => n < 12);
console.log(findrrIndex); 
let Name=["dara","hi","doma"];
let findname=Name.find(name=>name=="hi")
console.log(findname);
// push 
let x=[12,33,11,4,4,5,3,4,3,3,2,10191929292,1111];
let result=x.push(100);
console.log(result);
console.log(x);

let coffe=["Ice latte","Matcha","Hot latte"];
coffe.push("Milk Tea");
console.log(coffe);
// pop
x.pop();
console.log(x);

// shift
coffe.shift();
console.log(coffe);

// unshift
coffe.unshift("HI");
console.log(coffe);

// the opposite shift is unshift
// the opposite pop is push

// include
console.log(x.includes(12));
console.log(coffe.includes("HI"));

// indexOf
console.log(x.indexOf(1111));
console.log(coffe.indexOf("Matcha"));


let z = [12, 445, 32, 51, 0, 1, 4];
z.sort();
console.log(z); // [0, 1, 12, 32, 4, 445, 51]

let y=[12,445,32,51,0,1,4];
y.sort((a, b) => a - b);
console.log(y);

// slice
let fruits = ["Apple", "Banana", "Mango", "Cherry", "Grape"];
//  index:      0         1         2        3         4

let hi=fruits.slice(1, 3);  // ["Banana", "Mango"]   ← index 1 & 2 (3 excluded)
console.log(hi);

// Reuseable code with specific responsibility
// Example : we want a piece of code that performs calculation with

function do_something() {
  console.log("Hello world");
  console.log("សួស្តីពិភពលោក");
  console.log("Xin chào thế giới");
}
// To use Function , we need to make function call

// EX: f(x)= x + 4 ; now x is parameter
// 4 type of Function : No parameter ;with parameter ;return value ;parameter + return

// // 1. No parameter
// function hello(){
//     console.log("Hello")
// }

// // 2. With parameter
// function hello_name(name){
//     console.log(name)
// }

// // 3. Return value
// function get_number(){
//     return 10
// }

// // 4. Parameter + return
// function add(x,y){
//     return x + y
// }

do_something(false);
// do_something(4)          // Number
// do_something("Hello")    // String
// do_something(false)      // Boolean
// do_something([1,2,3])    // Array
do_something("hihhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh"); //is nothing
//is allowed in JavaScript, but "hih" will be ignored because your function has no parameter.
console.log("=============================");

// 4 type of Function : hve  parameter
function do_something_with_parameter(x) {
  console.log("Hello world", x);
  console.log("សួស្តីពិភពលោក", x);
  console.log("Xin chào thế giới", x);
  return "hola" + x; // when do something done it show something in this ""
}

const a = do_something_with_parameter(false);
console.log(a);

console.log("=============================");
do_something_with_parameter(4);
console.log("=============================");
do_something_with_parameter("hihhhhhhhhhhhhhh");
console.log("=============================");
do_something_with_parameter(4); // Number
console.log("=============================");
do_something_with_parameter("Hello"); // String
console.log("=============================");
do_something_with_parameter(false); // Boolean
console.log("=============================");
do_something_with_parameter([1, 2, 3]); // Array

// one way not return
function hi(x, y) {
  console.log(x + y);
  // return x+y;
}
const r = hi(5, 7);
// console.log(r)

//and one way use return // this 3 type of function : return value
function he(x, y) {
  return x + y;
}
const re = he(9, 1);
console.log(re);

// from addition.js use module.exports
const { addition, substract } = require("./addition");
const something = addition(4, 5);
console.log(something);
console.log(substract(10, 3)); // 7


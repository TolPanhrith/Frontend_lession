// function has 4 type :

// no parameter
function hi() {
  console.log("hello world");
  console.log("Im Panharith");
  console.log("20 years old");
}
hi();

console.log("==========================");

// has parameter
function he(y) {
  console.log("hello world", y);
  console.log("Im Panharith", y);
  console.log("20 years old", y);
}
he(8); // number
he(true); // boolean
he("hhh 222"); // Strinng
he([1, 2, 3, 4, "hhh", "dddd"]); // array

function calculation(x, y) {
  console.log(x + y);
}
const r = calculation(7, 3);
//But if you do:console.log(r) ->undefined
//because the function does not return anything.
// console.log(r)

// has return value
// 1. Returns a greeting string
function getGreeting() {
    return "Hello, World!";
}
const msg = getGreeting();
console.log(msg); // "Hello, World!"

// 2. Returns current date
function gettoday(){
    return new Date();
}
const today = gettoday()
console.log(today)

// 3. Returns a random number
function getRandom(){
    return Math.random();
}
const num = getRandom();
console.log(num)



//4 array
function getArray() {
    return [1, 2, 3, 4];
}
const a = getArray();

console.log(a);

//5 Return object
function getuser() {
    return {
        name: "Panhsrith",
        age: 20,
    };
}
console.log(getuser());

// 6  Returns a fixed calculation
function getPiSquared() {
  return Math.PI * Math.PI; // 3.141592653589793 * 3.141592653589793
}
console.log(getPiSquared()); // 9.8696...

// 7. Returns an object
function getUser() {
    return {
        name: "Alice",
        age: 25
    };
}
const user = getUser();
console.log(user.name); // "Alice"


// 8. Returns an array
function getColors() {
    return ["red", "green", "blue"];
}
const colors = getColors();
console.log(colors[0]); // index 0 is "red"



// has parameter + return 

// 1
function calculator(x, y) {
    return x + y;
}
const re = calculator(5, 9);
console.log(re);


//2 string
function say(name) {
    return "hello " + name;
}
const s = say("Panahrith");
console.log(s);

//3 boolean
function adult(age) {
    return age >= 18;
}
console.log(adult(20));







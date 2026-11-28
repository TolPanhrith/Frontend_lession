// Data number ,string 
const num = 25 
const txt = "Hello"
// Boolean = true or false
const a = true 
const b = 1
// true = 1,23,4,5,6,7,4
// false = -2,-3,-9,-19
console.log(num,txt,a)

const health = 200
const health2 =200
const health3 =45
//  Comparation Operater has < , > , <= , >= , == ,!=
 console.log(health > health2);
if (health != health2){
    console.log("Always true")
}else{
    console.log("other condition")
}
// console.log("Main Execution")

if (health3 >= 80 ){
    console.log("80% health")
}else if (health3 >= 50){
    console.log("Below 50% health")
}else {
    console.log("help me")
}
// Nested IF-Else 

console.log("=========================");
// Logical Operator
const z = true
const y = false 
const  x = !z

console.log( 1, z && y)  // AND
console.log(2,z || y ) // OR
console.log(3,z != y) // not equal value 
console.log(4,z != z) // not equal value 
console.log(5,z == y) // equal value
console.log(6,z == z) // equal value
console.log(7,x) // ! Opposite
console.log(8,z && x) // use !

// z without else to use !z
if (!z){
    console.log("9 No care")}
// }else {
//     console.log("Doing main task")
// }

// x 
 if (x){
    console.log("10 No care")
}else {
    console.log("10 Doing main task")
}
// more way without if else in javascript
console.log(z ? "11 No care" : "11 Doing main task");

const err =true
console.log(12,!err)
if (!!err){
    console.log("12 fixing in background")
}else{
    console.log("12 Doing main task when no error")
}

// what does it mean to be error 

// if error use try catch
// try{
//     Promise
// } catch{

// }

console.log("=========================")
// typeof()
console.log("++++++   check datatype :")
console.log(typeof(err))
console.log(typeof(x))
console.log(typeof(z))
console.log(typeof(y))
console.log(typeof(num))
console.log(typeof(health))
console.log(typeof(txt))

console.log("=================")


// let num1 = "3333333" // string when use ""
let num1 = 333333333333333333333333333333333364646466464737383 // number
let num2 = 3333.33333333333333333333333333333364646466464737383 // number

// in javascript has limit number 
console.log(num1)
console.log(num2)
console.log("=================")

console.log(typeof(num1))
if(typeof(num1)== ""){ //use "" as​​ Representative string  or use "hi" it also string
    console.log("num1 is number")
}else{
    console.log("num1 is string")
}

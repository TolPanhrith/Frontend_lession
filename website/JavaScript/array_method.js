// Advanced JavaScript
// Array Method 
// Method ,Function , Routine ,Subroutine 

let salary = [23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35];

let salary2 = [ 29, 30, 31, 32, 33, 34, 35,111,333,222];

let salary3 = [ 29,999,999,99999];
// Delete the last element  ( 35 )
salary.pop()

// Advanced Array Method

// toString - Convert all element to strrings separated by ,

//join 
// join - join all elements by a specific separator EX  ;
// 23 ; 24 ; 25 ; 26 ; 27 ; 28 ; 29 ; 30 ; 31 ; 32 ; 33 ; 34
console.log(salary.join(" "))
console.log(salary.join(" . "))
console.log(salary.join(" ; "))

// delete first element ( 23 )
salary.shift ()

// Insert Add the front (12,77,"hhi")
salary.unshift(12,77,"hhi")


console.log(salary)
// Accessing element salary[0]-
console.log(salary.at(0))
// Combining array - Merging array by : concat
const new_salary = salary.concat(salary2)
const new_salary2 = salary.concat(salary2,salary3)
console.log(new_salary.toString())
console.log(new_salary.length)
console.log("======================================")
// copywithin dont has stop
// new_salary.copyWithin(3,0,1)






// copyWtihin has stop
// array.copyWithin(target, start, end);
// target = 3 → paste at index 3
// start = 0 → copy starting from index 0
// end = 1 → stop before index 1
new_salary.copyWithin(3,0,1)
// mean replace or instead 24 (index 3) by 12(index 0) and stop at index 1 

console.log(new_salary2.toString())
console.log("======================================")
console.log(salary.toString())
console.log("======================================")
console.log(new_salary.toString())
console.log(new_salary.length)


console.log("======================================")
// loop inside array
function processArray(element) {
  console.log(element);
} 
new_salary.forEach(processArray);


console.log("======================================")
// loop inside array
let sum=0 ;
function sumArray(num) {
    sum += num ;
} 
salary3.forEach(sumArray);
console.log(sum);


// loop inside array
// console.log("======================================")
// salary2.forEach(function (loop){
//     console.log(loop);
// })


console.log("======================================")

// arrow function
// const array = (ele) =>{
    //     console.log(ele)
// }
// salary2.forEach(array)


// arrow function 2
// it very common syntax nad use in realy
salary2.forEach((ele) =>{
    console.log(ele)
})

// console.log("======================================")
// salary2.forEach((ele,index) => {
//   console.log(`Index : ${index} -value : ${ele}`);
// });

// or syntax +
// console.log("======================================")
// salary2.forEach((ele,index) => {
//   console.log("Index : "+index+"-value : "+ele);
// });

console.log("======================================");
// salary2.forEach((ele, index, arr) => {
//   console.log(`Index : ${index} -value : ${ele}`);
//   console.log(arr.join('-'))
// });

console.log("======================================");
// loop in array
function call(ele,index,arr){
  console.log(`element : ${ele} index :${index}`);  // element , index in this just a text
  console.log(arr)
  console.log(arr.toString())
  console.log("======================================");
}
salary3.forEach(call)

// allow function | () => {}
  
  
  
  
  
  
  // call function 
  const  callB = function(hi){
    console.log(`hi = ${hi}`)
    console.log("hi = "+hi)
  } 
  callB(12345)
  // dont has sort()
  console.log(new_salary.join('-'))
  
  //  has sort()
  new_salary.sort()
  console.log(new_salary.join('-'))
  
  
  

  console.log("======================================");

  // short a Arrow Function
const greet = (name) => "Hello wertyuiopxcvbnm        " + name ;
// console.log(greet())
console.log(greet("hhooolaaaa"))




// The most common ones you'll see in modern Vue.js and React code are:

// function test() {}

// const test = function() {}

// const test = () => {}

// const test = async () => {}

// () => {}

// (item) => item.name

// (items) => {
//     console.log(items)
// }
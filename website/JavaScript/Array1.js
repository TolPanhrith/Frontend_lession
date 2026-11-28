let motor = ["click","ADV","icon","wave","dream"]
console.log("================================")
console.log(motor)
console.log("================================")

// find index element
const index = motor.indexOf("wave")
console.log(index)
console.log("================================")

// motor.splice(3,1)
// console.log(motor) //delete wave

let index_to_delete=2
const new_motor = motor.slice(0, index_to_delete)
const new_motor_2 = motor.slice(index_to_delete + 1)
console.log(new_motor)
console.log(new_motor_2)

console.log("================================")

// concat = Combines two or more arrays
motor = new_motor.concat(new_motor_2)
console.log(motor)

console.log("================================")

let salary = [23,24,25,26,27,28,29,30,31,32,33,34,35]
// if you multiple start with Total = 0, then:0 * anything = 0 → you will always get 0
let Total=1
for (let i=0 ; i<salary.length;i++){
    Total*=salary[i];
    // or  
    // Total = Total + salary[i]
} 
console.log("Total =",Total,"$")

console.log("================================")


// one more way for multiple
let total = 1;

for (let value of salary) {
    total *= value;
}

console.log("Total =", total, "$");
console.log("================================")

// note : a = a + 1 = a++
let sum=0
for (let i=0 ; i<salary.length;i++){
    sum+=salary[i];
    // or  
    // sum = sum + salary[i]
} 
console.log("sum =",sum,"$")

console.log("================================")

let a = 5;
// for (initialization ; condition ; increment)
for (let i=0; i<salary.length;i++){
    // console.log(i+1,"hello") // number and stirng 
    // one way but the same
    console.log (`${i+1} hello`) // is string
}



// Array objecct 

const me = [
  { school: "RUPP", year: 2026 },
  { internship: "job", year: 2027 },
]
console.log(me[0]);
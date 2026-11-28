console.log("hi array");

// not use
// const my_money_1 = 0
// const my_money_2 = 1.4
// const my_money_3 = 1.6
// const my_money_4 = 1.8
// const my_money_5 = 2
// const my_money_6 = 2.2
// const my_money_7 = 2.4
// const my_money_8 = 2.6
// const my_money_9 = 2.8
// const my_money_10 = 3

// array
// const all_money = my_money_1 + my_money_2 + my_money_3
// console.log(all_money)

let my_money = [0, 1.2, 1.4, 1.6, 1.8, 2];
console.log("===========================push")
my_money.push(90,33,44) // add
console.log(my_money)
console.log(my_money.toString())
console.log(my_money.length)
console.log("=========================== +")
console.log("The 6th index is : " ,my_money[5]+my_money[1])
console.log("===========================pop")
my_money.pop() // delete  
console.log(my_money.toString())
console.log(my_money.length)
console.log("===========================shift")
my_money.shift()
console.log(my_money.toString())
console.log(my_money.length)
console.log("===========================slice")
my_money = my_money.slice(0,6)
console.log(my_money.toString())
console.log(my_money.length)

console.log("===========================slice+push to delete")
my_money = my_money.slice(0,2)
my_money.push(1.8,2,90)
console.log(my_money.toString())
console.log(my_money.length)

console.log("===========================delete the same but use splice")
my_money.splice(3,1)
console.log(my_money.toString());
console.log(my_money.length);




// array = [0, 1.2, 1.4, 1.6, 1.8, 2]
// index = 0 ,1 , 2, 3, 4, 5

console.log("===========================")
//loop
let sum=0
for(i=0;i<my_money.length;i++){
    sum += my_money[i];
}
console.log(sum);
// Loop has:
// 1.for
for (let i=1;i<=5;i++){
    console.log(i);
}
console.log("---------------");
// 2.while
    let i=1;
    while (i<=5){
        console.log(i);
        i++;
    }
console.log("---------------");
// 3.do while
let j = 1;
do {
    console.log(j); // 1. execute first
    j++;            // 2. update variable ⬅️ never forget!
} while (j <= 5);  // 3. then check condition
// Even if condiftion is false,runs once:
 let x=10;
 do{
     console.log("Runs once:",x);
 }while(x<0);
console.log("---------------");
// 4.for in
const person={name:"jonh",age:20,gender:"male"};
let number=[1,2,3,4,5,6,7,8,9];
for (let n in number){
    console.log(n,":",number[n]);
}

let number1=[12,32,4,355];
for(let index in number1){
    console.log(`index${index}:${number1[index]}`);
}

// object
const student = {
  id: 111,
  name: "Dara",
  age: 22,
};

for (let key in student) {
  console.log(`${key}:${student[key]}`); // ✅ "key" — fixed!
}
// 5.for off
console.log("--------------");
let arr=[100,222,333]
for (let a of arr){
    console.log(a)
}
// 6.foreach
console.log("------------------");
let Num=[1,2,3331,2,2,2,2,44];
Num.forEach(value=>console.log(value));


let cars = ["BMW", "BYD","Prouse","hi","kkk",];
cars.forEach(c=>console.log(c));

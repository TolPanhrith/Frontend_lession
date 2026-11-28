//Spread copy
const number=[1,2,3,4,5];
const num=[...number];
console.log(num);


const car = [
  "BMW",
  "Lamborghini",
  "BYD",
  "Toyota",
  "Mercedes-Benz",
  "Ferrari",
  "Porsche",
  "Audi",
  "Ford",
  "Tesla",
  "Honda",
  "Rolls-Royce",
  "Bugatti",
  "McLaren",
  "Chevrolet",
  "Nissan",
  "Hyundai",
  "Volkswagen",
  "Jeep",
  "Maserati",
];

const car1=[...car];
console.log(car1)



// combin
const arr1=[10,2,3,4,1,3,1];
const arr2=[...arr1,3,3,2,1,1,2,2,1,1];
console.log(arr2)

//merge
const num1=[1,1,1,1,13,2,4,1];
const num2=[2,3,1,111,3,34,2,2,2222,33];
const merge=[...num1,...num2];
console.log(merge)

//spread object
const student={
    id:11,
    name:"kkw",
    age:22,
}
const stu={...student};
console.log(stu)
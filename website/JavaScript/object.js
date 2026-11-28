// object In JavaScript, an object is a data structure used to store related data and functionality

// person
// age ,name ,height ,weidht // properties of object 

let car = {};
car.wheels = 4;
car.color = "while";
car.type = "sport";
car.name = "GTR";

const person = {
  age: 24,
  name: "Panharith",
  firstname: "Tol",
  height: 170,
  weight: 62,
  education: [
    { school: "RUPP", year: 2026 },
    { school: "ETEC", year: 2026 },
    { internship: "job", year: 2027 },
  ],
  married: false,
  car: car,
  fullname: function () {
    return this.firstname + " " + this.name;
  },
  
  // edu_backgorund: function (){
  //   // 
    
  //   let all_school = []
  //   for(let edu of  this.education){
  //     if (edu.school){
  //       all_school.push(edu.school);
  //     }if(edu.internship){
  //       all_school.push(edu.internship);
  //     }

  //   }
  //   return all_school.join(", ");
  // }


  //   edu_backgorund: function(){
  //     let all_schools = "";
  //     for (let i =0 ; i< this.education.length;i++){
  //       if (i == this.education.length -1 ){
  //       all_schools= all_schools+this.education[i].school+" , "
  //     }else{
  //       all_schools = all_schools + this.education[i].school;
  //     }
  //   } 
  //   return all_schools;
  // }


  edu_backgorund: function(){
    let all_schools = "";
    for (let i =0 ; i< this.education.length;i++){
      if(this.education[i].school) {
          // if (all_schools == ""){
          //   all_schools += this.education[i].school;
          //  } //else {
          //   all_schools += "," + this.education[i].school;
          // }
      }
          if (all_schools === "") {
            all_schools += this.education[i].school;
          } else {
            all_schools += "," + this.education[i].school;
          }


  } 
  return all_schools;
}
}

person.education.push({school: "japan" , year: 2028})



console.log(person.edu_backgorund()); 
console.log(person.fullname()); 
console.log(person.education[0]); 
console.log(person.education[0].school);
console.log(person.name);
console.log("====================================================")
console.log(person.car);
console.log("====================================================")
console.log(person.married);
console.log(person.education);
// console.log(person.education.toString());  is not
// this convert to JSON 
console.log(JSON.stringify(person))
console.log("====================================================")

console.log(JSON.stringify(person.education));


// 2 ways to access properties 
// object.property
// object.["property"]

console.log(person.age)
console.log(person["age"])



// Delare empty objecct
// let car ={}
// car.wheels=4
// car.color="while"
// car.type="sport"
// car.name="GTR"

delete car.color

console.log(person.car.name)
console.log(car.name)

// if put car in person

// update array in education
person.education[1].year =2026
console.log(person.education)

console.log("====================================================")
// how to add education background in education
// person.education.push({school : "not ",year: 2025 })
// console.log(person.education)

console.log("====================================================")
// how to add in roll 2 and index 1 : use splice(1, 0, item):
person.education.splice(1,0, {school: "not",year: 2025});

console.log(person.education);

// push() = ដាក់ចុងក្រោយ
// unshift() = ដាក់ដំបូង
// splice() = ដាក់ទីតាំងណាក៏បានក្នុង array។

// use splice
// splice(0, 1) → delete first item
// splice(index, 1) → delete specific item by position
// indexOf() → find position first
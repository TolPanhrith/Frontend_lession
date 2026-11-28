const person = {
  name: "Panharith",
  age: 20,
  geander: "male",
  weight: 63,
  education: [
    { school: "RUPP", year: 2026 },
    { school: "ETEC", year: 2027 },
    { internship: "job", year: 2028 },
    { scholarship: "ETEC", year: 2029 },
  ],
  // edu_backgorund : function(){
  //     let all_school ="";
  //     for (let i=0 ;i<this.education.length;i++){
  //         if(this.education[i].school){
  //             if (all_school ===""){
  //                 all_school = all_school + this.education[i].school;
  //              } else {
  //                 all_school += ", " + this.education[i].school;
  //             }
  //         }
  //     }
  //     return all_school;
  // }

  // edu_backgorund : function (){
  //     // practice
  //     // return all school name  separated by ,
  //     // RUPP , ETEC , ETEC , Japan
  //     let all_school=""
  //     for (let i=0;i<this.education.length;i++){
  //         if (i == this.education[i].length) {
  //           all_school = all_school + this.education[i].school
  //         }else{
  //             all_school = all_school + this.education[i].school + ","
  //         }
  //     }
  //     return all_school
  // }

  // edu_backgorund: function(){
  //     let all_school = ""
  //     for (let i=0 ; i< this.education.length;i++){
  //         if (this.education[i].school){
  //             all_school += this.education[i].school + ",";
  //             // if (i == this.education.length - 1) {
  //             //   all_school += this.education[i].school ;
  //             //  }else{
  //             //      all_school += this.education[i].school + ",";
  //             //  }
  //         }
  //     }
  //     return all_school
  // }

  //   edu_backgorund: function(){
  //       let all_school = ""
  //       for (let i=0 ; i< this.education.length;i++){
  //           if (this.education[i].school && this.education[i].year) {
  //             if (i == this.education.length - 1) {
  //               all_school +=
  //               this.education[i].school  +"-" + this.education[i].year;
  //             } else {
  //               all_school +=
  //                 this.education[i].school + "-" + this.education[i].year + ",";
  //             }
  //           }
  //       }
  //       return all_school
  //   }

  // one way to use syntax `${}` instead +
  //   note  use `` note ''
  edu_backgorund: function () {
    let all_school = "";
    for (let i = 0; i < this.education.length; i++) {
      if (this.education[i].school && this.education[i].year) {
        if (i == this.education.length - 1) {
          all_school += `${this.education[i].school}-${this.education[i].year}`;
        } else {
          all_school += `${this.education[i].school}-${this.education[i].year},`;
        }
      }
    }
    return all_school;
  },
};

person.education.push({ school: "japan", year: 2030 });
console.log(person.edu_backgorund());
console.log(person.education[0]);
console.log(person.education);

// 2 way of module
// style 1
module.exports = { person };

// style 2
module.exports.person1 = {
  name: "Dara",
  age: 25,
  gender: "male",
  weight: 70,
  education: [
    { school: "AUPP", year: 2025 },
    { school: "ITC", year: 2026 },
    { internship: "ABA Bank", year: 2027 },
    { scholarship: "Australia Awards", year: 2028 },
  ],
};

// style 3
const person2 = {
  name: "Sok Dara",
  age: 23,
  gender: "female",
  weight: 55,
  education: [
    { school: "RUPP", year: 2024 },
    { school: "NUM", year: 2025 },
    { internship: "ACLEDA Bank", year: 2026 },
    { scholarship: "Japan Scholarship", year: 2027 },
  ],
};

exports.person2 = person2;
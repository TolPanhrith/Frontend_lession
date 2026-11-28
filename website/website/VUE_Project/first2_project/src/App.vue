<template>
  <h2>
    DO {{ a }}{{ b }}
  </h2>
  <h1>{{ message }}={{ count }}</h1>
  <button @click="toggleValue">Change</button>
  <h1 id="title">panha</h1>


  <h1>ADD</h1>
  <!-- <About></About> -->
   <!-- <About/>

   <About></About> -->

  <About/>
   <Service/>
   <Home/>

</template>

<script setup>
import{ref}from"vue";
import"./style.css";
import About from"./pages/About.vue";
import Service from "./service.vue";
import Home from "./pages/Home.vue";

let a =10
let b="hello"
const message=ref("Doma");
const count=ref(100);
// change value from 100 to 5
// count.value=5;
// function changeValue(){
//   count.value=5;
// }

function toggleValue(){
  if(count.value===100){
    count.value=5;
    }else{
      count.value=100;
    }
}

// DOM
const el=document.getElementById("titel");
console.log(el);
// let message="Hi!"
// document.querySelector("h1").textContent = "Hi!";
</script>



<!-- <style scoped>
h2{
  color:red;
}

</style> -->
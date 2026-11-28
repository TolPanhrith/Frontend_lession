<template>
  <div>
    <h1>+state===========</h1>
    <h2>Name:{{ name }}</h2>
    <h2>Age:{{ age }}</h2>
    <h1>+object==========</h1>
    <h2>name:{{ person.name }}</h2>
    <h2>gender:{{ person.gender }}</h2>
    <h2>age:{{ person.age }}</h2>
  </div>
  <ul>
    <li v-for="(item,idex) in frute " :key ="index">{{ item }}</li>
  </ul>
</template>

<script setup>
import {reactive,ref} from 'vue';

  const name=ref("dara");
  const age=ref("33");
  // object
  const person=reactive({
    name:"BOBO",
    gender:"Male",
    age:55
  })
  // array
  const frute=ref(["Apple","Banana","grap","orange"])
</script>

<style lang="scss" scoped>

</style>
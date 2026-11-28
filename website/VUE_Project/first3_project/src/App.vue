<!-- <template>
  <div class="card">
    <img class="image" src="https://i.pinimg.com/736x/da/e7/d6/dae7d6ab8e2abd3e74d776a5fd49a6cb.jpg" alt="">
    <h2>good </h2>
    <h1 style="border-radius: 100px;color: blue;background-color:red ; height: 100px;width: 50%;align-items: center;display: flex;justify-content: center;">hi world</h1>
  </div>
</template>

<script>
export default {
  setup () {
    

    return {}
  }
}
</script>

<style scoped>
  .card{
    background-color: white;
    align-items: center;justify-content: center;
    width: 400px;
    

  }
  .image{
    width:80%;
    height: 400px;
    align-items: center;display:flex;justify-content: center;
    

  }
  h2{
    color:red;
    align-items: center;justify-content: center;

  }
</style> -->

<template>
  <div>
    <h1>hello</h1>
    <h1>name:{{ name }}</h1>
    <h1>gander:{{ gender }}</h1>
    <h1>Adress:{{adress}}</h1>
    <h1>Age:{{ age }}</h1>
    <p>count:{{count}}</p>
    <h1>SumAge:{{ SumAge }}</h1>
    <button @click="Increment">Increment</button>
    <button @click="Decrement">Decrement</button>
    <h2>Fullname: {{ fullname }}</h2>
    <h2>Status:{{ status }}</h2>
  </div>
</template>

<script>
export default {
  data () {
    return {
      name:"heng",
      gender:"male",
      adress:"Phnom Penh",
      age:22,
      count:0,
      lastname:"Dara",
      firstname:"Sok",
      status:""
    }
  },
  methods:{
    Increment(){
      this.count++
    },
    Decrement(){
    this.count--
  }
  },

  computed:{
    SumAge(){
      return this.age+5
    },
    fullname(){
  return this.firstname + " " + this.lastname
}
  },
  watch:{
    age(newAge){
      if(newAge>18){
        this.status="You are man.";
      }else if(newAge<18){
        this.status="you are boy";
      }else{
        this.status="child"
      }
    }
  }
}
</script>

<style lang="scss" scoped>

</style>
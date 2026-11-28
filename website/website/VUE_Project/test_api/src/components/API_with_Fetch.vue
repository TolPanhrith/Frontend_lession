<template>
    <div class="p-6 bg-gray-100 min-h-screen">
        <h1 class="text-3xl font-bold text-center mb-6 text-gray-800">User List</h1>
        <div class=" grid gap-4 sm:grid-cols-2 lg:grid-cols-3" >
            <div class=" bg-white rounded-xl shadow-lg p-5 transition duration-300 hover:scale-105 " v-for="user in users" :key="user.id">
                <p class="text-sm text-gray-950 font-bold">id :{{ user.id }}</p>
                <h2>Username:{{ user.username }}</h2>
                <h3>Name:{{ user.name }}</h3>
                <p>Email:{{ user.email }}</p>
            </div>
        </div>
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
  const users=ref([])

  const FetchAPIUser=async()=>{
   try{
       const respone = await fetch("https://jsonplaceholder.typicode.com/users?fbclid=IwY2xjawSEo_xleHRuA2FlbQIxMABicmlkETFDU08zalNNSnNMNkROTWV3c3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHpmtYeCa8c92L_UFJHG66DZFNMtfg5OQBAYbdstJ-C29RC2-QlqvxkQ_1kXI_aem_PhyqNHy_5GHtCIKJLTE8qA")
       const data = await respone.json();
         users.value=data
   }catch(error){
    console.log(error)
   }
  }
  // run when page loads
  onMounted(() =>{
    FetchAPIUser()
  })
</script>

<style lang="scss" scoped>

</style>
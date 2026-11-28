<template>
    <div class="p-5 ">
        <h1 class="text-3xl font-bold">Products fake store API</h1>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
            <div class="max-w-sm border p-2 rounded-md translation duration-150 hover:scale-150" v-for="pro in products" :key="pro.id">
                <img class="w-full h-48 object-contain" :src="pro.image" alt="">
                <h2 class="line-clamp-1"><span class="font-bold">Title :</span> {{ pro.title }}</h2>
                <p><span class="font-bold">price :</span> ${{ pro.price }}</p>
                <p><span class="font-bold">category :</span> {{ pro.category }}</p>
                <button class="bg-blue-500 text-white rounded-md px-4 py-2 block mx-auto hover:bg-blue-800 ">Add to
                    card</button>
            </div>
        </div>
    </div>
</template>

<script setup>
import axios from 'axios';
import {onMounted, ref} from 'vue';

    const products =ref ([])

    const FetchAPIProduct = async ()=>{
        try{
            const respone = await axios.get("https://fakestoreapi.com/products?fbclid=IwY2xjawSJ605leHRuA2FlbQIxMABicmlkETFmck4xcW5OQjlMRm0wMDJuc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHnaDAFFa3gwqrpQaxyArBkE6A2vLbAKDfcml07GSrLHkt60BCsU_K_07zImn_aem_Vq4H-k8eelpMKRyjRbGcfA")

            products.value = respone.data;
        }catch(error){
            console.log(error)
        }
    }
onMounted(()=>{
    FetchAPIProduct();
})

</script>

<style lang="scss" scoped>

</style>
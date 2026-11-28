<template>
    <div class="p-6 bg-gray-100 min-h-screen">
        <h1 class="text-2xl font-bold mb-6">Products Fake Store API</h1>

        <div class="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">

            <div v-for="pro in shoes" :key="pro.id"
                class="bg-white border rounded-lg shadow-sm overflow-hidden transition duration-200 hover:shadow-lg hover:-translate-y-1">
                <div class="">
                    <img :src="pro.image" class="h-full   object-contain " alt="product" />
                </div>
                <div class="p-4">
                    <h2 class="text-sm font-semibold line-clamp-1 mb-2">
                        {{ pro.title }}
                    </h2>

                    <p class="text-blue-600 font-bold mb-3">
                        ${{ pro.price }}
                    </p>

                    <button class="w-full bg-blue-500 text-white py-2 rounded-md transition hover:bg-blue-600">
                        Add to Cart
                    </button>
                </div>
            </div>

        </div>
    </div>
</template>

<script setup>
import axios from "axios";
import { onMounted, ref } from "vue";

const shoes = ref([]);

const FetchAPIProduct = async () => {
    try {
        const response = await axios.get("/shoes.json");
        shoes.value = response.data;
    } catch (error) {
        console.log(error);
    }
};

onMounted(() => {
    FetchAPIProduct();
});
</script>
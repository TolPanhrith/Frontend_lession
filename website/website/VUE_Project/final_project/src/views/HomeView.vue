<template>
  <Slide></Slide>
  <main>
    <div class="container px-6 py-5">
      <section class="mt-8">
        <h1 class="text-3xl font-bold mb-5">Men's Clothes</h1>

        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          <div v-for="pro in men_clothes" :key="pro.id" @click="router.push(`/products/${pro.id}`)" class="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer
             hover:shadow-xl hover:-translate-y-1 transition duration-300">
            <!-- Image -->
            <div class="bg-gray-100 p-4">
              <img :src="pro.image" :alt="pro.title" class="w-full h-60 object-contain" />
            </div>

            <!-- Content -->
            <div class="p-4">
              <h2 class="font-semibold text-gray-800 line-clamp-2 h-12">
                {{ pro.title }}
              </h2>
              <p class="text-xl font-bold text-black mt-3">
                ${{ pro.price }}
              </p>

              <button class="w-full mt-4 bg-yellow-400 text-black py-2 rounded-lg
                 hover:bg-yellow-400 transition">
                View Details
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
    <div class="container px-6 py-5">
      <section class="mt-8">
        <h1 class="text-3xl font-bold mb-5">Women's Clothes</h1>

        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          <div v-for="pro in women_clothes" :key="pro.id" @click="router.push(`/products/${pro.id}`)" class="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer
             hover:shadow-xl hover:-translate-y-1 transition duration-300">
            <!-- Image -->
            <div class="bg-gray-100 p-4">
              <img :src="pro.image" :alt="pro.title" class="w-full h-60 object-contain" />
            </div>

            <!-- Content -->
            <div class="p-4">
              <h2 class="font-semibold text-gray-800 line-clamp-2 h-12">
                {{ pro.title }}
              </h2>

              <p class="text-xl font-bold text-black mt-3">
                ${{ pro.price }}
              </p>

              <button class="w-full mt-4 bg-yellow-400 text-black py-2 rounded-lg
                 hover:bg-yellow-500 transition">
                View Details
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
    <div class="container px-6 py-5">
      <section class="mt-8">
        <h1 class="text-3xl font-bold mb-5">Electronics</h1>

        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          <div v-for="pro in electronics" :key="pro.id" @click="router.push(`/products/${pro.id}`)" class="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer
             hover:shadow-xl hover:-translate-y-1 transition duration-300">
            <!-- Image -->
            <div class="bg-gray-100 p-4">
              <img :src="pro.image" :alt="pro.title" class="w-full h-60 object-contain" />
            </div>

            <!-- Content -->
            <div class="p-4">
              <h2 class="font-semibold text-gray-800 line-clamp-2 h-12">
                {{ pro.title }}
              </h2>

              <p class="text-xl font-bold text-black mt-3">
                ${{ pro.price }}
              </p>

              <button class="w-full mt-4 bg-yellow-400 text-black py-2 rounded-lg
                 hover:bg-yellow-500 transition">
                View Details
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
    <div class="container px-6 py-5">
      <section class="mt-8">
        <h1 class="text-3xl font-bold mb-5">Jewelery</h1>

        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          <div v-for="pro in jewelery" :key="pro.id" @click="router.push(`/products/${pro.id}`)" class="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer
             hover:shadow-xl hover:-translate-y-1 transition duration-300">
            <!-- Image -->
            <div class="bg-gray-100 p-4">
              <img :src="pro.image" :alt="pro.title" class="w-full h-60 object-contain" />
            </div>

            <!-- Content -->
            <div class="p-4">
              <h2 class="font-semibold text-gray-800 line-clamp-2 h-12">
                {{ pro.title }}
              </h2>

              <p class="text-xl font-bold text-black mt-3">
                ${{ pro.price }}
              </p>

              <button class="w-full mt-4 bg-yellow-400 text-black py-2 rounded-lg
                 hover:bg-yellow-500 transition">
                View Details
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  </main>
    <Footer/>
 
</template>

<script setup>
import Slide from "@/components/Slide.vue";
import Footer from "@/components/footer.vue";
import { useProductstore } from "@/stores/productstore";
import { storeToRefs } from "pinia";
import { onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const productStore = useProductstore();

const { men_clothes, women_clothes, electronics, jewelery } =
  storeToRefs(productStore);

onMounted(() => {
  productStore.fetchAPIHomeView();
});
</script>

<style scoped></style>
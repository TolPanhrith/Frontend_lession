<template>
    <div class="container mx-auto px-4 py-10">
        <div v-if="product"
            class="grid grid-cols-1 md:grid-cols-2 overflow-hidden bg-white border border-gray-100 rounded-2xl shadow-sm">

            <!-- Image Side -->
            <div class="relative flex items-center justify-center bg-gray-50 p-10">
                <span v-if="isFeatured"
                    class="absolute top-4 left-4 bg-blue-950 text-blue-200 text-xs font-medium tracking-widest px-3 py-1 rounded-full">
                    ⭐ Featured
                </span>
                <img :src="product.image" :alt="product.title"
                    class="max-h-72 w-full object-contain hover:scale-105 transition duration-300" />
            </div>

            <!-- Info Side -->
            <div class="flex flex-col justify-center gap-5 p-10">
                <p class="text-xs font-semibold uppercase tracking-widest text-gray-400">
                    {{ product.category }}
                </p>

                <h1 class="text-2xl font-medium text-gray-900 leading-snug">
                    {{ product.title }}
                </h1>

                <div class="flex items-center gap-2 text-sm text-gray-400">
                    <span class="text-amber-500">★★★★☆</span>
                    <span>{{ product.rating?.rate }} ({{ product.rating?.count }} reviews)</span>
                </div>

                <p class="text-sm text-gray-500 leading-relaxed line-clamp-3">
                    {{ product.description }}
                </p>

                <hr class="border-gray-100" />

                <!-- Price -->
                <div class="flex items-baseline gap-3">
                    <span class="text-3xl font-medium text-gray-900">${{ product.price.toFixed(2) }}</span>
                    <span class="text-base text-gray-300 line-through">${{ (product.price * 1.2).toFixed(2) }}</span>
                    <span class="text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                        Save 17%
                    </span>
                </div>

                <!-- Actions -->
                <div class="flex flex-col gap-3">
                    <button @click="addToCart"
                        class="flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-700 text-white font-medium py-3.5 px-6 rounded-lg transition duration-200">
                        🛒 Add to Cart
                    </button>

                    <button @click="toggleFeatured" :class="isFeatured
                        ? 'border border-blue-300 bg-blue-50 text-blue-700 hover:bg-blue-100'
                        : 'border border-gray-200 hover:bg-gray-50 text-gray-700'"
                        class="flex items-center justify-center gap-2 font-medium py-3.5 px-6 rounded-lg transition duration-200">
                        {{ isFeatured ? '⭐ Remove from Featured' : '☆ Mark as Featured' }}
                    </button>
                </div>

                <!-- Trust Badges -->
                <div class="flex gap-4 text-xs text-gray-400">
                    <span>🚚 Free shipping</span>
                    <span>🔄 30-day returns</span>
                    <span>🔒 Secure checkout</span>
                </div>
            </div>

        </div>

        <div v-else class="text-center py-20">
            <p class="text-gray-400 text-lg">Loading product...</p>
        </div>
    </div>
</template>

<script setup>
import { useProductstore } from '@/stores/productstore'
import { useCartStore } from '@/stores/CartStore'
import { storeToRefs } from 'pinia'
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const productStore = useProductstore()
const cartStore = useCartStore()

const { product } = storeToRefs(productStore)
const isFeatured = ref(false)

onMounted(() => {
    productStore.FetchAPIProductsDetail(route.params.id)

    // Load saved featured state for this product
    const saved = localStorage.getItem(`featured_${route.params.id}`)
    isFeatured.value = saved === 'true'
})

const toggleFeatured = () => {
    isFeatured.value = !isFeatured.value
    localStorage.setItem(`featured_${route.params.id}`, isFeatured.value)
}

const addToCart = () => {
    cartStore.addToCart(product.value)
    router.push('/cart')
}
</script>

<style scoped></style>
<template>
    <section class="container mx-auto px-4 sm:px-6 py-12 font-sans selection:bg-blue-100">

        <div class="mb-10 space-y-4">

            <!-- Title -->
            <div class="text-center">
                <p class="text-yellow-500 font-bold uppercase tracking-widest">
                    Shop Collection
                </p>

                <h1 class="text-4xl font-extrabold text-black mt-1">
                    Products
                </h1>
            </div>

            <!-- Subtitle + Cart -->
            <div class="flex flex-col md:flex-row items-center justify-between gap-4">

                <!-- Description -->
                <p class="text-gray-600 text-center md:text-left max-w-xl">
                    Browse clothes, electronics, and jewelry from our live product catalog.
                </p>

                <!-- Cart Box -->
                <div
                    class="flex items-center gap-3 bg-white px-5 py-3 rounded-2xl shadow-md border hover:shadow-lg transition">
                    <span class="text-2xl">🛒</span>

                    <div class="flex flex-col leading-tight">
                        <span class="text-sm text-gray-500">Your Cart</span>
                        <span class="font-bold text-lg text-black">
                            {{ cartStore.totalItem }} items
                        </span>
                    </div>
                </div>

            </div>
        </div>

        <div class="bg-white p-5 sm:p-6 rounded-2xl border border-gray-150/80 shadow-sm mb-10 space-y-5">

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 items-center">
                <div class="relative lg:col-span-1">
                    <input v-model="searchTerm" type="text" placeholder="Search products here..."
                        class="w-full pl-11 pr-4 py-3 rounded-xl border focus:border-yellow-400 outline-none transition text-sm " />
                    <span class="absolute left-4 top-3.5 text-gray-400 text-sm">🔍</span>
                </div>

                <div class="lg:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div class="flex flex-wrap gap-2">
                        <button @click="activeCategory = 'All'" :class="btnClass(activeCategory === 'All')"
                            class="px-5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 active:scale-95">
                            All
                        </button>

                        <button v-for="cat in categories" :key="cat.id" @click="activeCategory = cat.id"
                            :class="btnClass(activeCategory === cat.id)"
                            class="px-5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 active:scale-95">
                            {{ cat.label }}
                        </button>
                    </div>

                    <div class="w-full sm:w-56">
                        <select v-model="sortBy"
                            class="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-yellow-400 transition text-xs sm:text-sm text-slate-700 font-medium">
                            <option value="featured"> Featured</option>
                            <option value="price-low"> Price: Low → High</option>
                            <option value="price-high"> Price: High → Low</option>
                            <option value="rating"> Top Rated</option>
                        </select>
                    </div>
                </div>
            </div>

        </div>

        <div v-if="loading" class="flex flex-col justify-center items-center py-24 space-y-4">
            <div class="w-12 h-12 border-4 border-slate-200 border-t-yellow-400 rounded-full animate-spin"></div>
            <p class="text-sm text-gray-400 animate-pulse">Loading collection...</p>
        </div>

        <div v-else-if="filteredProducts.length"
            class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">

            <div v-for="pro in filteredProducts" :key="pro.id"
                class="bg-white rounded-2xl border border-gray-100 hover:border-transparent shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-350 flex flex-col justify-between overflow-hidden group">
                <div>
                    <div class="h-56 p-6 bg-slate-50/60 flex items-center justify-center relative overflow-hidden">
                        <img :src="pro.image" :alt="pro.title"
                            class="h-full object-contain group-hover:scale-105 transition duration-300" />
                        <span
                            class="absolute top-3 right-3 bg-white/80 backdrop-blur-md text-[10px] text-slate-600 px-2.5 py-1 rounded-md border font-medium capitalize">
                            {{ pro.category }}
                        </span>
                    </div>

                    <div class="p-5 space-y-2">
                        <h2
                            class="font-semibold text-slate-800 line-clamp-2 text-sm sm:text-base leading-snug group-hover:font-bold transition">
                            {{ pro.title }}
                        </h2>
                        <p class="text-xs text-gray-400 line-clamp-2 font-light">
                            {{ pro.description }}
                        </p>
                    </div>
                </div>

                <div class="p-5 pt-0">
                    <div class="flex justify-between items-center pt-3 border-t border-slate-50">
                        <span class="text-yellow-400 font-black text-xl tracking-tight">
                            ${{ pro.price }}
                        </span>

                        <button @click="addToCart(pro)"
                            class="bg-slate-900 text-white hover:bg-yellow-400 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-250 shadow-sm shadow-slate-900/10 active:scale-95">
                            Add to Cart
                        </button>
                    </div>
                </div>

            </div>

        </div>

        <div v-else class="text-center py-24 bg-slate-50 rounded-2xl border border-dashed border-gray-200">
            <span class="text-4xl">📦</span>
            <p class="mt-4 text-sm sm:text-base text-gray-500 font-medium">No products found matching your adjustments.
            </p>
        </div>

    </section>
</template>

<script setup>
import { computed, ref, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useProductstore } from '@/stores/productstore'
import { useCartStore } from '@/stores/CartStore'

const productStore = useProductstore()
const cartStore = useCartStore()

const { products, loading } = storeToRefs(productStore)

const searchTerm = ref('')
const sortBy = ref('featured')
const activeCategory = ref('All')

// Categories map directly to the API responses strings seamlessly
const categories = [
    { id: 'men', label: "Men's Clothing", apiKeyword: "men's clothing" },
    { id: 'women', label: "Women's Clothing", apiKeyword: "women's clothing" },
    { id: 'electronics', label: 'Electronics', apiKeyword: 'electronics' },
    { id: 'jewelry', label: 'Jewelry', apiKeyword: 'jewelery' }
]

onMounted(() => {
    productStore.fetchProductAPI()
})

/* FILTER SYSTEM */
const filteredProducts = computed(() => {
    let result = products.value || []

    // CATEGORY FILTER 
    if (activeCategory.value !== 'All') {
        const targetCategory = categories.find(c => c.id === activeCategory.value)
        if (targetCategory) {
            result = result.filter(p =>
                p.category?.toLowerCase() === targetCategory.apiKeyword.toLowerCase()
            )
        }
    }

    // SEARCH
    if (searchTerm.value) {
        const key = searchTerm.value.toLowerCase().trim()
        result = result.filter(p =>
            p.title?.toLowerCase().includes(key) ||
            p.description?.toLowerCase().includes(key)
        )
    }

    // SORT
    if (sortBy.value === 'price-low') {
        result = [...result].sort((a, b) => a.price - b.price)
    }
    if (sortBy.value === 'price-high') {
        result = [...result].sort((a, b) => b.price - a.price)
    }
    if (sortBy.value === 'rating') {
        result = [...result].sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
    }

    return result
})

const addToCart = (product) => {
    cartStore.addToCart(product)
}

/* Button style class helper */
const btnClass = (isActive) =>
    isActive
        ? 'bg-slate-900 border-slate-900 text-white shadow-sm shadow-slate-900/10'
        : 'bg-white border-gray-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900'
</script>

<style scoped></style>
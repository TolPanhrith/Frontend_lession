<template>
    <div class="container px-5 py-20">
        <span v-if="totalItem > 0"
            class="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
            {{ totalItem }}
        </span>

        <!-- Success Notification -->
        <div v-if="showSuccess" class="fixed top-20 right-5 bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg">
            Buy Success ✅
        </div>

        <!-- 🧾 RECEIPT -->
        <div v-if="receipt.length" class="mb-10 bg-white shadow-lg rounded-lg p-5 border">
            <h2 class="text-2xl font-bold mb-3">🧾 Receipt</h2>

            <div v-for="item in receipt" :key="item.id" class="flex items-center justify-between border-b py-2">

                <div class="flex items-center gap-3">
                    <img class="h-12 w-12 object-contain" :src="item.image" />
                    <span>{{ item.title }} (x{{ item.quantity }})</span>
                </div>

                <span>$ {{ item.price * item.quantity }}</span>
            </div>

            <div class="mt-3 text-right font-bold text-green-600">
                Total: ${{ receiptTotal }}
            </div>
        </div>

        <h2 class="mb-3 text-3xl font-bold">Product in Cart</h2>

        <div v-for="item in items" :key="item.id" class="flex items-center border-b py-4">
            <img class="h-20 w-20 object-contain" :src="item.image" />

            <div class="flex-1 ml-4">
                <h3 class="font-bold">{{ item.title }}</h3>
                <p>$ {{ item.price }} × {{ item.quantity }}</p>
            </div>

            <div class="flex items-center gap-3 px-10">
                <button @click="CartStore.decrementItem(item.id)" class="bg-gray-400 text-white p-2 rounded">
                    <Minus :size="16" />
                </button>

                <span>{{ item.quantity }}</span>

                <button @click="CartStore.incrementItem(item.id)" class="bg-gray-400 text-white p-2 rounded">
                    <Plus :size="16" />
                </button>
            </div>

            <button @click="CartStore.removeItem(item.id)" class="bg-red-500 text-white px-4 py-2 rounded-lg font-bold">
                Remove
            </button>
        </div>

        <!-- Total + Buy -->
        <div class="mt-6 flex items-center gap-5">
            <h1 class="text-2xl font-bold">
                Total Price: ${{ totalPrice }}
            </h1>

            <button @click="buyNow" class="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-bold">
                Buy Now
            </button>
        </div>
    </div>
</template>

<script setup>
import { useCartStore } from '@/stores/CartStore'
import { storeToRefs } from 'pinia'
import { ref } from 'vue'
import { Minus, Plus } from 'lucide-vue-next'


const CartStore = useCartStore()
const { items, totalPrice } = storeToRefs(CartStore)

const showSuccess = ref(false)

// 🧾 FIXED receipt (deep copy)
const receipt = ref([])
const receiptTotal = ref(0)

const buyNow = () => {
    if (items.value.length === 0) {
        alert('Cart is empty!')
        return
    }

    // ✅ DEEP COPY (IMPORTANT FIX)
    receipt.value = JSON.parse(JSON.stringify(items.value))
    receiptTotal.value = totalPrice.value

    showSuccess.value = true

    CartStore.clearCart()

    setTimeout(() => {
        showSuccess.value = false
    }, 3000)
}
</script>

<style scoped></style>
<template>
    <div class="bg-white w-38 shadow-lg border border-gray-300 rounded-md m=8">
        hello
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        <!-- card 1 -->
        <div v-for="(pro,index) in Products":key="index" class="bg-gray-200 w-38 shadow-lg border border-gray-300 rounded-md m=8">
            <img class="rounded"
            :src="pro.image" alt="">
            <h2 class="text-sm ms-2 font-serif">{{ name }}</h2>
            <p class="ms-2 text-ms">$12.72</p>
            <button class="bg-blue-600 rounded-lg text-sm w-35 align-top ml-1 text-white hover:bg-blue-900">Buy now</button>
        </div>
        
    </div>
</template>

<script  setup>
    import { ref } from 'vue';
    const Products=ref([
        
  {
    id: 1,
    name: "Wireless Headphones",
    price: 89.99,
    description: "High-quality wireless headphones with noise cancellation and long battery life.",
    image: "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd"
  },
  {
    id: 2,
    name: "Gaming Mouse",
    price: 45.50,
    description: "RGB gaming mouse with adjustable DPI and ergonomic design.",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db"
  },
  {
    id: 3,
    name: "Smart Watch",
    price: 129.99,
    description: "Stylish smartwatch with heart-rate monitor and fitness tracking.",
    image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b"
  },
  {
    id: 4,
    name: "Laptop Backpack",
    price: 39.99,
    description: "Durable backpack with multiple compartments for laptops and accessories.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
  },
  {
    id: 5,
    name: "Bluetooth Speaker",
    price: 59.99,
    description: "Portable Bluetooth speaker with deep bass and waterproof design.",
    image: "https://images.unsplash.com/photo-1589003077984-894e133dabab"
  },
  {
    id: 6,
    name: "Mechanical Keyboard",
    price: 79.99,
    description: "Mechanical keyboard with RGB lighting and fast response switches.",
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae"
  },
  {
    id: 7,
    name: "4K Monitor",
    price: 299.99,
    description: "Ultra HD 4K monitor with vibrant colors and slim bezels.",
    image: "https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc"
  },
  {
    id: 8,
    name: "USB-C Hub",
    price: 24.99,
    description: "Multi-port USB-C hub with HDMI, USB 3.0, and SD card reader.",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3"
  },
  {
    id: 9,
    name: "Wireless Charger",
    price: 19.99,
    description: "Fast wireless charger compatible with most smartphones.",
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90"
  },
  {
    id: 10,
    name: "Action Camera",
    price: 199.99,
    description: "Compact action camera capable of recording 4K videos underwater.",
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764ce7"
  }

    ])
    

</script>

<style lang="scss" scoped>

</style>
<template>
  <section class="space-y-8">
    <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <p class="text-sm uppercase tracking-[0.24em] text-indigo-400">Shop</p>
        <h1 class="mt-3 text-3xl font-semibold text-white">Product Listing</h1>
      </div>
      <div class="flex flex-wrap gap-3">
        <button class="soft-button">Featured</button>
        <button class="soft-button">Newest</button>
        <button class="soft-button">Price Low → High</button>
      </div>
    </div>

    <div class="grid gap-6 lg:grid-cols-3">
      <div v-for="item in 6" :key="item" class="glass-card overflow-hidden">
        <div class="relative overflow-hidden">
          <div class="aspect-[4/3] bg-gradient-to-br from-indigo-500/15 via-transparent to-slate-950"></div>
          <div class="absolute inset-x-0 bottom-0 mx-auto mb-6 h-24 w-24 rounded-full bg-indigo-400/20"></div>
        </div>
        <div class="space-y-4 p-6">
          <div class="flex items-center justify-between gap-3">
            <div>
              <p class="text-sm uppercase tracking-[0.24em] text-slate-400">Electronics</p>
              <h2 class="mt-2 text-xl font-semibold text-white">Sleek Headphones</h2>
            </div>
            <span class="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">In stock</span>
          </div>
          <p class="text-slate-400">Premium sound signature with active noise cancellation and luxurious finish.</p>
          <div class="flex items-center justify-between gap-3">
            <p class="text-xl font-semibold text-white">$299</p>
            <router-link to="/product/1" class="soft-button">View</router-link>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<template>
  <section class="space-y-10">
    <div class="rounded-[2rem] border border-white/10 bg-slate-900/75 p-8 shadow-glow backdrop-blur-xl">
      <div class="mb-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div class="max-w-2xl">
          <p class="mb-3 text-sm uppercase tracking-[0.3em] text-indigo-400">Premium Collection</p>
          <h1 class="text-4xl font-semibold text-white sm:text-5xl">Discover luxury essentials for modern living.</h1>
          <p class="mt-4 max-w-xl text-slate-300">Curated premium products, effortless shopping, and an elegant checkout experience built for fast conversions.</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <router-link to="/products" class="soft-button">Shop the Collection</router-link>
            <router-link to="/wishlist" class="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm text-slate-100 transition hover:border-indigo-400/30 hover:bg-slate-900/90">View Wishlist</router-link>
          </div>
        </div>
        <div class="grid gap-4 sm:grid-cols-2 lg:w-[480px]">
          <div class="glass-card p-6">
            <p class="text-sm uppercase tracking-[0.24em] text-slate-400">Fast checkout</p>
            <p class="mt-3 text-2xl font-semibold text-white">Checkout in seconds</p>
          </div>
          <div class="glass-card p-6">
            <p class="text-sm uppercase tracking-[0.24em] text-slate-400">Exclusive service</p>
            <p class="mt-3 text-2xl font-semibold text-white">Luxury support 24/7</p>
          </div>
        </div>
      </div>
    </div>

    <div class="grid gap-6 lg:grid-cols-3">
      <article class="glass-card p-6">
        <p class="text-sm uppercase tracking-[0.24em] text-indigo-300">New arrivals</p>
        <h2 class="mt-4 text-2xl font-semibold text-white">Curated premium drops</h2>
        <p class="mt-3 text-slate-300">Discover the latest exclusive styles with premium packaging and fast delivery.</p>
      </article>
      <article class="glass-card p-6">
        <p class="text-sm uppercase tracking-[0.24em] text-indigo-300">Featured</p>
        <h2 class="mt-4 text-2xl font-semibold text-white">Best selling picks</h2>
        <p class="mt-3 text-slate-300">Tailored recommendations based on curated trends and recent luxury shopper preferences.</p>
      </article>
      <article class="glass-card p-6">
        <p class="text-sm uppercase tracking-[0.24em] text-indigo-300">Smart tools</p>
        <h2 class="mt-4 text-2xl font-semibold text-white">Fast product discovery</h2>
        <p class="mt-3 text-slate-300">Search, filters, and a premium detail experience across every device.</p>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

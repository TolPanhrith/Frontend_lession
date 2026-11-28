<template>
  <section class="space-y-8">
    <div class="rounded-[2rem] border border-white/10 bg-slate-900/75 p-8 shadow-glow backdrop-blur-xl">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p class="text-sm uppercase tracking-[0.24em] text-indigo-400">Wishlist</p>
          <h1 class="mt-2 text-3xl font-semibold text-white">Your saved favorites</h1>
        </div>
        <button class="soft-button">Browse products</button>
      </div>
      <div class="mt-8 grid gap-6 lg:grid-cols-2">
        <div class="glass-card p-6">
          <h2 class="text-xl font-semibold text-white">Premium travel bag</h2>
          <p class="mt-3 text-slate-400">Luxurious leather travel carry-on with smart organization.</p>
          <div class="mt-5 flex items-center justify-between text-slate-200">
            <span>$149</span>
            <button class="soft-button">Add to cart</button>
          </div>
        </div>
        <div class="glass-card p-6">
          <h2 class="text-xl font-semibold text-white">Signature sunglasses</h2>
          <p class="mt-3 text-slate-400">Minimalist style with premium UV protection and magnetic hinge.</p>
          <div class="mt-5 flex items-center justify-between text-slate-200">
            <span>$99</span>
            <button class="soft-button">Add to cart</button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

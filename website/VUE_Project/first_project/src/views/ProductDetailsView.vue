<template>
  <section class="grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
    <div class="glass-card p-6">
      <div class="grid gap-4 lg:grid-cols-[1fr_260px]">
        <div>
          <div class="aspect-[4/3] overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-700 via-slate-800 to-slate-950"></div>
          <div class="mt-4 grid grid-cols-4 gap-3">
            <div class="h-20 rounded-3xl bg-slate-900"></div>
            <div class="h-20 rounded-3xl bg-slate-900"></div>
            <div class="h-20 rounded-3xl bg-slate-900"></div>
            <div class="h-20 rounded-3xl bg-slate-900"></div>
          </div>
        </div>
        <div class="space-y-6">
          <p class="text-sm uppercase tracking-[0.24em] text-indigo-300">Featured product</p>
          <h1 class="text-4xl font-semibold text-white">Aurora Wireless Earbuds</h1>
          <div class="flex items-center gap-3 text-sm text-slate-400">
            <span>4.8</span>
            <span>•</span>
            <span>243 reviews</span>
          </div>
          <p class="text-slate-300">Immersive audio with premium noise control and sleek luxury design for modern lifestyle.</p>
          <div class="space-y-4">
            <div class="rounded-3xl bg-slate-900/80 p-4">
              <p class="text-sm uppercase tracking-[0.24em] text-slate-400">Price</p>
              <p class="mt-2 text-3xl font-semibold text-white">$249</p>
            </div>
            <div class="flex flex-wrap gap-3">
              <button class="soft-button">Add to cart</button>
              <button class="inline-flex items-center justify-center rounded-full border border-white/10 bg-slate-800/80 px-5 py-2.5 text-sm text-slate-100 transition hover:bg-slate-700/95">Add to wishlist</button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <aside class="glass-card p-6">
      <p class="text-sm uppercase tracking-[0.24em] text-slate-400">Order summary</p>
      <div class="mt-6 space-y-4">
        <div class="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
          <p class="text-sm text-slate-300">Shipping</p>
          <p class="mt-2 text-lg font-semibold text-white">Free standard shipping</p>
        </div>
        <div class="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
          <p class="text-sm text-slate-300">Stock status</p>
          <p class="mt-2 text-lg font-semibold text-emerald-300">Available now</p>
        </div>
      </div>
    </aside>
  </section>
</template>

<script setup lang="ts"></script>

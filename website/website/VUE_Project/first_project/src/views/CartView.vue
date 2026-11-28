<template>
  <section class="space-y-8">
    <div class="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-slate-900/75 p-6 shadow-glow backdrop-blur-xl sm:p-8">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p class="text-sm uppercase tracking-[0.24em] text-indigo-400">Shopping Cart</p>
          <h1 class="mt-2 text-3xl font-semibold text-white">Your selected items</h1>
        </div>
        <button class="soft-button">Continue shopping</button>
      </div>
      <div class="grid gap-6 lg:grid-cols-[1.6fr_0.9fr]">
        <div class="space-y-4">
          <div class="glass-card p-6">
            <div class="flex items-center justify-between gap-4">
              <div>
                <p class="text-sm text-slate-400">Sleek noise-canceling headphones</p>
                <h2 class="mt-2 text-xl font-semibold text-white">Aurora Pro</h2>
              </div>
              <p class="text-lg font-semibold text-white">$249</p>
            </div>
          </div>
          <div class="glass-card p-6">
            <div class="flex items-center justify-between gap-4">
              <div>
                <p class="text-sm text-slate-400">Luxury smartwatch</p>
                <h2 class="mt-2 text-xl font-semibold text-white">Chronos Elite</h2>
              </div>
              <p class="text-lg font-semibold text-white">$179</p>
            </div>
          </div>
        </div>
        <aside class="glass-card rounded-[2rem] border border-white/10 bg-slate-950/80 p-6">
          <p class="text-sm uppercase tracking-[0.24em] text-slate-400">Order summary</p>
          <div class="mt-6 space-y-4">
            <div class="rounded-3xl bg-slate-900/80 p-4">
              <div class="flex items-center justify-between text-sm text-slate-400">
                <span>Subtotal</span>
                <span>$428</span>
              </div>
              <div class="mt-3 flex items-center justify-between text-sm text-slate-400">
                <span>Shipping</span>
                <span>Free</span>
              </div>
            </div>
            <div class="rounded-3xl bg-indigo-500/10 p-4">
              <div class="flex items-center justify-between text-sm text-slate-100">
                <span>Total</span>
                <span class="text-xl font-semibold">$428</span>
              </div>
            </div>
            <router-link to="/checkout" class="soft-button w-full justify-center">Proceed to Checkout</router-link>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

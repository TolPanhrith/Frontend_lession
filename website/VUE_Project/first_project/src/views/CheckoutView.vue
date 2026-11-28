<template>
  <section class="space-y-8">
    <div class="rounded-[2rem] border border-white/10 bg-slate-900/75 p-8 shadow-glow backdrop-blur-xl">
      <div class="grid gap-8 lg:grid-cols-[1.7fr_0.9fr]">
        <div class="space-y-8">
          <div class="space-y-4 rounded-3xl bg-slate-950/80 p-6">
            <p class="text-sm uppercase tracking-[0.24em] text-slate-400">Billing information</p>
            <div class="grid gap-4 sm:grid-cols-2">
              <input class="rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white" placeholder="Full name" />
              <input class="rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white" placeholder="Email address" />
            </div>
          </div>
          <div class="space-y-4 rounded-3xl bg-slate-950/80 p-6">
            <p class="text-sm uppercase tracking-[0.24em] text-slate-400">Shipping address</p>
            <div class="grid gap-4 sm:grid-cols-2">
              <input class="rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white" placeholder="Street address" />
              <input class="rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white" placeholder="City" />
              <input class="rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white" placeholder="Postal code" />
              <input class="rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white" placeholder="Country" />
            </div>
          </div>
          <div class="space-y-4 rounded-3xl bg-slate-950/80 p-6">
            <p class="text-sm uppercase tracking-[0.24em] text-slate-400">Payment method</p>
            <div class="grid gap-3 sm:grid-cols-3">
              <button class="soft-button">Credit Card</button>
              <button class="soft-button">PayPal</button>
              <button class="soft-button">COD</button>
            </div>
          </div>
        </div>
        <aside class="space-y-4 rounded-[2rem] border border-white/10 bg-slate-950/80 p-6">
          <p class="text-sm uppercase tracking-[0.24em] text-slate-400">Order summary</p>
          <div class="space-y-4">
            <div class="rounded-3xl bg-slate-900/80 p-4">
              <div class="flex items-center justify-between text-sm text-slate-300"><span>2 items</span><span>$428</span></div>
              <div class="mt-3 flex items-center justify-between text-sm text-slate-300"><span>Shipping</span><span>Free</span></div>
            </div>
            <button class="soft-button w-full justify-center">Complete order</button>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

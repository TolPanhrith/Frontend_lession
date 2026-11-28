<template>
  <section class="grid min-h-[70vh] place-items-center">
    <div class="glass-card max-w-2xl rounded-[2rem] border border-white/10 bg-slate-900/80 p-10 text-center shadow-glow backdrop-blur-xl">
      <span class="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-400/10 text-3xl text-emerald-300">✓</span>
      <h1 class="mt-6 text-4xl font-semibold text-white">Order confirmed</h1>
      <p class="mt-4 text-slate-300">Your premium order is on its way. We’ve sent a confirmation to your email.</p>
      <div class="mt-8 flex flex-wrap justify-center gap-4">
        <router-link to="/products" class="soft-button">Continue shopping</router-link>
        <router-link to="/profile" class="inline-flex items-center justify-center rounded-full border border-white/10 bg-slate-800/80 px-5 py-2.5 text-sm text-slate-100 transition hover:bg-slate-700/95">View orders</router-link>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

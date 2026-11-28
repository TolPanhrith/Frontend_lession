<template>
  <section class="space-y-8">
    <div class="rounded-[2rem] border border-white/10 bg-slate-900/75 p-8 shadow-glow backdrop-blur-xl">
      <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p class="text-sm uppercase tracking-[0.24em] text-indigo-400">Admin Dashboard</p>
          <h1 class="mt-2 text-3xl font-semibold text-white">Shop Analytics</h1>
        </div>
        <button class="soft-button">Manage products</button>
      </div>
      <div class="mt-8 grid gap-6 lg:grid-cols-3">
        <div class="glass-card p-6">
          <p class="text-sm uppercase tracking-[0.24em] text-slate-400">Revenue</p>
          <p class="mt-4 text-3xl font-semibold text-white">$24.5k</p>
        </div>
        <div class="glass-card p-6">
          <p class="text-sm uppercase tracking-[0.24em] text-slate-400">Orders</p>
          <p class="mt-4 text-3xl font-semibold text-white">1,124</p>
        </div>
        <div class="glass-card p-6">
          <p class="text-sm uppercase tracking-[0.24em] text-slate-400">Inventory</p>
          <p class="mt-4 text-3xl font-semibold text-white">250 items</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

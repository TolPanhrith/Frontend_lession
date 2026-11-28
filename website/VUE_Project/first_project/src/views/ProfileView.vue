<template>
  <section class="space-y-8">
    <div class="rounded-[2rem] border border-white/10 bg-slate-900/75 p-8 shadow-glow backdrop-blur-xl">
      <h1 class="text-3xl font-semibold text-white">Account profile</h1>
      <div class="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div class="space-y-6 rounded-3xl bg-slate-950/80 p-6">
          <h2 class="text-xl font-semibold text-white">Personal details</h2>
          <div class="grid gap-4">
            <input class="rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white" placeholder="Full name" />
            <input class="rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white" placeholder="Email" />
            <input class="rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white" placeholder="Phone number" />
          </div>
        </div>
        <aside class="glass-card p-6">
          <p class="text-sm uppercase tracking-[0.24em] text-slate-400">Your membership</p>
          <p class="mt-4 text-2xl font-semibold text-white">Premium</p>
          <p class="mt-3 text-slate-300">Your account is ready for exclusive features and fast checkout.</p>
        </aside>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

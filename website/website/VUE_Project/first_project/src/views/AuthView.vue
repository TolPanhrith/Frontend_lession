<template>
  <section class="grid min-h-[70vh] place-items-center">
    <div class="w-full max-w-2xl rounded-[2rem] border border-white/10 bg-slate-900/75 p-8 shadow-glow backdrop-blur-xl">
      <div class="grid gap-8 lg:grid-cols-2">
        <div class="rounded-3xl bg-slate-950/80 p-6">
          <h2 class="text-2xl font-semibold text-white">Welcome back</h2>
          <p class="mt-3 text-slate-400">Log in to access your account, wishlist, and premium checkout.</p>
        </div>
        <div class="space-y-4 rounded-3xl bg-slate-950/80 p-6">
          <input class="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white" placeholder="Email" />
          <input class="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white" type="password" placeholder="Password" />
          <div class="flex flex-wrap items-center justify-between gap-3">
            <button class="soft-button">Login</button>
            <router-link to="/auth" class="text-sm text-indigo-300 hover:text-white">Create account</router-link>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

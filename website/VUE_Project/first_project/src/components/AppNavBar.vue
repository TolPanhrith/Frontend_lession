<template>
  <header class="sticky top-0 z-40 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
      <div class="flex items-center gap-4">
        <router-link to="/" class="text-xl font-semibold tracking-tight text-white">LuxCart</router-link>
        <nav class="hidden items-center gap-2 text-sm text-slate-300 md:flex">
          <router-link to="/products" class="transition hover:text-white">Products</router-link>
          <router-link to="/wishlist" class="transition hover:text-white">Wishlist</router-link>
          <router-link to="/cart" class="transition hover:text-white">Cart</router-link>
          <router-link to="/profile" class="transition hover:text-white">Profile</router-link>
        </nav>
      </div>

      <div class="flex flex-1 items-center justify-center px-4 sm:px-6">
        <div class="w-full max-w-2xl">
          <label class="relative block">
            <span class="sr-only">Search products</span>
            <input
              type="search"
              placeholder="Search premium products"
              class="w-full rounded-full border border-white/10 bg-slate-900/80 px-5 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            />
          </label>
        </div>
      </div>

      <div class="flex items-center gap-3">
        <button class="rounded-full border border-white/10 bg-slate-900/80 px-3 py-2 text-sm text-slate-200 transition hover:border-indigo-400/30 hover:text-white">
          <span class="mr-2">🌙</span>
          Dark
        </button>
        <router-link to="/wishlist" class="relative rounded-full border border-white/10 bg-slate-900/80 px-3 py-2 text-sm text-slate-200 transition hover:border-indigo-400/30 hover:text-white">
          ❤️
          <span class="absolute -right-2 -top-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500 text-[10px] font-semibold text-white">3</span>
        </router-link>
        <router-link to="/cart" class="relative rounded-full border border-white/10 bg-slate-900/80 px-3 py-2 text-sm text-slate-200 transition hover:border-indigo-400/30 hover:text-white">
          🛒
          <span class="absolute -right-2 -top-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400 text-[10px] font-semibold text-slate-950">2</span>
        </router-link>
      </div>
    </div>
  </header>
</template>

<template>
  <div class="app-root">
    <Navbar />
    <BannerSlider v-if="showBanner" />
    <RouterView class="router-view" />
    <Footer />
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import BannerSlider from './components/BannerSlider.vue';
import Footer from './components/Footer.vue';
import Navbar from './components/Navbar.vue';

const route = useRoute();
const showBanner = computed(() => route.path === '/');
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  /* ── Arctic Premium palette ── */
  --accent:      #00d4ff;
  --accent-dim:  #0099bb;
  --accent-glow: rgba(0, 212, 255, 0.15);
  --accent-soft: rgba(0, 212, 255, 0.08);

  --bg:          #080c14;
  --surface:     #0f1520;
  --surface-2:   #1a2235;
  --surface-3:   #222d42;

  --border:      rgba(255,255,255,0.06);
  --border-2:    rgba(255,255,255,0.10);

  --text:        #f0f4ff;
  --text-2:      #a8b4cc;
  --text-muted:  #5a6a85;

  --green:       #00e5a0;
  --red:         #ff4d6a;

  --radius:      12px;
  --radius-lg:   18px;
  --font-display: 'Space Grotesk', sans-serif;
  --font-body:   'DM Sans', sans-serif;

  --page-px:     24px;
  --nav-h:       64px;
}

@media (max-width: 430px) {
  :root { --page-px: 16px; --nav-h: 58px; }
}

html { scroll-behavior: smooth; }

body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

.app-root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.router-view {
  flex: 1;
  min-height: 0;
}

/* Scrollbar */
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: var(--bg); }
::-webkit-scrollbar-thumb { background: var(--surface-3); border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: var(--accent-dim); }
</style>
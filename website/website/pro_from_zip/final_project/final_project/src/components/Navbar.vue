<template>
  <nav class="navbar" :class="{ scrolled: isScrolled }">
    <div class="nav-inner">

      <router-link to="/" class="logo">
        <span class="logo-icon">T</span>
        <span class="logo-text">EN‑12</span>
      </router-link>

      <div class="nav-links">
        <router-link class="nav-link" to="/">Home</router-link>
        <router-link class="nav-link" to="/about">About</router-link>
        <router-link class="nav-link" to="/doma">Products</router-link>
        <router-link class="nav-link" to="/snoop_dogg">Contact</router-link>
      </div>

      <div class="nav-actions">
        <button class="icon-btn" title="Search"><Search :size="17" /></button>
        <router-link to="/cart" class="icon-btn" title="Cart">
          <ShoppingBag :size="17" />
          <span v-if="cartStore.count > 0" class="cart-badge">{{ cartStore.count > 9 ? '9+' : cartStore.count }}</span>
        </router-link>
        <button class="login-btn"><LogIn :size="14" /><span>Sign in</span></button>
      </div>

      <div class="mobile-right">
        <router-link to="/cart" class="icon-btn" title="Cart">
          <ShoppingBag :size="17" />
          <span v-if="cartStore.count > 0" class="cart-badge">{{ cartStore.count > 9 ? '9+' : cartStore.count }}</span>
        </router-link>
        <button class="hamburger" @click="mobileOpen = !mobileOpen" aria-label="Menu">
          <Menu v-if="!mobileOpen" :size="20" />
          <X v-else :size="20" />
        </button>
      </div>
    </div>

    <transition name="slide-down">
      <div v-if="mobileOpen" class="mobile-menu">
        <router-link class="mobile-link" to="/" @click="mobileOpen = false">Home</router-link>
        <router-link class="mobile-link" to="/about" @click="mobileOpen = false">About</router-link>
        <router-link class="mobile-link" to="/doma" @click="mobileOpen = false">Products</router-link>
        <router-link class="mobile-link" to="/snoop_dogg" @click="mobileOpen = false">Contact</router-link>
        <div class="mobile-divider" />
        <button class="mobile-signin"><LogIn :size="14" /> Sign in</button>
      </div>
    </transition>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { LogIn, Search, ShoppingBag, Menu, X } from 'lucide-vue-next';
import { useCartStore } from '@/stores/CartStore';

const cartStore = useCartStore();
const isScrolled = ref(false);
const mobileOpen = ref(false);
const handleScroll = () => { isScrolled.value = window.scrollY > 20; };
onMounted(() => window.addEventListener('scroll', handleScroll));
onUnmounted(() => window.removeEventListener('scroll', handleScroll));
</script>

<style scoped>
.navbar {
  position: sticky; top: 0; z-index: 100;
  background: transparent;
  transition: background 0.4s, border-color 0.4s;
  border-bottom: 1px solid transparent;
}
.navbar.scrolled {
  background: rgba(8, 12, 20, 0.88);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border-bottom-color: var(--border);
}

.nav-inner {
  max-width: 1280px; margin: 0 auto;
  padding: 0 var(--page-px);
  height: var(--nav-h);
  display: flex; align-items: center; gap: 36px;
}

/* Logo */
.logo { display: flex; align-items: center; gap: 6px; text-decoration: none; flex-shrink: 0; }
.logo-icon {
  width: 28px; height: 28px; border-radius: 7px;
  background: var(--accent);
  color: var(--bg);
  font-family: var(--font-display);
  font-size: 14px; font-weight: 700;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 0 12px var(--accent-glow);
}
.logo-text {
  font-family: var(--font-display);
  font-size: 18px; font-weight: 700;
  color: var(--text); letter-spacing: -0.01em;
}

/* Desktop nav */
.nav-links { display: flex; align-items: center; gap: 2px; flex: 1; }
.nav-link {
  padding: 6px 14px; font-size: 14px; font-weight: 500;
  color: var(--text-2); text-decoration: none;
  border-radius: 8px; transition: color 0.2s, background 0.2s;
  letter-spacing: -0.01em;
}
.nav-link:hover { color: var(--text); background: var(--surface-2); }
.router-link-active { color: var(--accent) !important; background: var(--accent-soft) !important; }

/* Actions */
.nav-actions { display: flex; align-items: center; gap: 8px; margin-left: auto; }

.icon-btn {
  position: relative; width: 38px; height: 38px; border-radius: 10px;
  border: 1px solid var(--border); background: var(--surface);
  color: var(--text-2);
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; text-decoration: none;
  transition: color 0.2s, border-color 0.2s, background 0.2s;
}
.icon-btn:hover { color: var(--text); border-color: var(--border-2); background: var(--surface-2); }

.cart-badge {
  position: absolute; top: -5px; right: -5px;
  min-width: 17px; height: 17px;
  background: var(--accent); color: var(--bg);
  font-size: 10px; font-weight: 700;
  border-radius: 999px; padding: 0 3px;
  display: flex; align-items: center; justify-content: center;
  animation: pop 0.2s ease;
}
@keyframes pop { 0%{transform:scale(0.5)} 70%{transform:scale(1.25)} 100%{transform:scale(1)} }

.login-btn {
  display: flex; align-items: center; gap: 7px;
  padding: 0 18px; height: 38px;
  background: var(--accent); color: var(--bg);
  font-size: 13px; font-weight: 600;
  border: none; border-radius: 10px; cursor: pointer;
  transition: opacity 0.2s, box-shadow 0.2s;
  box-shadow: 0 0 20px var(--accent-glow);
  letter-spacing: -0.01em;
}
.login-btn:hover { opacity: 0.88; box-shadow: 0 0 28px rgba(0,212,255,0.3); }

/* Mobile */
.mobile-right { display: none; align-items: center; gap: 8px; margin-left: auto; }
.hamburger {
  width: 38px; height: 38px;
  display: flex; align-items: center; justify-content: center;
  background: var(--surface); border: 1px solid var(--border);
  border-radius: 10px; color: var(--text-2); cursor: pointer;
}

.mobile-menu {
  display: flex; flex-direction: column;
  padding: 10px var(--page-px) 18px;
  border-top: 1px solid var(--border);
  background: rgba(8,12,20,0.98);
  gap: 2px;
}
.mobile-link {
  padding: 13px 14px; font-size: 15px; font-weight: 500;
  color: var(--text-2); text-decoration: none;
  border-radius: 10px; transition: color 0.2s, background 0.2s;
}
.mobile-link:hover, .mobile-link.router-link-active {
  color: var(--accent); background: var(--accent-soft);
}
.mobile-divider { height: 1px; background: var(--border); margin: 6px 0; }
.mobile-signin {
  display: flex; align-items: center; gap: 8px; justify-content: center;
  padding: 13px; background: var(--accent); color: var(--bg);
  font-size: 15px; font-weight: 600;
  border: none; border-radius: 10px; cursor: pointer;
  box-shadow: 0 0 20px var(--accent-glow);
}

.slide-down-enter-active, .slide-down-leave-active { transition: all 0.22s ease; }
.slide-down-enter-from, .slide-down-leave-to { opacity: 0; transform: translateY(-8px); }

@media (max-width: 768px) {
  .nav-links, .nav-actions { display: none; }
  .mobile-right { display: flex; }
}
@media (max-width: 320px) { .logo-text { font-size: 16px; } }
</style>
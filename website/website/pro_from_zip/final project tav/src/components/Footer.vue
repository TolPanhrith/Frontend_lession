<template>
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <div class="footer-logo">
          <span class="logo-icon">T</span>
          <span class="logo-text">EN‑12</span>
        </div>
        <p class="footer-tagline">Fashion that speaks before you do.</p>
        <div class="social-links">
          <a href="#" class="social-btn" title="Instagram"><Instagram :size="15" /></a>
          <a href="#" class="social-btn" title="Twitter"><Twitter :size="15" /></a>
          <a href="#" class="social-btn" title="Facebook"><Facebook :size="15" /></a>
        </div>
      </div>
      <div class="footer-col">
        <h4 class="footer-heading">Shop</h4>
        <ul class="footer-links">
          <li><a href="#">Men's Clothing</a></li>
          <li><a href="#">Women's Clothing</a></li>
          <li><a href="#">Electronics</a></li>
          <li><a href="#">Jewelry</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4 class="footer-heading">Company</h4>
        <ul class="footer-links">
          <li><a href="#">About Us</a></li>
          <li><a href="#">Careers</a></li>
          <li><a href="#">Press</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4 class="footer-heading">Support</h4>
        <ul class="footer-links">
          <li><a href="#">FAQ</a></li>
          <li><a href="#">Returns</a></li>
          <li><a href="#">Shipping</a></li>
          <li><a href="#">Privacy</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© {{ new Date().getFullYear() }} TEN‑12. All rights reserved.</p>
    </div>
  </footer>
</template>

<script setup>
import { Instagram, Twitter, Facebook } from 'lucide-vue-next';
</script>

<style scoped>
.footer { background: var(--surface); border-top: 1px solid var(--border); margin-top: auto; }

.footer-inner {
  max-width: 1280px; margin: 0 auto;
  padding: 52px var(--page-px) 36px;
  display: grid; grid-template-columns: 1.6fr repeat(3, 1fr); gap: 40px;
}

.footer-brand { display: flex; flex-direction: column; gap: 14px; }
.footer-logo { display: flex; align-items: center; gap: 6px; }
.logo-icon { width: 26px; height: 26px; border-radius: 6px; background: var(--accent); color: var(--bg); font-family: var(--font-display); font-size: 13px; font-weight: 700; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 10px var(--accent-glow); }
.logo-text { font-family: var(--font-display); font-size: 17px; font-weight: 700; color: var(--text); letter-spacing: -0.01em; }
.footer-tagline { font-size: 13px; color: var(--text-muted); line-height: 1.5; max-width: 200px; }
.social-links { display: flex; gap: 8px; }
.social-btn { width: 34px; height: 34px; border-radius: 9px; background: var(--surface-2); border: 1px solid var(--border); color: var(--text-muted); display: flex; align-items: center; justify-content: center; text-decoration: none; transition: color 0.2s, border-color 0.2s, box-shadow 0.2s; }
.social-btn:hover { color: var(--accent); border-color: rgba(0,212,255,0.3); box-shadow: 0 0 10px var(--accent-glow); }

.footer-heading { font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 16px; }
.footer-links { list-style: none; display: flex; flex-direction: column; gap: 10px; }
.footer-links a { font-size: 14px; color: var(--text-muted); text-decoration: none; transition: color 0.2s; }
.footer-links a:hover { color: var(--text-2); }

.footer-bottom { border-top: 1px solid var(--border); padding: 18px var(--page-px); text-align: center; font-size: 13px; color: var(--text-muted); max-width: 1280px; margin: 0 auto; }

@media (max-width: 900px) { .footer-inner { grid-template-columns: 1fr 1fr 1fr; } .footer-brand { grid-column: 1 / -1; flex-direction: row; flex-wrap: wrap; gap: 20px; align-items: flex-start; } }
@media (max-width: 600px) { .footer-inner { grid-template-columns: 1fr 1fr; gap: 28px; padding-top: 36px; } .footer-brand { grid-column: 1 / -1; flex-direction: column; } }
@media (max-width: 430px) { .footer-links a { font-size: 13px; } }
@media (max-width: 320px) { .footer-inner { grid-template-columns: 1fr; } }
</style>
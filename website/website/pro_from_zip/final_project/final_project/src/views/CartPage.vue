<template>
  <main class="cart-page">
    <div class="cart-container">

      <div class="cart-header">
        <router-link to="/" class="back-link"><ArrowLeft :size="15" /> Continue Shopping</router-link>
        <h1 class="cart-title">Cart</h1>
        <span class="cart-count">{{ cartStore.count }} item{{ cartStore.count !== 1 ? 's' : '' }}</span>
      </div>

      <div v-if="cartStore.items.length === 0" class="empty-cart">
        <div class="empty-icon-wrap"><ShoppingBag :size="40" /></div>
        <h2>Your cart is empty</h2>
        <p>Find something you love.</p>
        <router-link to="/" class="browse-btn">Browse Products</router-link>
      </div>

      <div v-else class="cart-layout">

        <div class="cart-items">
          <div v-for="(item, idx) in cartStore.items" :key="idx" class="cart-item">
            <div class="item-image-wrap">
              <img :src="item.image" :alt="item.title" class="item-img" />
            </div>
            <div class="item-details">
              <div class="item-top">
                <div class="item-text">
                  <p class="item-category">{{ item.category }}</p>
                  <p class="item-title">{{ item.title }}</p>
                </div>
                <span class="item-price">${{ (item.price * item.quantity).toFixed(2) }}</span>
              </div>

              <!-- Color -->
              <div class="option-block">
                <p class="option-heading">Color <span class="option-chosen">— {{ getColorName(item.selectedColor) }}</span></p>
                <div class="color-swatches">
                  <button v-for="color in colors" :key="color.value"
                    class="swatch" :style="{ background: color.value }"
                    :class="{ active: item.selectedColor === color.value }"
                    :title="color.name"
                    @click="cartStore.updateOption(idx, 'selectedColor', color.value)">
                    <Check v-if="item.selectedColor === color.value" :size="10" class="swatch-check" />
                  </button>
                </div>
              </div>

              <!-- Size -->
              <div class="option-block">
                <p class="option-heading">Size <span class="option-chosen">— {{ item.selectedSize || 'Select' }}</span></p>
                <div class="size-btns">
                  <button v-for="size in sizes" :key="size"
                    class="size-btn" :class="{ active: item.selectedSize === size }"
                    @click="cartStore.updateOption(idx, 'selectedSize', size)">
                    {{ size }}
                  </button>
                </div>
              </div>

              <div class="item-footer">
                <div class="qty-ctrl">
                  <button class="qty-btn" @click="cartStore.updateQuantity(idx, -1)"><Minus :size="12" /></button>
                  <span class="qty-val">{{ item.quantity }}</span>
                  <button class="qty-btn" @click="cartStore.updateQuantity(idx, 1)"><Plus :size="12" /></button>
                </div>
                <button class="remove-btn" @click="cartStore.removeItem(idx)">
                  <Trash2 :size="13" /><span class="remove-label">Remove</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Summary -->
        <div class="cart-summary">
          <h3 class="summary-title">Summary</h3>
          <div class="summary-lines">
            <div v-for="(item, idx) in cartStore.items" :key="idx" class="summary-line">
              <span class="sl-name">{{ item.title.slice(0,26) }}{{ item.title.length > 26 ? '…' : '' }} ×{{ item.quantity }}</span>
              <span class="sl-price">${{ (item.price * item.quantity).toFixed(2) }}</span>
            </div>
          </div>
          <div class="summary-divider" />
          <div class="summary-row"><span>Subtotal</span><span>${{ cartStore.total }}</span></div>
          <div class="summary-row"><span>Shipping</span><span class="free-tag">Free</span></div>
          <div class="summary-row total-row"><span>Total</span><span>${{ cartStore.total }}</span></div>
          <div class="promo-row">
            <input v-model="promoCode" class="promo-input" placeholder="Promo code" />
            <button class="promo-apply">Apply</button>
          </div>
          <router-link to="/checkout" class="checkout-btn">
            <Lock :size="14" /> Checkout
          </router-link>
          <p class="secure-note"><ShieldCheck :size="12" /> Secured · 256-bit SSL</p>
        </div>

      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue';
import { useCartStore } from '@/stores/CartStore';
import { ArrowLeft, ShoppingBag, Minus, Plus, Trash2, Lock, ShieldCheck, Check } from 'lucide-vue-next';

const cartStore = useCartStore();
const promoCode = ref('');
const colors = [
  { name: 'Black', value: '#111111' }, { name: 'White', value: '#eeeeee' },
  { name: 'Navy',  value: '#0f1f3d' }, { name: 'Slate', value: '#334155' },
  { name: 'Teal',  value: '#0f4c5c' }, { name: 'Cyan',  value: '#00d4ff' },
];
const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const getColorName = (val) => colors.find((c) => c.value === val)?.name ?? 'Select';
</script>

<style scoped>
.cart-page { background: var(--bg); padding: 0 var(--page-px) 80px; }
.cart-container { max-width: 1100px; margin: 0 auto; padding-top: 36px; }

.cart-header { display: flex; align-items: center; gap: 16px; margin-bottom: 32px; flex-wrap: wrap; }
.back-link { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 500; color: var(--text-muted); text-decoration: none; transition: color 0.2s; flex-shrink: 0; }
.back-link:hover { color: var(--accent); }
.cart-title { font-family: var(--font-display); font-size: clamp(22px, 4vw, 30px); font-weight: 700; color: var(--text); letter-spacing: -0.03em; flex: 1; }
.cart-count { font-size: 12px; color: var(--text-muted); background: var(--surface); border: 1px solid var(--border); padding: 4px 12px; border-radius: 999px; flex-shrink: 0; }

.empty-cart { display: flex; flex-direction: column; align-items: center; gap: 14px; min-height: 360px; justify-content: center; text-align: center; }
.empty-icon-wrap { color: var(--surface-3); }
.empty-cart h2 { font-family: var(--font-display); font-size: 22px; font-weight: 700; color: var(--text); letter-spacing: -0.02em; }
.empty-cart p { font-size: 14px; color: var(--text-muted); }
.browse-btn { padding: 12px 30px; background: var(--accent); color: var(--bg); font-size: 14px; font-weight: 600; border-radius: 10px; text-decoration: none; box-shadow: 0 0 20px var(--accent-glow); }

.cart-layout { display: grid; grid-template-columns: 1fr 320px; gap: 24px; align-items: start; }
.cart-items { display: flex; flex-direction: column; gap: 14px; }

.cart-item { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 18px; display: flex; gap: 16px; transition: border-color 0.25s; }
.cart-item:hover { border-color: rgba(0,212,255,0.15); }

.item-image-wrap { flex-shrink: 0; width: 100px; height: 100px; background: #fff; border-radius: 10px; overflow: hidden; display: flex; align-items: center; justify-content: center; }
.item-img { width: 100%; height: 100%; object-fit: contain; padding: 10px; }

.item-details { flex: 1; display: flex; flex-direction: column; gap: 12px; min-width: 0; }
.item-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; }
.item-text { flex: 1; min-width: 0; }
.item-category { font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; color: var(--accent); margin-bottom: 4px; }
.item-title { font-size: 13px; font-weight: 500; color: var(--text); line-height: 1.4; }
.item-price { font-size: 16px; font-weight: 700; color: var(--text); font-family: var(--font-display); letter-spacing: -0.02em; flex-shrink: 0; }

.option-block { background: var(--surface-2); border: 1px solid var(--border); border-radius: 10px; padding: 10px 12px; display: flex; flex-direction: column; gap: 8px; }
.option-heading { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-muted); }
.option-chosen { color: var(--text-2); text-transform: none; letter-spacing: 0; font-weight: 500; }

.color-swatches { display: flex; gap: 7px; flex-wrap: wrap; }
.swatch { width: 24px; height: 24px; border-radius: 50%; border: 2px solid transparent; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: transform 0.15s, border-color 0.15s, box-shadow 0.15s; }
.swatch:hover { transform: scale(1.15); }
.swatch.active { border-color: var(--accent); box-shadow: 0 0 8px var(--accent-glow); transform: scale(1.1); }
.swatch-check { color: #fff; mix-blend-mode: difference; pointer-events: none; }

.size-btns { display: flex; gap: 6px; flex-wrap: wrap; }
.size-btn { min-width: 38px; padding: 5px 9px; border-radius: 7px; background: var(--surface); border: 1px solid var(--border); color: var(--text-muted); font-size: 12px; font-weight: 600; cursor: pointer; transition: all 0.15s; text-align: center; }
.size-btn:hover { color: var(--text); border-color: var(--border-2); }
.size-btn.active { background: var(--accent-soft); border-color: var(--accent); color: var(--accent); box-shadow: 0 0 8px var(--accent-glow); }

.item-footer { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.qty-ctrl { display: flex; align-items: center; background: var(--surface-2); border: 1px solid var(--border); border-radius: 9px; overflow: hidden; }
.qty-btn { width: 32px; height: 32px; background: none; border: none; color: var(--text-muted); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: color 0.2s; }
.qty-btn:hover { color: var(--accent); }
.qty-val { width: 28px; text-align: center; font-size: 13px; font-weight: 700; color: var(--text); }
.remove-btn { display: flex; align-items: center; gap: 5px; margin-left: auto; padding: 7px 12px; border-radius: 8px; background: rgba(255,77,106,0.07); border: 1px solid rgba(255,77,106,0.15); color: var(--red); font-size: 12px; font-weight: 500; cursor: pointer; transition: background 0.2s; }
.remove-btn:hover { background: rgba(255,77,106,0.15); }

/* Summary */
.cart-summary { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 22px; position: sticky; top: calc(var(--nav-h) + 16px); display: flex; flex-direction: column; gap: 13px; }
.summary-title { font-family: var(--font-display); font-size: 17px; font-weight: 700; color: var(--text); letter-spacing: -0.02em; }
.summary-lines { display: flex; flex-direction: column; gap: 7px; }
.summary-line { display: flex; justify-content: space-between; gap: 10px; }
.sl-name { font-size: 12px; color: var(--text-muted); flex: 1; line-height: 1.4; }
.sl-price { font-size: 12px; font-weight: 600; color: var(--text-2); flex-shrink: 0; }
.summary-divider { height: 1px; background: var(--border); }
.summary-row { display: flex; justify-content: space-between; font-size: 13px; color: var(--text-muted); }
.summary-row.total-row { font-size: 17px; font-weight: 700; color: var(--text); font-family: var(--font-display); letter-spacing: -0.02em; }
.free-tag { color: var(--green); font-weight: 600; }
.promo-row { display: flex; gap: 8px; }
.promo-input { flex: 1; padding: 10px 12px; background: var(--surface-2); border: 1px solid var(--border); border-radius: 9px; color: var(--text); font-size: 13px; outline: none; font-family: var(--font-body); transition: border-color 0.2s; }
.promo-input::placeholder { color: var(--text-muted); }
.promo-input:focus { border-color: var(--accent); }
.promo-apply { padding: 10px 13px; background: var(--surface-2); border: 1px solid var(--border); border-radius: 9px; color: var(--text-2); font-size: 13px; font-weight: 500; cursor: pointer; white-space: nowrap; transition: all 0.2s; }
.promo-apply:hover { border-color: var(--accent); color: var(--accent); }
.checkout-btn { display: flex; align-items: center; justify-content: center; gap: 8px; padding: 14px; background: var(--accent); color: var(--bg); font-size: 14px; font-weight: 700; border-radius: 10px; text-decoration: none; box-shadow: 0 0 20px var(--accent-glow); transition: opacity 0.2s, box-shadow 0.2s; letter-spacing: -0.01em; }
.checkout-btn:hover { opacity: 0.88; box-shadow: 0 0 28px rgba(0,212,255,0.3); }
.secure-note { display: flex; align-items: center; justify-content: center; gap: 5px; font-size: 11px; color: var(--text-muted); }

/* Responsive */
@media (max-width: 900px) { .cart-layout { grid-template-columns: 1fr; } .cart-summary { position: static; } }
@media (max-width: 600px) { .cart-item { padding: 14px; gap: 12px; } .item-image-wrap { width: 88px; height: 88px; } }
@media (max-width: 430px) {
  .cart-page { padding-bottom: 60px; }
  .cart-item { flex-direction: column; }
  .item-image-wrap { width: 100%; height: 170px; }
  .item-price { font-size: 15px; }
  .remove-label { display: none; }
}
@media (max-width: 375px) { .size-btn { min-width: 34px; padding: 4px 7px; font-size: 11px; } .swatch { width: 22px; height: 22px; } }
@media (max-width: 320px) { .item-image-wrap { height: 140px; } .checkout-btn { font-size: 13px; } }
</style>
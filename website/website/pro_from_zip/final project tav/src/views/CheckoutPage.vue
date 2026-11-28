<template>
  <main class="checkout-page">
    <div class="checkout-container">

      <div class="checkout-header">
        <router-link to="/cart" class="back-link"><ArrowLeft :size="15" /> Back to Cart</router-link>
        <h1 class="page-title">Checkout</h1>
      </div>

      <!-- Steps -->
      <div class="steps">
        <div v-for="(step, i) in steps" :key="i" class="step" :class="{ active: currentStep === i, done: currentStep > i }">
          <div class="step-dot"><Check v-if="currentStep > i" :size="12" /><span v-else>{{ i + 1 }}</span></div>
          <span class="step-label">{{ step }}</span>
        </div>
      </div>

      <transition name="fade-slide" mode="out-in">

        <!-- STEP 0: REVIEW -->
        <div v-if="currentStep === 0" key="review" class="step-panel">
          <h2 class="step-title">Your Order</h2>
          <div v-if="cartStore.items.length === 0" class="empty-order">
            <ShoppingBag :size="36" /><p>Cart is empty.</p>
            <router-link to="/" class="go-shop">Go Shopping →</router-link>
          </div>
          <template v-else>
            <div class="order-items">
              <div v-for="(item, idx) in cartStore.items" :key="idx" class="order-item">
                <div class="oi-img"><img :src="item.image" :alt="item.title" /></div>
                <div class="oi-info">
                  <p class="oi-category">{{ item.category }}</p>
                  <p class="oi-title">{{ item.title }}</p>
                  <div class="oi-options">
                    <span class="oi-tag"><span class="oi-color-dot" :style="{ background: item.selectedColor || '#888' }" />{{ getColorName(item.selectedColor) }}</span>
                    <span class="oi-tag">Size: <strong>{{ item.selectedSize || 'M' }}</strong></span>
                    <span class="oi-tag">Qty: <strong>{{ item.quantity }}</strong></span>
                  </div>
                </div>
                <div class="oi-price">${{ (item.price * item.quantity).toFixed(2) }}</div>
              </div>
            </div>
            <div class="order-totals">
              <div class="ot-row"><span>Subtotal ({{ cartStore.count }} item{{ cartStore.count !== 1 ? 's' : '' }})</span><span>${{ cartStore.total }}</span></div>
              <div class="ot-row"><span>Shipping</span><span class="free-tag">Free</span></div>
              <div class="ot-divider" />
              <div class="ot-row total"><span>Total</span><span>${{ cartStore.total }}</span></div>
            </div>
            <button class="next-btn" @click="currentStep = 1">Continue to Shipping <ArrowRight :size="15" /></button>
          </template>
        </div>

        <!-- STEP 1: SHIPPING -->
        <div v-else-if="currentStep === 1" key="shipping" class="step-panel">
          <h2 class="step-title">Shipping Details</h2>
          <div class="form-grid">
            <div class="field"><label>First Name</label><input v-model="form.firstName" placeholder="John" /></div>
            <div class="field"><label>Last Name</label><input v-model="form.lastName" placeholder="Doe" /></div>
            <div class="field full"><label>Email</label><input v-model="form.email" type="email" placeholder="john@example.com" /></div>
            <div class="field full"><label>Address</label><input v-model="form.address" placeholder="123 Street Name" /></div>
            <div class="field"><label>City</label><input v-model="form.city" placeholder="Phnom Penh" /></div>
            <div class="field"><label>Postal Code</label><input v-model="form.postal" placeholder="12000" /></div>
          </div>
          <div class="btn-row">
            <button class="back-btn" @click="currentStep = 0"><ArrowLeft :size="14" /> Back</button>
            <button class="next-btn" @click="currentStep = 2">Continue to Payment <ArrowRight :size="15" /></button>
          </div>
        </div>

        <!-- STEP 2: QR PAYMENT -->
        <div v-else-if="currentStep === 2" key="payment" class="step-panel payment-step">
          <h2 class="step-title">Scan to Pay</h2>
          <p class="payment-sub">Use your banking app or e-wallet to scan the QR code below</p>

          <div class="payment-recap">
            <div v-for="(item, idx) in cartStore.items" :key="idx" class="recap-row">
              <img :src="item.image" :alt="item.title" class="recap-img" />
              <span class="recap-name">{{ item.title.slice(0,30) }}{{ item.title.length > 30 ? '…' : '' }}</span>
              <span class="recap-meta"><span class="recap-dot" :style="{ background: item.selectedColor || '#888' }" />{{ item.selectedSize || 'M' }} · ×{{ item.quantity }}</span>
              <span class="recap-price">${{ (item.price * item.quantity).toFixed(2) }}</span>
            </div>
            <div class="recap-total"><span>Total</span><span class="recap-total-amount">${{ cartStore.total }}</span></div>
          </div>

          <div class="qr-card">
            <div class="qr-glow" />
            <div class="qr-wrap">
              <img :src="`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(qrPayload)}&bgcolor=ffffff&color=080c14&margin=12`" alt="Payment QR Code" class="qr-img" />
              <div class="qr-corner tl" /><div class="qr-corner tr" />
              <div class="qr-corner bl" /><div class="qr-corner br" />
            </div>
            <div class="qr-amount-block">
              <span class="qa-label">Amount Due</span>
              <span class="qa-value">${{ cartStore.total }}</span>
            </div>
            <div class="qr-ref">Ref: <span class="ref-code">TEN12-{{ orderRef }}</span></div>
            <div class="pay-methods">
              <span class="pm-label">Accepted</span>
              <div class="pm-badges">
                <span class="pm-badge">ABA</span><span class="pm-badge">Wing</span>
                <span class="pm-badge">KHQR</span><span class="pm-badge">Pi Pay</span>
              </div>
            </div>
          </div>

          <div class="qr-timer">
            <div class="timer-ring">
              <svg viewBox="0 0 48 48">
                <circle cx="24" cy="24" r="20" fill="none" stroke="var(--border-2)" stroke-width="3" />
                <circle cx="24" cy="24" r="20" fill="none" stroke="var(--accent)" stroke-width="3"
                  stroke-dasharray="125.6" :stroke-dashoffset="125.6 * (1 - timerPct)"
                  stroke-linecap="round" transform="rotate(-90 24 24)"
                  style="transition: stroke-dashoffset 1s linear; filter: drop-shadow(0 0 4px var(--accent));" />
              </svg>
              <span class="timer-num">{{ timerSecs }}</span>
            </div>
            <div>
              <p class="timer-label">QR expires in <strong>{{ timerSecs }}s</strong></p>
              <p class="timer-sub">Refresh page if expired</p>
            </div>
          </div>

          <div class="btn-row">
            <button class="back-btn" @click="currentStep = 1"><ArrowLeft :size="14" /> Back</button>
            <button class="confirm-btn" @click="currentStep = 3"><CheckCircle :size="15" /> I've Paid</button>
          </div>
        </div>

        <!-- STEP 3: SUCCESS -->
        <div v-else key="success" class="step-panel success-panel">
          <div class="success-icon"><CheckCircle :size="52" /></div>
          <h2 class="success-title">Order Confirmed!</h2>
          <p class="success-sub">Thank you, <strong>{{ form.firstName || 'Customer' }}</strong>! Order <strong>TEN12-{{ orderRef }}</strong> has been placed.</p>
          <div class="success-order">
            <h4 class="so-heading">Order Summary</h4>
            <div v-for="(item, idx) in cartStore.items" :key="idx" class="so-row">
              <img :src="item.image" :alt="item.title" class="so-img" />
              <div class="so-info">
                <p class="so-title">{{ item.title }}</p>
                <p class="so-meta"><span class="so-dot" :style="{ background: item.selectedColor || '#888' }" />{{ getColorName(item.selectedColor) }} · {{ item.selectedSize || 'M' }} · ×{{ item.quantity }}</p>
              </div>
              <span class="so-price">${{ (item.price * item.quantity).toFixed(2) }}</span>
            </div>
            <div class="so-total"><span>Total Paid</span><span>${{ cartStore.total }}</span></div>
          </div>
          <div class="success-info">
            <div class="si-row"><Package :size="13" /> Estimated delivery: 3–5 business days</div>
            <div class="si-row"><Mail :size="13" /> Confirmation sent to {{ form.email || 'your email' }}</div>
          </div>
          <router-link to="/" class="home-btn" @click="cartStore.clear()">Back to Home</router-link>
        </div>

      </transition>
    </div>
  </main>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useCartStore } from '@/stores/CartStore';
import { ArrowLeft, ArrowRight, Check, CheckCircle, ShoppingBag, Package, Mail } from 'lucide-vue-next';

const cartStore = useCartStore();
const currentStep = ref(0);
const steps = ['Review', 'Shipping', 'Payment'];
const form = ref({ firstName: '', lastName: '', email: '', address: '', city: '', postal: '' });
const orderRef = Math.random().toString(36).substring(2, 8).toUpperCase();
const qrPayload = computed(() => `TEN-12 Payment | Order: TEN12-${orderRef} | Total: $${cartStore.total} | Items: ${cartStore.count}`);

const colors = [
  { name: 'Black', value: '#111111' }, { name: 'White', value: '#eeeeee' },
  { name: 'Navy', value: '#0f1f3d' }, { name: 'Slate', value: '#334155' },
  { name: 'Teal', value: '#0f4c5c' }, { name: 'Cyan', value: '#00d4ff' },
];
const getColorName = (val) => colors.find((c) => c.value === val)?.name ?? 'Default';

const TIMER_MAX = 300;
const timerSecs = ref(TIMER_MAX);
const timerPct = computed(() => timerSecs.value / TIMER_MAX);
let countdown = null;
onMounted(() => { countdown = setInterval(() => { if (timerSecs.value > 0) timerSecs.value--; }, 1000); });
onUnmounted(() => clearInterval(countdown));
</script>

<style scoped>
.checkout-page { background: var(--bg); padding: 0 var(--page-px) 80px; }
.checkout-container { max-width: 720px; margin: 0 auto; padding-top: 36px; }

.checkout-header { display: flex; align-items: center; gap: 16px; margin-bottom: 30px; flex-wrap: wrap; }
.back-link { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 500; color: var(--text-muted); text-decoration: none; transition: color 0.2s; }
.back-link:hover { color: var(--accent); }
.page-title { font-family: var(--font-display); font-size: clamp(22px, 4vw, 28px); font-weight: 700; color: var(--text); letter-spacing: -0.03em; }

/* Steps */
.steps { display: flex; justify-content: center; margin-bottom: 28px; position: relative; }
.steps::before { content: ''; position: absolute; top: 17px; left: 25%; right: 25%; height: 1px; background: var(--border); }
.step { display: flex; flex-direction: column; align-items: center; gap: 6px; flex: 1; z-index: 1; }
.step-dot { width: 34px; height: 34px; border-radius: 50%; border: 1px solid var(--border-2); background: var(--surface-2); display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 600; color: var(--text-muted); transition: all 0.3s; }
.step.active .step-dot { border-color: var(--accent); background: var(--accent-soft); color: var(--accent); box-shadow: 0 0 12px var(--accent-glow); }
.step.done .step-dot { border-color: var(--green); background: rgba(0,229,160,0.1); color: var(--green); }
.step-label { font-size: 11px; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.08em; }
.step.active .step-label { color: var(--accent); }
.step.done .step-label { color: var(--green); }

/* Panel */
.step-panel { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 30px; }
.step-title { font-family: var(--font-display); font-size: clamp(18px, 3vw, 21px); font-weight: 700; color: var(--text); margin-bottom: 20px; letter-spacing: -0.02em; }

/* Empty */
.empty-order { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 36px 0; color: var(--text-muted); text-align: center; }
.go-shop { color: var(--accent); font-weight: 600; text-decoration: none; }

/* Order items */
.order-items { border: 1px solid var(--border); border-radius: 12px; overflow: hidden; margin-bottom: 18px; }
.order-item { display: flex; align-items: center; gap: 13px; padding: 13px 16px; background: var(--surface-2); border-bottom: 1px solid var(--border); }
.order-item:last-child { border-bottom: none; }
.oi-img { flex-shrink: 0; width: 64px; height: 64px; background: #fff; border-radius: 9px; overflow: hidden; display: flex; align-items: center; justify-content: center; }
.oi-img img { width: 100%; height: 100%; object-fit: contain; padding: 7px; }
.oi-info { flex: 1; min-width: 0; }
.oi-category { font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; color: var(--accent); margin-bottom: 3px; }
.oi-title { font-size: 13px; font-weight: 500; color: var(--text); line-height: 1.4; margin-bottom: 7px; }
.oi-options { display: flex; gap: 5px; flex-wrap: wrap; }
.oi-tag { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; background: var(--surface); border: 1px solid var(--border); border-radius: 999px; font-size: 11px; color: var(--text-muted); }
.oi-tag strong { color: var(--text-2); }
.oi-color-dot { width: 9px; height: 9px; border-radius: 50%; flex-shrink: 0; border: 1px solid rgba(255,255,255,0.1); }
.oi-price { font-size: 15px; font-weight: 700; color: var(--text); font-family: var(--font-display); letter-spacing: -0.02em; flex-shrink: 0; }

.order-totals { background: var(--surface-2); border: 1px solid var(--border); border-radius: 11px; padding: 16px; display: flex; flex-direction: column; gap: 9px; margin-bottom: 18px; }
.ot-row { display: flex; justify-content: space-between; font-size: 13px; color: var(--text-muted); }
.ot-row.total { font-size: 17px; font-weight: 700; color: var(--text); font-family: var(--font-display); letter-spacing: -0.02em; }
.ot-divider { height: 1px; background: var(--border); }
.free-tag { color: var(--green); font-weight: 600; }

/* Buttons */
.next-btn { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; padding: 14px; background: var(--accent); color: var(--bg); font-size: 14px; font-weight: 700; border: none; border-radius: 10px; cursor: pointer; box-shadow: 0 0 20px var(--accent-glow); transition: opacity 0.2s; letter-spacing: -0.01em; }
.next-btn:hover { opacity: 0.88; }
.btn-row { display: flex; gap: 10px; }
.back-btn { display: flex; align-items: center; gap: 6px; padding: 13px 18px; background: var(--surface-2); border: 1px solid var(--border); color: var(--text-muted); font-size: 14px; font-weight: 500; border-radius: 10px; cursor: pointer; transition: all 0.2s; flex-shrink: 0; }
.back-btn:hover { color: var(--text); border-color: var(--border-2); }

/* Form */
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 22px; }
.field { display: flex; flex-direction: column; gap: 5px; }
.field.full { grid-column: 1 / -1; }
.field label { font-size: 11px; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.06em; }
.field input { padding: 11px 13px; background: var(--surface-2); border: 1px solid var(--border); border-radius: 9px; color: var(--text); font-size: 14px; outline: none; font-family: var(--font-body); transition: border-color 0.2s; }
.field input::placeholder { color: var(--text-muted); }
.field input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft); }

/* Payment */
.payment-step { text-align: center; }
.payment-sub { font-size: 14px; color: var(--text-muted); margin-bottom: 20px; }

.payment-recap { background: var(--surface-2); border: 1px solid var(--border); border-radius: 12px; overflow: hidden; margin-bottom: 22px; text-align: left; }
.recap-row { display: flex; align-items: center; gap: 10px; padding: 11px 14px; border-bottom: 1px solid var(--border); }
.recap-row:last-of-type { border-bottom: none; }
.recap-img { width: 40px; height: 40px; background: #fff; border-radius: 7px; object-fit: contain; padding: 4px; flex-shrink: 0; }
.recap-name { flex: 1; font-size: 12px; font-weight: 500; color: var(--text); line-height: 1.3; min-width: 0; }
.recap-meta { display: flex; align-items: center; gap: 4px; font-size: 11px; color: var(--text-muted); flex-shrink: 0; }
.recap-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; border: 1px solid rgba(255,255,255,0.1); }
.recap-price { font-size: 13px; font-weight: 700; color: var(--text); font-family: var(--font-display); flex-shrink: 0; letter-spacing: -0.01em; }
.recap-total { display: flex; justify-content: space-between; align-items: center; padding: 13px 14px; background: var(--accent-soft); border-top: 1px solid rgba(0,212,255,0.12); font-size: 14px; font-weight: 600; color: var(--text); }
.recap-total-amount { font-size: 20px; font-weight: 700; color: var(--accent); font-family: var(--font-display); letter-spacing: -0.02em; }

/* QR */
.qr-card { position: relative; display: flex; flex-direction: column; align-items: center; gap: 16px; background: var(--surface-2); border: 1px solid rgba(0,212,255,0.18); border-radius: 18px; padding: 28px 22px 22px; margin-bottom: 18px; overflow: hidden; }
.qr-glow { position: absolute; top: -60px; left: 50%; transform: translateX(-50%); width: 260px; height: 180px; background: radial-gradient(ellipse, rgba(0,212,255,0.1) 0%, transparent 70%); pointer-events: none; }
.qr-wrap { position: relative; padding: 12px; background: #fff; border-radius: 14px; box-shadow: 0 4px 24px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,212,255,0.1); }
.qr-img { display: block; width: 200px; height: 200px; border-radius: 5px; }
.qr-corner { position: absolute; width: 18px; height: 18px; }
.qr-corner.tl { top: -2px; left: -2px; border-top: 2px solid var(--accent); border-left: 2px solid var(--accent); border-radius: 4px 0 0 0; }
.qr-corner.tr { top: -2px; right: -2px; border-top: 2px solid var(--accent); border-right: 2px solid var(--accent); border-radius: 0 4px 0 0; }
.qr-corner.bl { bottom: -2px; left: -2px; border-bottom: 2px solid var(--accent); border-left: 2px solid var(--accent); border-radius: 0 0 0 4px; }
.qr-corner.br { bottom: -2px; right: -2px; border-bottom: 2px solid var(--accent); border-right: 2px solid var(--accent); border-radius: 0 0 4px 0; }
.qr-amount-block { display: flex; flex-direction: column; align-items: center; gap: 2px; }
.qa-label { font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.12em; color: var(--text-muted); }
.qa-value { font-family: var(--font-display); font-size: 32px; font-weight: 700; color: var(--accent); letter-spacing: -0.03em; text-shadow: 0 0 20px var(--accent-glow); }
.qr-ref { font-size: 12px; color: var(--text-muted); display: flex; align-items: center; gap: 6px; }
.ref-code { font-family: monospace; background: var(--surface); border: 1px solid var(--border); padding: 3px 10px; border-radius: 6px; color: var(--text-2); font-size: 12px; letter-spacing: 0.05em; }
.pay-methods { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; justify-content: center; }
.pm-label { font-size: 11px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.06em; }
.pm-badges { display: flex; gap: 5px; flex-wrap: wrap; justify-content: center; }
.pm-badge { padding: 3px 9px; border-radius: 6px; background: var(--surface); border: 1px solid var(--border); font-size: 11px; font-weight: 600; color: var(--text-2); }

.qr-timer { display: flex; align-items: center; gap: 12px; padding: 14px 16px; background: var(--surface-2); border: 1px solid var(--border); border-radius: 11px; margin-bottom: 18px; text-align: left; }
.timer-ring { position: relative; width: 48px; height: 48px; flex-shrink: 0; }
.timer-ring svg { width: 48px; height: 48px; }
.timer-num { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; color: var(--accent); }
.timer-label { font-size: 13px; font-weight: 600; color: var(--text); letter-spacing: -0.01em; }
.timer-sub { font-size: 12px; color: var(--text-muted); margin-top: 2px; }

.confirm-btn { display: flex; align-items: center; justify-content: center; gap: 8px; flex: 1; padding: 13px; background: var(--green); color: var(--bg); font-size: 14px; font-weight: 700; border: none; border-radius: 10px; cursor: pointer; box-shadow: 0 0 16px rgba(0,229,160,0.25); transition: opacity 0.2s; }
.confirm-btn:hover { opacity: 0.88; }

/* Success */
.success-panel { text-align: center; padding: 44px 28px; }
.success-icon { color: var(--green); margin-bottom: 14px; filter: drop-shadow(0 0 12px rgba(0,229,160,0.4)); }
.success-title { font-family: var(--font-display); font-size: clamp(22px, 4vw, 28px); font-weight: 700; color: var(--text); margin-bottom: 10px; letter-spacing: -0.03em; }
.success-sub { font-size: 15px; color: var(--text-muted); line-height: 1.7; margin-bottom: 22px; }
.success-sub strong { color: var(--text-2); }
.success-order { background: var(--surface-2); border: 1px solid var(--border); border-radius: 12px; overflow: hidden; margin-bottom: 14px; text-align: left; }
.so-heading { padding: 12px 16px; font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.08em; border-bottom: 1px solid var(--border); }
.so-row { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-bottom: 1px solid var(--border); }
.so-img { width: 44px; height: 44px; background: #fff; border-radius: 8px; object-fit: contain; padding: 4px; flex-shrink: 0; }
.so-info { flex: 1; min-width: 0; }
.so-title { font-size: 13px; font-weight: 500; color: var(--text); margin-bottom: 4px; line-height: 1.3; }
.so-meta { display: flex; align-items: center; gap: 5px; font-size: 11px; color: var(--text-muted); }
.so-dot { width: 9px; height: 9px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.1); flex-shrink: 0; }
.so-price { font-size: 14px; font-weight: 700; color: var(--text); font-family: var(--font-display); letter-spacing: -0.02em; flex-shrink: 0; }
.so-total { display: flex; justify-content: space-between; padding: 13px 16px; font-size: 15px; font-weight: 700; color: var(--text); background: var(--accent-soft); border-top: 1px solid rgba(0,212,255,0.12); font-family: var(--font-display); letter-spacing: -0.02em; }
.success-info { display: flex; flex-direction: column; gap: 9px; text-align: left; background: var(--surface-2); border: 1px solid var(--border); border-radius: 11px; padding: 15px 16px; margin-bottom: 22px; }
.si-row { display: flex; align-items: center; gap: 9px; font-size: 13px; color: var(--text-muted); }
.home-btn { display: inline-block; padding: 13px 36px; background: var(--accent); color: var(--bg); font-size: 14px; font-weight: 700; border-radius: 10px; text-decoration: none; box-shadow: 0 0 20px var(--accent-glow); transition: opacity 0.2s; letter-spacing: -0.01em; }
.home-btn:hover { opacity: 0.88; }

.fade-slide-enter-active, .fade-slide-leave-active { transition: all 0.28s ease; }
.fade-slide-enter-from { opacity: 0; transform: translateX(18px); }
.fade-slide-leave-to { opacity: 0; transform: translateX(-18px); }

/* Responsive */
@media (max-width: 600px) { .step-panel { padding: 22px 16px; } .oi-img { width: 54px; height: 54px; } .qr-img { width: 180px; height: 180px; } }
@media (max-width: 430px) {
  .checkout-page { padding-bottom: 60px; }
  .form-grid { grid-template-columns: 1fr; } .field.full { grid-column: 1; }
  .qr-img { width: 160px; height: 160px; }
  .success-panel { padding: 32px 14px; }
}
@media (max-width: 375px) { .step-label { font-size: 10px; } .oi-options { gap: 4px; } .oi-tag { font-size: 10px; padding: 2px 6px; } .qa-value { font-size: 28px; } }
@media (max-width: 320px) { .step-dot { width: 28px; height: 28px; font-size: 11px; } .steps::before { top: 14px; } .qr-img { width: 140px; height: 140px; } }
</style>
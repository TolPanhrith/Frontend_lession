<script setup>
import { onMounted, ref } from "vue";
import { storeToRefs } from "pinia";
import { useProductStore } from "@/stores/ProductStore";
import { useCartStore } from "@/stores/CartStore";
import { ShoppingCart, Star, Heart, CheckCircle } from "lucide-vue-next";

const productStore = useProductStore();
const cartStore = useCartStore();
const { men_clothe, women_clothe, electronic, jewelery, loading, error } = storeToRefs(productStore);

onMounted(async () => { await productStore.fetchAPIHomeview(); });

const wishlist = ref(new Set());
const toggleWishlist = (id) => {
  if (wishlist.value.has(id)) wishlist.value.delete(id);
  else wishlist.value.add(id);
};

const addedIds = ref(new Set());
function addToCart(product) {
  cartStore.addItem({ ...product, selectedColor: '#1a1a1a', selectedSize: 'M' });
  addedIds.value.add(product.id);
  setTimeout(() => { addedIds.value.delete(product.id); }, 1500);
}

const categories = [
  { key: "men", label: "Men's" },
  { key: "women", label: "Women's" },
  { key: "electronics", label: "Electronics" },
  { key: "jewelry", label: "Jewelry" },
];
const activeCategory = ref("men");
</script>

<template>
  <main class="home">

    <div class="category-bar">
      <div class="category-inner">
        <button
          v-for="cat in categories" :key="cat.key"
          class="cat-pill" :class="{ active: activeCategory === cat.key }"
          @click="activeCategory = cat.key"
        >{{ cat.label }}</button>
      </div>
    </div>

    <div v-if="loading" class="state-screen">
      <div class="spinner" />
      <p>Loading products…</p>
    </div>
    <div v-else-if="error" class="state-screen error"><p>⚠ {{ error }}</p></div>

    <div v-else class="sections">

      <section v-show="activeCategory === 'men'" class="product-section">
        <div class="section-header">
          <div><span class="section-eyebrow">Collection</span><h2 class="section-title">Men's Clothing</h2></div>
          <router-link to="/doma" class="see-all">View all →</router-link>
        </div>
        <div class="product-grid">
          <div v-for="pro in men_clothe" :key="pro.id" class="product-card">
            <div class="card-image-wrap">
              <img :src="pro.image" :alt="pro.title" class="card-img" />
              <button class="wishlist-btn" :class="{ active: wishlist.has(pro.id) }" @click.stop="toggleWishlist(pro.id)">
                <Heart :size="16" :fill="wishlist.has(pro.id) ? 'currentColor' : 'none'" />
              </button>
            </div>
            <div class="card-body">
              <p class="card-title">{{ pro.title }}</p>
              <div class="card-meta">
                <span class="card-price">${{ pro.price }}</span>
                <div class="card-rating"><Star :size="12" fill="currentColor" /><span>{{ pro.rating?.rate ?? '4.5' }}</span></div>
              </div>
              <button class="add-to-cart" :class="{ added: addedIds.has(pro.id) }" @click="addToCart(pro)">
                <CheckCircle v-if="addedIds.has(pro.id)" :size="14" />
                <ShoppingCart v-else :size="14" />
                {{ addedIds.has(pro.id) ? 'Added!' : 'Add to Cart' }}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section v-show="activeCategory === 'women'" class="product-section">
        <div class="section-header">
          <div><span class="section-eyebrow">Collection</span><h2 class="section-title">Women's Clothing</h2></div>
          <router-link to="/doma" class="see-all">View all →</router-link>
        </div>
        <div class="product-grid">
          <div v-for="pro in women_clothe.slice(0,4)" :key="pro.id" class="product-card">
            <div class="card-image-wrap">
              <img :src="pro.image" :alt="pro.title" class="card-img" />
              <button class="wishlist-btn" :class="{ active: wishlist.has(pro.id) }" @click.stop="toggleWishlist(pro.id)">
                <Heart :size="16" :fill="wishlist.has(pro.id) ? 'currentColor' : 'none'" />
              </button>
            </div>
            <div class="card-body">
              <p class="card-title">{{ pro.title }}</p>
              <div class="card-meta">
                <span class="card-price">${{ pro.price }}</span>
                <div class="card-rating"><Star :size="12" fill="currentColor" /><span>{{ pro.rating?.rate ?? '4.5' }}</span></div>
              </div>
              <button class="add-to-cart" :class="{ added: addedIds.has(pro.id) }" @click="addToCart(pro)">
                <CheckCircle v-if="addedIds.has(pro.id)" :size="14" />
                <ShoppingCart v-else :size="14" />
                {{ addedIds.has(pro.id) ? 'Added!' : 'Add to Cart' }}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section v-show="activeCategory === 'electronics'" class="product-section">
        <div class="section-header">
          <div><span class="section-eyebrow">Collection</span><h2 class="section-title">Electronics</h2></div>
          <router-link to="/doma" class="see-all">View all →</router-link>
        </div>
        <div class="product-grid">
          <div v-for="pro in electronic.slice(0,4)" :key="pro.id" class="product-card">
            <div class="card-image-wrap">
              <img :src="pro.image" :alt="pro.title" class="card-img" />
              <button class="wishlist-btn" :class="{ active: wishlist.has(pro.id) }" @click.stop="toggleWishlist(pro.id)">
                <Heart :size="16" :fill="wishlist.has(pro.id) ? 'currentColor' : 'none'" />
              </button>
            </div>
            <div class="card-body">
              <p class="card-title">{{ pro.title }}</p>
              <div class="card-meta">
                <span class="card-price">${{ pro.price }}</span>
                <div class="card-rating"><Star :size="12" fill="currentColor" /><span>{{ pro.rating?.rate ?? '4.5' }}</span></div>
              </div>
              <button class="add-to-cart" :class="{ added: addedIds.has(pro.id) }" @click="addToCart(pro)">
                <CheckCircle v-if="addedIds.has(pro.id)" :size="14" />
                <ShoppingCart v-else :size="14" />
                {{ addedIds.has(pro.id) ? 'Added!' : 'Add to Cart' }}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section v-show="activeCategory === 'jewelry'" class="product-section">
        <div class="section-header">
          <div><span class="section-eyebrow">Collection</span><h2 class="section-title">Jewelry</h2></div>
          <router-link to="/doma" class="see-all">View all →</router-link>
        </div>
        <div class="product-grid">
          <div v-for="pro in jewelery" :key="pro.id" class="product-card">
            <div class="card-image-wrap">
              <img :src="pro.image" :alt="pro.title" class="card-img" />
              <button class="wishlist-btn" :class="{ active: wishlist.has(pro.id) }" @click.stop="toggleWishlist(pro.id)">
                <Heart :size="16" :fill="wishlist.has(pro.id) ? 'currentColor' : 'none'" />
              </button>
            </div>
            <div class="card-body">
              <p class="card-title">{{ pro.title }}</p>
              <div class="card-meta">
                <span class="card-price">${{ pro.price }}</span>
                <div class="card-rating"><Star :size="12" fill="currentColor" /><span>{{ pro.rating?.rate ?? '4.5' }}</span></div>
              </div>
              <button class="add-to-cart" :class="{ added: addedIds.has(pro.id) }" @click="addToCart(pro)">
                <CheckCircle v-if="addedIds.has(pro.id)" :size="14" />
                <ShoppingCart v-else :size="14" />
                {{ addedIds.has(pro.id) ? 'Added!' : 'Add to Cart' }}
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>

    <div class="promo-banner">
      <div class="promo-inner">
        <div>
          <h3 class="promo-title">Free shipping on orders over $50</h3>
          <p class="promo-sub">Use code <strong>TEN12FREE</strong> at checkout</p>
        </div>
        <button class="promo-btn">Claim Offer</button>
      </div>
    </div>

  </main>
</template>

<style scoped>
.home {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 var(--page-px) 80px;
  width: 100%;
}

/* Category Bar */
.category-bar {
  position: sticky;
  top: var(--nav-h);
  z-index: 90;
  background: var(--bg);
  border-bottom: 1px solid var(--border);
  margin: 0 calc(-1 * var(--page-px));
  padding: 0 var(--page-px);
}
.category-inner {
  display: flex; gap: 6px;
  overflow-x: auto; padding: 12px 0;
  scrollbar-width: none;
}
.category-inner::-webkit-scrollbar { display: none; }
.cat-pill {
  flex-shrink: 0;
  padding: 8px 20px; border-radius: 999px;
  background: var(--surface); border: 1px solid var(--border);
  color: var(--text-muted); font-size: 13px; font-weight: 600;
  cursor: pointer; transition: all 0.2s;
  white-space: nowrap;
}
.cat-pill:hover { color: var(--text); border-color: rgba(255,255,255,0.15); }
.cat-pill.active { background: var(--gold); border-color: var(--gold); color: #0a0a0f; }

/* States */
.state-screen {
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  gap: 16px; min-height: 320px; color: var(--text-muted);
}
.state-screen.error { color: #f87171; }
.spinner {
  width: 36px; height: 36px;
  border: 3px solid var(--border); border-top-color: var(--gold);
  border-radius: 50%; animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

.sections { padding-top: 40px; }
.product-section { margin-bottom: 56px; }

.section-header {
  display: flex; align-items: flex-end;
  justify-content: space-between; margin-bottom: 24px;
}
.section-eyebrow {
  display: block; font-size: 11px; font-weight: 700;
  letter-spacing: 0.15em; text-transform: uppercase;
  color: var(--gold); margin-bottom: 5px;
}
.section-title {
  font-family: var(--font-display);
  font-size: clamp(20px, 3vw, 32px);
  font-weight: 800; color: var(--text); letter-spacing: -0.02em;
}
.see-all {
  font-size: 13px; font-weight: 600; color: var(--text-muted);
  text-decoration: none; transition: color 0.2s; white-space: nowrap;
}
.see-all:hover { color: var(--gold); }

/* Product Grid — responsive columns */
.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

/* Product Card */
.product-card {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--radius); overflow: hidden;
  transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
  display: flex; flex-direction: column;
}
.product-card:hover {
  transform: translateY(-4px);
  border-color: rgba(255,255,255,0.12);
  box-shadow: 0 12px 40px rgba(0,0,0,0.4);
}
.card-image-wrap {
  position: relative; background: #fff;
  aspect-ratio: 1 / 1; overflow: hidden;
}
.card-img {
  width: 100%; height: 100%; object-fit: contain;
  padding: 16px; transition: transform 0.35s ease;
}
.product-card:hover .card-img { transform: scale(1.06); }

.wishlist-btn {
  position: absolute; top: 8px; right: 8px;
  width: 32px; height: 32px; border-radius: 8px;
  border: none; background: rgba(10,10,15,0.7);
  color: var(--text-muted);
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; backdrop-filter: blur(4px);
  transition: color 0.2s; opacity: 0;
}
.product-card:hover .wishlist-btn { opacity: 1; }
.wishlist-btn.active { color: #f87171; opacity: 1; }

.card-body {
  padding: 14px; display: flex; flex-direction: column;
  gap: 10px; flex: 1;
}
.card-title {
  font-size: 13px; font-weight: 500; color: var(--text);
  line-height: 1.4;
  display: -webkit-box; webkit-line-clamp: 2;
  -webkit-box-orient: vertical; overflow: hidden;
}
.card-meta { display: flex; align-items: center; justify-content: space-between; }
.card-price { font-size: 16px; font-weight: 700; color: var(--gold); }
.card-rating { display: flex; align-items: center; gap: 4px; font-size: 12px; color: var(--gold); }
.card-rating span { color: var(--text-muted); }

.add-to-cart {
  display: flex; align-items: center; justify-content: center; gap: 8px;
  padding: 10px; background: var(--surface-2);
  border: 1px solid var(--border); color: var(--text);
  font-size: 13px; font-weight: 600; border-radius: 9px;
  cursor: pointer; transition: background 0.2s, border-color 0.2s, color 0.2s;
  margin-top: auto;
}
.add-to-cart:hover { background: var(--gold); border-color: var(--gold); color: #0a0a0f; }
.add-to-cart.added { background: rgba(74,222,128,0.15); border-color: rgba(74,222,128,0.3); color: #4ade80; }

/* Promo */
.promo-banner {
  margin-top: 40px; border-radius: var(--radius);
  background: linear-gradient(120deg, #1a1508 0%, #2a2010 50%, #1a1508 100%);
  border: 1px solid rgba(245,197,24,0.2); padding: 32px 36px;
}
.promo-inner {
  display: flex; align-items: center;
  justify-content: space-between; gap: 20px; flex-wrap: wrap;
}
.promo-title { font-family: var(--font-display); font-size: clamp(16px, 2.5vw, 22px); font-weight: 800; color: var(--text); }
.promo-sub { font-size: 14px; color: var(--text-muted); margin-top: 4px; }
.promo-sub strong { color: var(--gold); }
.promo-btn {
  padding: 12px 28px; background: var(--gold); color: #0a0a0f;
  font-size: 14px; font-weight: 700; border: none;
  border-radius: 10px; cursor: pointer; transition: background 0.2s;
  white-space: nowrap; flex-shrink: 0;
}
.promo-btn:hover { background: #ffd42e; }

/* ── Responsive ── */
@media (max-width: 1024px) {
  .product-grid { grid-template-columns: repeat(3, 1fr); }
}

@media (max-width: 768px) {
  .product-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
  .sections { padding-top: 28px; }
  .product-section { margin-bottom: 40px; }
  .promo-banner { padding: 24px 20px; }
  /* Always show wishlist btn on touch devices */
  .wishlist-btn { opacity: 1; }
}

@media (max-width: 430px) {
  .home { padding-bottom: 56px; }
  .product-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; }
  .cat-pill { padding: 7px 16px; font-size: 12px; }
  .card-body { padding: 10px; gap: 8px; }
  .card-price { font-size: 14px; }
  .add-to-cart { font-size: 12px; padding: 9px 6px; gap: 5px; }
  .section-header { flex-direction: column; align-items: flex-start; gap: 4px; }
  .promo-inner { flex-direction: column; align-items: flex-start; }
  .promo-btn { width: 100%; text-align: center; }
}

@media (max-width: 375px) {
  .product-grid { gap: 8px; }
  .card-img { padding: 10px; }
  .card-body { padding: 8px; }
  .card-title { font-size: 12px; }
}

@media (max-width: 320px) {
  .product-grid { grid-template-columns: 1fr 1fr; gap: 6px; }
  .add-to-cart span { display: none; }
  .add-to-cart { padding: 9px; }
}
</style>
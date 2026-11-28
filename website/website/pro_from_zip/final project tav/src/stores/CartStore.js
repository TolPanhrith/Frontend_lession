// src/stores/CartStore.js
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useCartStore = defineStore('cart', () => {
  const items = ref([]);

  const count = computed(() =>
    items.value.reduce((sum, i) => sum + i.quantity, 0)
  );

  const total = computed(() =>
    items.value.reduce((sum, i) => sum + i.price * i.quantity, 0).toFixed(2)
  );

  function addItem(product) {
    const existing = items.value.find(
      (i) =>
        i.id === product.id &&
        i.selectedColor === product.selectedColor &&
        i.selectedSize === product.selectedSize
    );
    if (existing) {
      existing.quantity++;
    } else {
      items.value.push({ ...product, quantity: 1 });
    }
  }

  function removeItem(index) {
    items.value.splice(index, 1);
  }

  function updateQuantity(index, delta) {
    const item = items.value[index];
    if (!item) return;
    item.quantity = Math.max(1, item.quantity + delta);
  }

  function updateOption(index, key, value) {
    if (items.value[index]) {
      items.value[index][key] = value;
    }
  }

  function clear() {
    items.value = [];
  }

  return { items, count, total, addItem, removeItem, updateQuantity, updateOption, clear };
});
<template>
    <div>
        <Transition name="fade" mode="out-in">
            <img :src="slide[currentSlide]" :key="currentSlide" alt="" class="w-full">
        </Transition>
    </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue';

const slide = [
    "https://i.pinimg.com/1200x/15/b4/e7/15b4e791cdb5dba6efff9573f2af9006.jpg",
    "https://i.pinimg.com/1200x/c8/2a/99/c82a991fbab532f23d1261fe6c171bd6.jpg",
    "https://i.pinimg.com/736x/d6/20/cf/d620cf73dfc1456a52a9d55578e3da4c.jpg"
];

const currentSlide = ref(0);
let interval;

onMounted(() => {
    interval = setInterval(() => {
        currentSlide.value = (currentSlide.value + 1) % slide.length;
    }, 3000);
});

onUnmounted(() => {
    clearInterval(interval);
});
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
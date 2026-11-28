<template>
  <div>
    <Navbar/>
    <RouterView></RouterView>
    <footer></footer>
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue';
import Slide from './components/Slide.vue';
import footer from "./components/footer.vue";

</script>

<style lang="scss" scoped>

</style>
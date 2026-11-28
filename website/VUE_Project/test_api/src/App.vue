<template>
  <div>
    <API_with_json/>
    <API_with_Axios></API_with_Axios>
    <API_with_Fetch></API_with_Fetch>
  </div>
</template>

<script setup>
import API_with_Axios from './components/API_with_Axios.vue';
import API_with_Fetch from './components/API_with_Fetch.vue';
import API_with_json from './components/API_with_json.vue';
</script>

<style lang="scss" scoped>

</style>
<template>
  <div class="bg-blue-700">
    <RouterLink to="/">
      Home
    </RouterLink>
    <RouterLink to="/about">
      About
    </RouterLink>
    <RouterLink to="/contact">
      Contact
    </RouterLink>
    <RouterLink to="/user">
      User
    </RouterLink>

  </div>
  <!-- Show component -->
   <RouterView></RouterView>

   <!-- Show component -->
    <div class="bg-white">
      <h1></h1>
    </div>
</template>

<script>

</script>

<style lang="scss" scoped>

</style>
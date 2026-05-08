<template>
  
  <h2>
      Perfil del usuario {{ $route.params.userId }}
  </h2>
  
</template>

<script>
export default {
  mounted() {
    console.log(this.$route.params);
  },
};
</script>

<style scoped></style>
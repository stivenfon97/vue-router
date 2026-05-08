<template>
   <div>
      <h1>Vista del Post de un determinado usuario</h1>
      <h2>{{ $route.params.post }}</h2>
      <p>Usuario: {{ $route.params.user }}</p>
   </div>
</template>

<script>

   export default {
      mounted(){
         console.log(this.$route.params)
      }
   }

</script>

<style scoped>

</style>
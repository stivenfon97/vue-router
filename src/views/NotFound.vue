<template>
   <div>
      <h1>Página no encontrada</h1>
      <p>La página que estás buscando no existe.</p>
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
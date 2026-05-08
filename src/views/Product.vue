<template>
   <div>
      <h1>Producto {{ $route.params.productName }}</h1>
      <p>Aqui va la información del producto.</p>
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
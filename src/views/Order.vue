<template>
   <div>
      <h1>Orden {{ $route.params.orderId }}</h1>
      <p>Aqui va la información de la orden.</p>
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
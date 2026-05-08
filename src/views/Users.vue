<template>
   <div v-if="$route.params.userId">
      <h1>Información del usuario</h1>
      <p>Esta página es para ver la información del usuario.</p>
   </div>

   <div v-else>
      <h1>Aqui podras ver la lista de usuarios</h1>
      <p>Esta página es para ver la lista de usuarios.</p>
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
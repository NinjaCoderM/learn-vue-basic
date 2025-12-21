
<template>
  <div class="post-detail">
    <h1>PostDetail</h1>
    <p>Display ID {{ $route.params.id }}</p>
    <div><button @click="showPostId">Show Post ID</button></div>
    <p><RouterLink to="/posts">&lt; Back</RouterLink></p>
  </div>
</template>

<script setup>
  import { useRoute } from 'vue-router';
  const route = useRoute()
   const showPostId = ()=>{
    alert(`The ID is ${route.params.id}!`)
   }
</script>

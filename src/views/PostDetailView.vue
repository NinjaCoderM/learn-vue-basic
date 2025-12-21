
<template>
  <div class="post-detail">
    <h1>PostDetail</h1>
    <p>Display ID {{ $route.params.id }}</p>
    <div><button @click="showPostId">Show Post ID</button></div>
    <div><button @click="goHome">GoHome</button></div>
    <p><RouterLink to="/posts">&lt; Back</RouterLink></p>
  </div>
</template>

<script setup>
  import { useRoute, useRouter } from 'vue-router';
  const route = useRoute()
  const router = useRouter()
   const showPostId = ()=>{
    alert(`The ID is ${route.params.id}!`)
   }
   const goHome = () => {
    router.push("/")
   }
</script>

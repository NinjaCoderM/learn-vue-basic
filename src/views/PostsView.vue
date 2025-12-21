import { ref } from 'vue';

<style scoped>
  ul {margin-bottom: 30px;}
</style>

<template>
  <div class="posts">
    <h1>Posts</h1>
    <ul>
      <li v-for="post in posts" :key="post.id"><RouterLink :to="`/postDetail/${post.id}`" >{{post.name}}</RouterLink></li>
    </ul>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  const posts = ref([
    {id: "id1", name:"Post 1"},
    {id: "id2", name:"Post 2"},
    {id: "id3", name:"Post 3"}
    ])
</script>
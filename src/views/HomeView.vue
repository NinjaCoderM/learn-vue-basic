<style>
.home {
  text-align: center;
  padding: 20px;
}

.btn, .counter {
  font-size: 20px;
  margin: 10px;
}
</style>

<template>
  <div class="home">
    <h1>Home</h1>

    <div>
      <button @click="decreaseCounter" class="btn">-</button>
      <span class="counter">
        {{ counter }}
      </span>
      <button @click="increaseCounter" class="btn">+</button>
    </div>

  </div>
</template>

<script setup>
  import { ref } from 'vue'
  const counter = ref(0)
  const increaseCounter = () => counter.value++
  const decreaseCounter = () => counter.value--
</script>

<!-- <script>
  export default {
    data() {
      return {
        counter: 0
      }
    }, 
    methods: {
      increaseCounter(){
        this.counter++
      },
      decreaseCounter(){
        this.counter--
      }           
    }
  }
</script> -->

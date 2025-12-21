<style>
.home {
  text-align: center;
  padding: 20px;
}

.btn, .counter {
  font-size: 20px;
  margin: 10px;
}

.edit{
  margin-top: 60px;
}
</style>

<template>
  <div class="home">
    <h1>Home</h1>
    <h3 ref="homeTitleRef">{{ title }}</h3>
    <div>
      <button @click="decreaseCounter" class="btn">-</button>
      <span class="counter">
        {{ counter }}
      </span>
      <button @click="increaseCounter" class="btn">+</button>
    </div>
    <div class="edit">
      <h4>Edit Title: </h4>
      <input type="text" v-model="title" v-autofocus>
    </div>
  </div>
</template>

<script setup>
  import { onMounted, ref, nextTick } from 'vue'
  import { vAutofocus } from '@/directives/vAutofocus'
  const title = ref('Title script setup example')
  const counter = ref(0)
  const homeTitleRef = ref(null)
  onMounted(() => {
    console.log(homeTitleRef.value)
  })
  const increaseCounter = () => {
    counter.value++
    nextTick(()=> {console.log("Do something, when the dom has updated")})
  }
  const decreaseCounter = async () => {
    counter.value--
    await nextTick
    console.log("Do something, when the dom has updated")
  }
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

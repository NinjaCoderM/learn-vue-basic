<style>
.modal {
    background: beige;
    padding: 10px;
    color: #000;
    position: absolute;
    left:0;
    top:0;
    width: 100%;
    height: 100%;
}
</style>
<template>
  <teleport to=".modal-container">
    <div class="modal" v-if="props.showModal">
      <h1><slot name="title"></slot></h1>
      <slot></slot>
      <button @click="close">Hide modal</button>
    </div>
  </teleport>
</template>

<script setup>
import { useSlots } from 'vue'    
console.log(".........")
const slots = useSlots();
console.log(slots.title())
const props = defineProps({
  showModal: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:showModal'])

const close = () => {
  emit('update:showModal', false)
}
</script>
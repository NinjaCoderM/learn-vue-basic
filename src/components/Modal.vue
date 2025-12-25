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
.user-data {
  color: #000;
  position: absolute;
  background: beige;
  top: 0;
  right: 0;
  font-size: 12px;
  padding: 5px;
}
</style>
<template>
  <teleport to=".modal-container">
    <div class="user-data">{{ userData.name }} @{{ userData.name_short }} | Networkstatus: 
        <span :style="{color: online?'green':'red'}">
            {{ online ? 'Online' : 'Offline' }}
        </span></div>
    <div class="modal" v-if="props.showModal">
      <h1><slot name="title"></slot></h1>
      <slot></slot>
      <button @click="close">Hide modal</button>
    </div>
  </teleport>
</template>

<script setup>
import { useSlots } from 'vue'  
import { inject } from 'vue';  
import { useOnline } from '@vueuse/core'

const online = useOnline()
console.log(".........")
const slots = useSlots();
console.log(slots.title())
const props = defineProps({
  showModal: {
    type: Boolean,
    default: false
  }
})
const userData = inject('userData')

const emit = defineEmits(['update:showModal'])

const close = () => {
  emit('update:showModal', false)
}
</script>
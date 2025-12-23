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
    <div class="modal" v-if="showModal">
      <h1>This is a modal</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit eos architecto nam sequi beatae eligendi cupiditate, quia officia voluptas atque corporis alias reiciendis accusantium odio molestias ratione error officiis unde. Exercitationem molestiae earum illo corporis vitae laudantium beatae pariatur itaque aliquam, numquam, at mollitia animi. Obcaecati porro sint commodi quae, architecto necessitatibus delectus optio repellat, deserunt, dolorem tenetur. Sit dolorem iure quia, repellendus corrupti veniam placeat eius aliquam quasi odio maiores doloribus saepe. Mollitia vel soluta aut similique, debitis pariatur facilis ipsam necessitatibus ut animi excepturi laboriosam? Mollitia aspernatur beatae tempore voluptas quaerat accusantium quae fuga iure! Non dolor dicta veniam amet officiis id nam, repellat laboriosam commodi aperiam numquam, ipsa inventore! Nulla iste debitis amet soluta voluptas quia et!</p>
      <button @click="close">Hide modal</button>
    </div>
  </teleport>
</template>

<script setup>
defineProps({
  showModal: Boolean
})

const emit = defineEmits(['update:showModal'])

const close = () => {
  emit('update:showModal', false)
}
</script>


<template>
    <div class="modals">
        <h1>Modals</h1>
        <button @click="showModal =true">Show Modal</button>
        <component v-model:showModal="showModal" :is="Modal">
            <template v-slot:title>Title über v-slot:title</template>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit eos architecto nam sequi beatae eligendi cupiditate, quia officia voluptas atque corporis alias reiciendis accusantium odio molestias ratione error officiis unde. Exercitationem molestiae earum illo corporis vitae laudantium beatae pariatur itaque aliquam, numquam, at mollitia animi. Obcaecati porro sint commodi quae, architecto necessitatibus delectus optio repellat, deserunt, dolorem tenetur. Sit dolorem iure quia, repellendus corrupti veniam placeat eius aliquam quasi odio maiores doloribus saepe. Mollitia vel soluta aut similique, debitis pariatur facilis ipsam necessitatibus ut animi excepturi laboriosam? Mollitia aspernatur beatae tempore voluptas quaerat accusantium quae fuga iure! Non dolor dicta veniam amet officiis id nam, repellat laboriosam commodi aperiam numquam, ipsa inventore! Nulla iste debitis amet soluta voluptas quia et!</p>
        </component>
    </div>
</template>

<script setup>
    import Modal from '@/components/Modal.vue';
    import { ref } from 'vue';
    const showModal = ref(false)
</script>

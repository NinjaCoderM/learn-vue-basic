

<template>
    <div class="modals">
        <h1>Modals</h1>
        <button @click="showModal =true">Show Modal</button>
        <Modal v-model:showModal="showModal"></Modal>
    </div>
</template>

<script setup>
    import Modal from '@/components/Modal.vue';
    import { ref } from 'vue';
    const showModal = ref(false)
</script>

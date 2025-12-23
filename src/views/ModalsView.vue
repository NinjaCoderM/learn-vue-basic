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
    <div class="modals">
        <h1>Modals</h1>
        <button @click="showModal =true">Show Modal</button>
        <teleport to=".modal-container">
            <div class="modal" v-if="showModal">
                <h1>This is a modal</h1>
                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Consequatur odit aperiam excepturi voluptas
                    omnis unde dolores necessitatibus quod, consequuntur perspiciatis, voluptatum rerum perferendis illo, at
                    eveniet facere sapiente exercitationem expedita hic? Ratione fugiat accusantium ex? Exercitationem
                    dignissimos consequatur possimus expedita similique tempore iusto beatae, et magni qui minima nulla in
                    necessitatibus incidunt assumenda alias mollitia aliquam non autem nihil, asperiores reiciendis? Quod
                    mollitia consectetur cum doloremque voluptatem odio sunt laborum totam quia commodi. Minima laudantium
                    illo, suscipit, eveniet, eaque expedita molestiae soluta obcaecati dolorum delectus labore veritatis
                    amet ex culpa. Cumque, reprehenderit quae. Ullam illo autem consectetur, qui commodi, atque dolore, sunt
                    necessitatibus iure soluta vel harum a nostrum laudantium sequi vitae. Veniam dolorum modi, libero
                    dolore ullam eligendi assumenda corrupti repellendus commodi voluptatem tempora facere excepturi itaque
                    eveniet, sunt odio! At harum aspernatur voluptatum rem, modi labore fuga cupiditate eum odit totam.
                    Corrupti asperiores numquam quo rerum pariatur hic.</p>
                <button @click="showModal = false">Hide modal</button>
            </div>
        </teleport>
    </div>
</template>

<script setup>
    import { ref } from 'vue';
    const showModal = ref(false)
</script>

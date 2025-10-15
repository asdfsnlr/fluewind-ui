<script setup>

import Dialog from "@/components/Dialog/Dialog.vue";
import {ref} from "vue";

const isDialogOpen = ref(false);

const openDialog = () => {
  isDialogOpen.value = true;
}

const closeDialog = () => {
  isDialogOpen.value = false;
}
</script>

<template>
  <button @click="openDialog" class="btn-primary">Open Dialog</button>
  <Dialog v-if="isDialogOpen" @close="closeDialog">
    <template #title>
      Dialog Title
    </template>
    <template #content>
      This is the dialog content
    </template>
    <template #footer>
      <button @click="closeDialog" class="btn-primary">Close</button>
    </template>
  </Dialog>
</template>

<style scoped>

</style>
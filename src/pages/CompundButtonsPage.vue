<script setup lang="ts">

import CompoundButton from "@/components/CompoundButton.vue";
</script>

<template>
  <CompoundButton rounded />
  <CompoundButton rounded variant="important" />
  <CompoundButton variant="danger" />
  <CompoundButton rounded outline />
  <CompoundButton variant="warning" />
  <CompoundButton rounded variant="success" />
  <CompoundButton rounded variant="info" />
  <CompoundButton rounded variant="link" />
  <CompoundButton rounded disabled />
  <CompoundButton variant="danger" disabled />
</template>

<style scoped>

</style>
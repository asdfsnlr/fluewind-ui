<script setup lang="ts">

import Input from "@/components/Input/Input.vue";
</script>

<template>
  <Input id="i1" size="xs" icon="mdi-light:pencil" icon-position="right" />
  <Input id="i10" icon="mdi-light:pencil" icon-position="left" />
  <Input id="i2" filled size="sm" variant="secondary" />
  <Input id="i3" outlined size="sm" variant="warning" />
  <Input id="i4" variant="danger" />
  <Input id="i5" filled size="lg" variant="warning" />
  <Input id="i6" filled-light size="xl" variant="info" />
  <Input id="i7" filled icon="mdi:cog" icon-position="right" />
  <Input id="i8" outlined icon="mdi:home" icon-position="left" disabled />
</template>

<style scoped>

</style>
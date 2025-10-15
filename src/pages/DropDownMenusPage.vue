<script setup>
import DropDownMenu from "@/components/DropDownMenu/DropDownMenu.vue";
</script>

<template>
  <div class="flex-grow flex justify-start items-center gap-3 flex-wrap">
    <DropDownMenu id="dd1" variant="primary" />
    <DropDownMenu id="dd2" variant="secondary" icon="mdi:pencil" />
    <DropDownMenu id="dd3" variant="outline" icon="mdi:map" />
    <DropDownMenu id="dd9" label="subtle" variant="subtle" icon="mdi:penguin" />
    <DropDownMenu id="dd4" variant="subtle" icon="mdi:home" icon-only />
    <DropDownMenu id="dd5" variant="primary" icon="mdi:cog" icon-only rounded />
    <DropDownMenu id="dd6" variant="link" icon-only icon="mdi:air-horn" chevron-direction="left-down"/>
    <DropDownMenu id="dd7" variant="danger" round="left" chevron-direction="left-down" />
    <DropDownMenu id="dd8" variant="outline" round="right" chevron-direction="right-down" />
  </div>
</template>

<style scoped>

</style>
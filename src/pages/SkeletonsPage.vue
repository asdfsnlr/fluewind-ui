<script setup lang="ts">
  import Skeleton from "@/components/Skeleton.vue";
</script>

<template>
  <div class="m-2 w-100">
    <div class="rounded shadow-lg p-3">
      <div class="flex items-center space-x-4 flex-1 w-full">
        <Skeleton class="w-12 h-12" circle />
        <div class="space-y-2 flex-1">
          <Skeleton class="rounded h-4 w-full" />
          <Skeleton class="h-[14px] w-full" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
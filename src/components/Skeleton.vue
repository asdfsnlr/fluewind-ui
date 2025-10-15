<script setup>
import {Icon} from "@iconify/vue";
import {computed} from 'vue';

//define props
const props = defineProps({
  circle: {type: Boolean, default: false}
})
</script>

<template>
  <div
      :class="['w-5 h-5 rounded shimmer animate-shimmer', {
        'rounded-full': props.circle,
      }]"
  ></div>

</template>

<style scoped>
  @keyframes shimmer {
    0% {
      background-position: -1000px 0;
    }
    100% {
      background-position: 1000px 0;
    }
  }
  .animate-shimmer {
    animation: shimmer 2s infinite linear;
    background: linear-gradient(to right, #f6f7f8 4%, #edeef1 25%, #f6f7f8 36%);
    background-size: 1000px 100%;
  }
</style>
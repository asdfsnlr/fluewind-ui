<script setup>
import './avatar.css';
import {Icon} from "@iconify/vue";
import { computed, ref } from 'vue';
import { avatarLabelSizes, avatarSizes } from "@/composables/useSizing.js";

const sizeClasses = ref({...avatarSizes});
const labelSizeClasses = ref({...avatarLabelSizes});

// define props
const props = defineProps({
  label: { type: String, default: '' },
  image: { type: String, default: null },
  color: { type: String, default: 'bg-fluent-400' },
  icon: { type: String, default: null },
  hover: { type: Boolean, default: false },
  size: { type: String, default: 'md' },
  stack: { type: Boolean, default: false },
  stackLimit: { type: Number, default: 3 },
  avatars: { type: Array, default: () => [] }
});

// computed
const applyCss = computed(() => {
  let css = 'avatar';
  props.size
      ? css += ` ${sizeClasses.value[props.size]}`
      : css += ` ${sizeClasses.value['md']}`;

  if(!props.image) {
    css += ` ${props.color} avatar-text`;
    props.size
        ? css += ` ${labelSizeClasses.value[props.size]}`
        : css += ` ${labelSizeClasses.value['md']}`;
  }
  if(props.stack) {
    css += ' inline-block ring-2 ring-fluent-200'
  } else {
    css += ' m-1';
    if(props.hover) {
      css += ' avatar-hover';
    }
  }
  return css;
});

const stackLimitCss = computed(() => {
  let css = 'stack-limit';
  props.size
      ? css += ` ${sizeClasses.value[props.size]}`
      : css += ` ${sizeClasses.value['md']}`;
  return css;
});

const limitDiff = computed(() => {
  return props.avatars.length - props.stackLimit;
});

const labelInitials = computed(() => {
  return props.label.split(' ').map(word => word[0]).join('').toUpperCase();
});

</script>

<template>
  <div v-if="!stack">
    <img v-if="image" :class="applyCss" :src="image" :alt="label" />
    <div v-else :class="[applyCss, color]">
      <span>{{labelInitials}}</span>
    </div>
  </div>
  <div v-if="stack" class="flex justify-start items-center">
    <div class="flex -space-x-3">
      <span class="hover:z-40 hover:scale-110 transform duration-150"
            v-for="(avatar, index) in avatars" v-show="(index + 1) < stackLimit">
        <img :class="applyCss" :src="avatar['src']" :alt="avatar['label']" />
      </span>
    </div>
    <span v-if="stackLimit > 0" :class="stackLimitCss">{{limitDiff}}</span>
  </div>
</template>

<style scoped>

</style>
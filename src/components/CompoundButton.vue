<script setup>
  import { Icon } from "@iconify/vue";
  import { computed, ref } from 'vue';
  import { imgSizes, sizes } from "@/composables/useSizing.js";

  const sizeClasses =ref({...sizes});
  const imgClasses = ref({...imgSizes});

  // define props
  const props = defineProps({
    primaryText: { type: String, default: 'primary text' },
    secondaryText: { type: String, default: 'secondary text' },
    variant: { type: String, default: 'primary' },
    outlined: { type: Boolean, default: false },
    subtle: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    rounded: { type: Boolean, default: false },
    roundedL: { type: Boolean, default: false },
    roundedR: { type: Boolean, default: false },
    roundedT: { type: Boolean, default: false },
    roundedB: { type: Boolean, default: false },
    fullWidth: { type: Boolean, default: false },
    size: { type: String, default: 'md'},
    ripple: { type: Boolean, default: true }
  });

  // computed
  const applyCss = computed(() => {
    let css = 'btn hover:cursor-pointer';
    if(!props.disabled) {
      if(props.subtle) {
        css += ' btn-subtle btn-subtle-hover btn-subtle-pressed';
      } else {
        if(props.outlined) {
          css += ' btn-outline btn-outline-hover btn-outline-pressed';
        }
        else {
          css += ` btn-${props.variant}`;
          css += ` btn-${props.variant}-hover`;
          css += ` btn-${props.variant}-pressed`;
        }
      }
    } else {
      css += ` btn-${props.variant}-disabled`;
    }

    props.size
        ? css += ` ${sizeClasses.value[props.size]}`
        : css += ` ${sizeClasses.value['md']}`;

    props.rounded ? css += ' rounded-md' : '';

    return css;
  });

  const imgCss = computed(() => {
    let css = null;

    if(props.disabled) {
      css += ` grayscale blur-sm`
    }
    props.size
        ? css += ` ${imgClasses.value[props.size]}`
        : css += ` ${imgClasses.value['md']}`;

    return css;
  });
</script>

<template>
  <button :disabled="disabled" :class="[applyCss, { 'w-full': props.fullWidth }]">
    <div class="flex justify-start items-center gap-2 p-2">
      <div class="flex-shrink">
        <img :class="imgCss" src="https://picsum.photos/50/50" alt="compoundButton_image" />
      </div>
      <div class="flex flex-col capitalize items-start text-left">
        <div class="font-semibold">{{primaryText}}</div>
        <div class="font-light">{{secondaryText}}</div>
      </div>
    </div>
  </button>
</template>

<style scoped>

</style>
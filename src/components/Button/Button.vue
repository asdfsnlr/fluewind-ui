<script setup>
import "@/components/Button/button.css";
import { Icon } from "@iconify/vue";
import { computed, ref } from "vue";
import { sizes, AVAILABLE_VARIANTS } from "@/composables/useSizing.js";

const sizeClasses = ref({...sizes});
const buttonRef = ref(null);

// define Props
const props = defineProps({
  text: { type: String, default: 'Button' },
  variant: {
    type:String, default: 'primary',
    validator: (value) => AVAILABLE_VARIANTS.includes(value)
  },
  outlined: { type: Boolean, default: false },
  subtle: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  rounded: { type: Boolean, default: false },
  roundedL: { type: Boolean, default: false },
  roundedR: { type: Boolean, default: false },
  roundedT: { type: Boolean, default: false },
  roundedB: { type: Boolean, default: false },
  circle: { type: Boolean, default: false },
  iconOnly: { type: Boolean, default: false },
  icon: { type: String, default: '' },
  size: { type: String, default: 'md'},
  ripple: { type: Boolean, default: true }
});

// emits
const emit = defineEmits(['click']);

// computed
const applyCss = computed(() => {
  let css = 'btn ';

  // Add ripple effect if enabled and not disabled
  if(props.ripple && !props.disabled) {
    css += ' btn-ripple';
  }

  if(!props.disabled) {
    if(props.subtle) {
      css += ' btn-subtle btn-subtle-hover btn-subtle-pressed';
    }
    else {
      if(props.outlined) {
        css += ' btn-outline btn-outline-hover btn-outline-pressed';
      } else {
        css += ` btn-${props.variant}`;
        css += ` btn-${props.variant}-hover`;
        css += ` btn-${props.variant}-pressed`;
      }
    }
  } else {
    // Disabled state styles respect subtle/outlined flags
    if (props.subtle) {
      css += ' btn-subtle-disabled';
    } else if (props.outlined) {
      css += ' btn-outline-disabled';
    } else {
      css += ` btn-${props.variant}-disabled`;
    }
  }

  props.size
      ? css += ' ' + sizeClasses.value[props.size]
      : css += ' ' + sizeClasses.value['md'];

  props.circle ? css += ' rounded-full p-1.5' : css += ' px-2 py-1';
  props.rounded ? css += ' rounded-md' : css += '';
  props.roundedR ? css += ' rounded-r-md': css += '';
  props.roundedL ? css += ' rounded-l-md': css += '';
  props.roundedT ? css += ' rounded-t-md': css += '';
  props.roundedB ? css += ' rounded-b-md': css += '';

  css += ' font-semibold';
  return css;

});

// Ripple effect handler
const createRipple = (event) => {
  if(!props.ripple || props.disabled) return;

  const button = buttonRef.value;
  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = event.clientX - rect.left - size / 2;
  const y  = event.clientY - rect.top - size / 2;

  const ripple = document.createElement('span');
  ripple.className = 'ripple-circle';

  // Determine ripple color based on variant and theme
  if(props.variant === 'secondary' || props.outlined || props.subtle) {
    ripple.classList.add('dark-ripple');
  } else {
    ripple.classList.add('light-ripple');
  }

  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;

  button.appendChild(ripple);

  // Remove ripple after animation
  setTimeout(() => {
    if(ripple.parentNode) {
      ripple.parentNode.removeChild(ripple);
    }
  }, 300);
}

// Handle click event
const handleClick = (event) => {
  if(!props.disabled) {
    emit('click', event);
  }
}

</script>

<template>
  <button ref="buttonRef" :disabled="disabled" :class="applyCss"
          @mousedown="createRipple" @click="handleClick">
    <div class="flex justify-between items-center gap-1">
      <slot>
        <Icon v-if="icon" :icon="icon" />
        <span v-if="!iconOnly">{{text}}</span>
      </slot>
    </div>
  </button>
</template>

<style scoped>
</style>
<script setup>
import './checkbox.css';
import {computed, defineEmits} from "vue";

// define props
const props = defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  size: { type: String, default: 'md' },
  variant: { type: String, default: 'primary' },
  disabled: { type: Boolean, default: false },
  switch: { type: Boolean, default: false },
  modelValue: { type: Boolean, default: false } // Prop para v-model
});

// define emits
const emit = defineEmits(['update:modelValue', 'checked']);

// Función para manejar cambios
const handleChange = (event) => {
  const checkedValue = event.target.checked;
  emit('update:modelValue', checkedValue);
  emit('checked', checkedValue); // Nuevo evento 'checked'
};

// Apply css dynamically
const applyCss = computed(() => {
  let css = props.switch
      ? `switch-${props.variant} switch`
      : `checkbox-${props.variant}`;

  css += props.disabled ? ' cursor-not-allowed' : '';

  if (props.switch) {
    if (props.size === 'xs') css += ' w-7 h-4 before:w-3 before:h-3';
    else if (props.size === 'sm') css += ' w-8 h-4.5 before:w-3.5 before:h-3.5';
    else if (props.size === 'lg') css += ' w-10 h-6 before:w-5 before:h-5';
    else css += ' w-9 h-5 before:w-4 before:h-4';
  } else {
    if (props.size === 'xs') css += ' w-3 h-3 text-xs';
    else if (props.size === 'sm') css += ' w-3.5 h-3.5 text-sm';
    else if (props.size === 'lg') css += ' w-5 h-5';
    else css += ' w-4 h-4';
  }

  return css;
});
</script>

<template>
  <div v-if="!props.switch">
    <label :for="id" class="inline-flex items-center">
      <input :id="id" 
             type="checkbox" 
             :class="['mx-2', applyCss]"
             :disabled="disabled" 
             :checked="modelValue"
             @change="handleChange" />
      <span :class="['font-light',
        {'cursor-pointer': !disabled },
        {'cursor-not-allowed': disabled }]">{{label}}</span>
    </label>
  </div>
  <div v-else class="inline-flex items-center">
    <input :id="id" 
           type="checkbox" 
           class="peer sr-only opacity-0"
           :disabled="disabled"
           :checked="modelValue"
           @change="handleChange" />
    <label :for="id" :class="[applyCss, { 'cursor-not-allowed': disabled }]">
      <span class="sr-only">Enable</span>
    </label>
    <label :for="id" :class="['font-light',
      { 'cursor-pointer': !disabled },
      { 'cursor-not-allowed': disabled }]">
      {{label}}
    </label>
  </div>
</template>

<style scoped>

</style>
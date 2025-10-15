<script setup>
  import './input.css';
  import { Icon } from "@iconify/vue";
  import { computed, ref } from 'vue';
  import { inputIconSizes, inputSizes, sizes } from "@/composables/useSizing.js";

  const sizesCarter = ref({...sizes});
  const sizesInputs = ref({...inputSizes});
  const sizesInputIcons = ref({...inputIconSizes});

  const classMap = ref({
    standard: ' input-standard',
    filled: ' input-filled',
    filledLight: ' input-filled-light',
    outlined: ' input-outlined'
  });

  // define props
  const props = defineProps({
    id: { type: String, required: true },
    label: { type: String },
    placeholder: { type: String, default: 'Placeholder' },
    required: { type: Boolean, default: false },
    variant: { type: String, default: 'primary' },
    size: { type: String, default: 'md' },
    icon: { type: String, default: null },
    iconPosition: { type: String, default: 'left' },
    filled: { type: Boolean, default: false },
    filledLight: { type: Boolean, default: false },
    outlined: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    modelValue: { type: [String, Number], default: '' },
    searchable: { type: Boolean, default: false }
  });

  // define emits
  const emit = defineEmits(['update:modelValue', 'clear']);

  const classConditions = ref([
    { condition: !props.outlined && !props.filled && !props.filledLight, class: classMap.value.standard },
    { condition: props.filled, class: classMap.value.filled },
    { condition: props.filledLight, class: classMap.value.filledLight },
    { condition: props.outlined, class: classMap.value.outlined },
    { condition: props.icon && props.iconPosition !== 'right' && props.size === 'sm', class: ' pl-5' },
    { condition: props.icon && props.iconPosition !== 'right' && props.size === 'md', class: ' pl-6' },
    { condition: props.icon && props.iconPosition !== 'right' && props.size === 'lg', class: ' pl-7' },
    { condition: props.icon && props.iconPosition !== 'right' && props.size === 'xl', class: ' pl-9' }
  ]);
  
  const labelConditions = ref([
    { condition: props.icon && props.iconPosition !== 'right', class: ' left-0' },
    { condition: props.icon && props.iconPosition === 'right', class: ' right-1' }
  ]);

  // computed
  const wrapperSize = computed(() => {
    return sizesInputs.value[props.size];
  });

  const hasValue = computed(() => {
    return props.modelValue && String(props.modelValue).length > 0;
  });

  const showClearButton = computed(() => {
    return props.searchable && hasValue.value && !props.disabled;
  });

  const cssInput = computed(() => {
    let css = 'peer';

    classConditions.value.forEach(({condition, class: className}) => {
      if(condition) {
        css += className;
      }
    });

    props.size
        ? css += ' ' + sizesCarter.value[props.size]
        : css += ' ' + sizesCarter.value['md'];

    if(props.disabled) {
      css += ' cursor-not-allowed';
    }

    // Agregar padding derecho si es searchable para hacer espacio al botón de limpiar
    if(props.searchable) {
      if(props.size === 'sm') {
        css += ' pr-8';
      } else if(props.size === 'md') {
        css += ' pr-9';
      } else if(props.size === 'lg') {
        css += ' pr-10';
      } else if(props.size === 'xl') {
        css += ' pr-12';
      } else {
        css += ' pr-9'; // default
      }
    }

    return css;
  });

  const cssIcon = computed(() => {
    let css = 'absolute inset-y-0 flex items-center ml-1';

    labelConditions.value.forEach(({condition, class: className}) => {
      if(condition) {
        css += className;
      }
    });

    return css;
  });

  const cssClearButton = computed(() => {
    let css = 'absolute inset-y-0 right-0 flex items-center pr-2 cursor-pointer text-gray-400 hover:text-gray-600 dark:hover:text-gray-300';
    return css;
  });

  const cssLabel = computed(() => {
    let css = null;

    if(props.disabled) {
      css = 'input-label-disabled';
    } else {
      css = 'input-label';
    }

    return `${css} input-${props.variant}`;
  });

  // Handle input change
  const handleInput = (event) => {
    emit('update:modelValue', event.target.value);
  };

  // Handle clear button click
  const handleClear = () => {
    emit('update:modelValue', '');
    emit('clear');
  };
</script>

<template>
  <div :class="['relative w-auto mt-3.5', wrapperSize]">
    <input 
      :id="id" 
      type="text" 
      :class="cssInput" 
      :placeholder="placeholder"
      :disabled="disabled" 
      :value="modelValue"
      @input="handleInput"
    />

    <label :class="cssLabel">{{ label }}</label>
    
    <!-- Icon (left side) -->
    <span :class="cssIcon">
      <Icon v-if="icon" :icon="icon" :class="['text-slate-400',  size ? sizesInputIcons[size] : sizesInputIcons['md']]" />
    </span>

    <!-- Clear button (right side) -->
    <span v-if="showClearButton" :class="cssClearButton" @click="handleClear">
      <Icon icon="fluent:dismiss-20-regular" :class="[size ? sizesInputIcons[size] : sizesInputIcons['md']]" />
    </span>
  </div>
</template>

<style scoped>

</style>
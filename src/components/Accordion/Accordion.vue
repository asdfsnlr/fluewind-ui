<script setup>
import './accordion.css';
import { Icon } from "@iconify/vue";
import { computed, ref } from 'vue';

// define props
const props = defineProps({
  chevronPosition: { type: String, default: 'before' },
  hover: { type: Boolean, default: false },
  variant: { type: String, default: 'important' },
  icon: { type: String, default: null },
  underlined: { type: Boolean, default: false },
  title: { type: String, default: 'Text' }
});

// refs
const collapsed = ref(false);

// computed
const chevron = computed(() => {
  const chevronMap = {
    before: { true: 'fluent:chevron-down-12-regular', false: 'fluent:chevron-right-12-regular' },
    after: { true: 'fluent:chevron-up-12-regular', false: 'fluent:chevron-down-12-regular' }
  };
  return chevronMap[props.chevronPosition][collapsed.value];
});

const hoverVariant = computed(() => {
  if (props.hover) {
    return `accordion-hover-${props.hover}`;
  }
  return null;
});

// methods
const toggleAccordion = (e) => {
  e.preventDefault();
  // search for the closest div parent
  let parent = e.target.closest('div');
  // inside the parent search for the first div with the class accordion-content
  let content = parent.querySelector('.accordion-content');
  // if collapsed is true, add the class show, otherwise remove it
  collapsed.value = !collapsed.value;
  if(collapsed.value) {
    content.classList.remove('accordion-content-hide');
    content.classList.add('accordion-content-show');
  } else {
    content.classList.remove('accordion-content-show');
    content.classList.add('accordion-content-hide');
  }
};

</script>

<template>
  <div class="flex-col w-full h-full justify-start items-stretch">
    <a @click="toggleAccordion" href="#"
       :class="['accordion-title', { 'accordion-title-underlined': underlined}]">
      <Icon v-if="chevronPosition === 'before'" class="flex-shrink mr-1 size-5"
            :icon="chevron" />
      <header class="flex-grow font-semibold flex items-center gap-1">
        <slot name="title">
          <Icon class="mx-0.5" :icon="icon" />
          {{ title }}
        </slot>
      </header>
      <Icon v-if="chevronPosition === 'after'" class="flex-shrink ml-1 size-5"
            :icon="chevron" />
    </a>
    <div :class="['accordion-content', 'accordion-content-hide']">
      <slot name="content">
        <p class="text-sm text-gray-500">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </slot>
    </div>
  </div>
</template>

<style scoped>

</style>
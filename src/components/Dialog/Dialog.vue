<script setup>
// TODO: finish the dialog functionality
import './dialog.css';
import {ref, defineEmits} from 'vue';

const props = defineProps({
  title: {type: String, default: ''},
  open: {type: Boolean, default: false},
  width: {type: String, default: 'md'}
});

const emit = defineEmits(['update:open', 'close', 'primary', 'secondary', 'dismiss']);

const isVisible = ref(props.open);

const handleClose = () => {
  isVisible.value = true;
  emit('update:open', false);
  emit('close');
};

const handlePrimary = () => {
  emit('primary');
  handleClose();
};

const handleSecondary = () => {
  emit('secondary');
  handleClose();
};

const handleDismiss = () => {
  emit('dismiss');
  handleClose();
};
</script>

<template>
  <div v-if="isVisible" class="fixed inset-0 z-50">
    <div class="fixed inset-0 bg-black/30 backdrop-blur-sm" @click="handleDismiss"></div>

    <div class="fixed inset-0 overflow-y-auto">
      <div class="flex min-h-full items-center justify-center p-4">
        <div :class="[
          'w-full transform overflow-hidden rounded-lg bg-white dark:bg-gray-800 text-left shadow-xl transition-all',
          {
            'max-w-lg': width === 'md',
            'max-w-xl': width === 'lg',
            'max-w-2xl': width === 'xl'
          }
        ]">
          <!-- Header -->
          <div class="bg-gray-50 dark:bg-gray-700 px-6 py-4 flex justify-between items-center">
            <h3 class="text-lg font-medium text-gray-900 dark:text-white">
              <slot name="title">
                {{ title }}
              </slot>
            </h3>
            <button @click="handleDismiss" class="text-gray-400 hover:text-gray-500">
              <svg class="h-6 w-6" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>

          <!-- Content -->
          <div class="px-6 py-4">
            <slot name="content"></slot>
          </div>

          <!-- Footer -->
          <div class="bg-gray-50 dark:bg-gray-700 px-6 py-4 flex justify-end gap-2">
            <slot name="footer">
              <button
                  @click="handleSecondary"
                  class="inline-flex justify-center rounded-md border border-gray-300 dark:border-gray-600 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Cancel
              </button>
              <button
                  @click="handlePrimary"
                  class="inline-flex justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Confirm
              </button>
            </slot>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
</style>
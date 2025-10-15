<script setup>
  import './messageBar.css'
  import {Icon} from "@iconify/vue";
  import {computed, ref, watch} from "vue";

  const variant = ref('error');
  const message = ref('And error ocurred');
  const duration = ref(null);
  const isVisible = ref(false);

  let onCallback = null;

  const iconTypes = ref({
    error: 'fluent:shield-error-28-regular',
    warning: 'fluent:warning-28-regular',
    success: 'fluent:checkmark-circle-32-regular',
    info: 'fluent:info-28-regular'
  });

  // computed
  const applyCss = computed(() => {
    const visibilityClass = isVisible.value ? 'message-bar-show' : 'message-bar-hide';
    return `message-bar ${visibilityClass} message-bar-${variant.value}`
  });
  const iconType = computed(() => {
    return iconTypes.value[variant.value];
  });
  const iconCss = computed(() => {
    switch (variant.value) {
      case 'error':
        return 'text-red-600';
      case 'warning':
        return 'text-orange-600';
      case 'success':
        return 'text-green-600';
      case 'info':
        return 'text-cyan-600';
      default:
        return 'text-gray-600';
    }
  });
  const closeAccent = computed(() => {
    switch (variant.value) {
      case 'error':
        return 'hover:bg-red-300';
      case 'warning':
        return 'hover:bg-orange-300';
      case 'success':
        return 'hover:bg-green-300';
      case 'info':
        return 'hover:bg-cyan-300';
      default:
        return 'hover:bg-gray-300'
    }
  });

  // methods

  const handleAutoDismissible = (duration) => {
    // remove the message-bar-hide class
    let messageBar = document.querySelector('.message-bar');
    if(messageBar !== undefined && messageBar !== null) {
      messageBar.classList.remove('message-bar-hide');
      messageBar.classList.add('message-bar-show');
    }
    else throw new Error('Message bar not found');

    // check if the message has duration (indicates that it is automated).
    if(duration > 0) {
      setTimeout(() => {
        // add a transformation to the message bar on the y-axis
        let messageBar = document.querySelector('.message-bar');
        if(messageBar !== undefined && messageBar !== null)
          messageBar.classList.add('message-bar-hide');
        else throw new Error('Message bar not found');
      }, duration);
    }
  };

  const handleClose = () => {
    isVisible.value = false;
    if(onCallback && typeof onCallback === 'function') {
      onCallback();
    }
  };

  const handleDismiss = () => {
    if (duration && duration.value > 0) {
      if (onCallback && typeof onCallback === 'function') {
        setTimeout(() => {
          isVisible.value = false;
          onCallback();
        }, duration.value);
      }
    }
  };

  const showMessage = (msg, type, timeout, callback) => {
    message.value = msg;
    variant.value = type;
    duration.value = timeout;
    onCallback = callback;
    isVisible.value = true;
    handleDismiss(callback);
  }

  // define exposed
  defineExpose({
    showMessage
  });


</script>

<template>
  <div :class="applyCss">
    <div class="flex justify-start items-center gap-3">
      <div class="flex-shrink flex items-center rounded-full p-0.5">
        <Icon  :icon="iconType" :class="['size-6', iconCss]" />
      </div>
      <div class="flex-grow flex-col items-center">
        {{ message }}
      </div>
      <div v-if="!duration > 0" class="flex-shrink flex items-center">
        <button :class="['rounded-full p-1 hover:cursor-pointer', closeAccent]" @click="handleClose">
          <Icon icon="fluent:dismiss-24-filled" />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
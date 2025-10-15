<script setup>
import Button from "@/components/Button/Button.vue";
import { Icon } from "@iconify/vue";

const props = defineProps({
  currentPage: {
    type: Number,
    required: true
  },
  totalPages: {
    type: Number,
    required: true
  },
  // Pass the computed table size class string, e.g., sizeClasses.table
  sizeClass: {
    type: String,
    default: ''
  },
  // Controls which styling variant to use (top vs bottom)
  position: {
    type: String,
    default: 'bottom',
    validator: (v) => ['top', 'bottom'].includes(v)
  }
});

const emit = defineEmits(['go-to-page']);

const goToFirst = () => emit('go-to-page', 1);
const goToPrev = () => emit('go-to-page', props.currentPage - 1);
const goToNext = () => emit('go-to-page', props.currentPage + 1);
const goToLast = () => emit('go-to-page', props.totalPages);
</script>

<template>
  <div class="pagination-container">
    <!-- First -->
    <Button
      :link="position === 'top'"
      :subtle="position !== 'top'"
      :disabled="currentPage === 1"
      @click="goToFirst"
      title="Primera pagina"
    >
      <Icon icon="fluent:chevron-double-left-20-filled" />
    </Button>

    <!-- Previous -->
    <Button
      :link="position === 'top'"
      :subtle="position !== 'top'"
      :disabled="currentPage === 1"
      @click="goToPrev"
      title="Pagina anterior"
    >
      <Icon icon="fluent:chevron-left-20-filled" />
    </Button>

    <span :class="['pagination-text', sizeClass]">
      Pagina {{ currentPage }} de {{ totalPages }}
    </span>

    <!-- Next -->
    <Button
      subtle
      :disabled="currentPage === totalPages"
      @click="goToNext"
      title="Pagina siguiente"
    >
      <Icon icon="fluent:chevron-right-20-filled" />
    </Button>

    <!-- Last -->
    <Button
      subtle
      :disabled="currentPage === totalPages"
      @click="goToLast"
      title="Ultima pagina"
    >
      <Icon icon="fluent:chevron-double-right-20-filled" />
    </Button>
  </div>
</template>

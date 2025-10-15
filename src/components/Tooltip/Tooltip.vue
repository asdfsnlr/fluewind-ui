<script setup>
import './tooltip.css';
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue';

// define props
const props = defineProps({
  text: { type: String, default: 'Texto de prueba para evaluar el funcionamiento del tooltip' },
  // preferred position: 'top' | 'right' | 'bottom' | 'left'
  position: { type: String, default: 'left' },
  variant: { type: String, default: 'important' }
});

const wrapperRef = ref(null);
const tooltipRef = ref(null);
const open = ref(false);
const coords = ref({ top: 0, left: 0 });
const actualPos = ref(props.position);

const tooltipClasses = computed(() => {
  return ['tooltip-surface', `tooltip-${props.variant}`, open.value ? 'tooltip-open' : ''];
});

const show = async () => {
  open.value = true;
  await nextTick();
  computePlacement();
};

const hide = () => {
  open.value = false;
};

const computePlacement = () => {
  const trigger = wrapperRef.value;
  const tip = tooltipRef.value;
  if (!trigger || !tip) return;
  const tRect = trigger.getBoundingClientRect();
  // ensure tooltip has dimensions
  const tipRect = tip.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  // preferred order: preferred, then others clockwise
  const order = (() => {
    const p = props.position;
    if (p === 'top') return ['top', 'right', 'bottom', 'left'];
    if (p === 'right') return ['right', 'bottom', 'left', 'top'];
    if (p === 'bottom') return ['bottom', 'left', 'top', 'right'];
    return ['left', 'top', 'right', 'bottom'];
  })();

  let placed = false;
  for (const pos of order) {
    let top = 0, left = 0;
    const gap = 8; // 0.5rem
    if (pos === 'top') {
      top = tRect.top - tipRect.height - gap;
      left = tRect.left + (tRect.width - tipRect.width) / 2;
    } else if (pos === 'bottom') {
      top = tRect.bottom + gap;
      left = tRect.left + (tRect.width - tipRect.width) / 2;
    } else if (pos === 'right') {
      top = tRect.top + (tRect.height - tipRect.height) / 2;
      left = tRect.right + gap;
    } else if (pos === 'left') {
      top = tRect.top + (tRect.height - tipRect.height) / 2;
      left = tRect.left - tipRect.width - gap;
    }

    // check viewport fit with small margins
    const margin = 4;
    const fits = top >= margin && left >= margin && (top + tipRect.height) <= (vh - margin) && (left + tipRect.width) <= (vw - margin);
    if (fits) {
      coords.value = { top: Math.round(top + window.scrollY), left: Math.round(left + window.scrollX) };
      actualPos.value = pos;
      placed = true;
      break;
    }
  }

  if (!placed) {
    // fallback: clamp within viewport relative to preferred bottom-right
    let top = Math.min(Math.max(4, tRect.bottom + 8), vh - tipRect.height - 4);
    let left = Math.min(Math.max(4, tRect.left), vw - tipRect.width - 4);
    coords.value = { top: Math.round(top + window.scrollY), left: Math.round(left + window.scrollX) };
    actualPos.value = props.position;
  }
};

const onScrollOrResize = () => {
  if (open.value) computePlacement();
};

onMounted(() => {
  window.addEventListener('scroll', onScrollOrResize, true);
  window.addEventListener('resize', onScrollOrResize);
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScrollOrResize, true);
  window.removeEventListener('resize', onScrollOrResize);
});
</script>

<template>
  <div ref="wrapperRef" class="inline-flex relative align-middle" @mouseenter="show" @mouseleave="hide" @focusin="show" @focusout="hide">
    <slot>
      Tooltip
    </slot>
    <Teleport to="body">
      <div v-show="open" ref="tooltipRef"
           :class="tooltipClasses"
           :data-pos="actualPos"
           :style="{ position: 'absolute', top: coords.top + 'px', left: coords.left + 'px' }">
        <slot name="text">
          {{ props.text }}
        </slot>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>

</style>
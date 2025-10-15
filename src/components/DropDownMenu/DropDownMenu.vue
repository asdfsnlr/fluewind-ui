<script setup>
//TODO: improve slot support
import "./dropdownmenu.css";
import {Icon} from "@iconify/vue";
import {computed, onMounted, ref, defineEmits, nextTick} from "vue";
import {sizes} from "@/composables/useSizing.js";

const sizeClasses = ref({...sizes});
// define props
const props = defineProps({
  id: { type: String, required: true },
  label: { type: String, default: 'Button' },
  variant: { type: String, default: 'secondary' },
  subtle: { type: Boolean, default: false },
  outline: { type: Boolean, default: false },
  icon: { type: String, default: null },
  iconOnly: { type: Boolean, default: false },
  size: { type: String, default: 'md' },
  round: { type: String, default: 'left' },
  rounded: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  chevronDirection: { type: String, default: 'right-down' },
  hideChevron: { type: Boolean, default: false },
  // options can be array of strings or objects with shape:
  // { value?: any, label?: string, text?: string, icon?: string, subtext?: string, subtitle?: string, description?: string }
  options: { type: Array, default: () => ['Item 1', 'Item 2', 'Item 3 es de la suerte'] }
});

const applyCss = computed(() => {
  let css = `btn-${props.variant}`;
  if(!props.disabled) {
    css += ` btn-${props.variant}-hover`;
    css += ` btn-${props.variant}-pressed`;
  } else {
    css += ` btn-${props.variant}-disabled`;
  }

  props.size
      ? css += ' ' + sizeClasses.value[props.size]
      : css += ' ' + sizeClasses.value['md'];

  if(props.rounded) {
    css += ' rounded-md';
  } else {
    props.round === 'left'
        ? css += ' rounded-l-md' : css += ' rounded-r-md';
  }
  props.rounded ? css += ' rounded-md' : css += '';


  css += ' font-semibold px-2 py-1';
  css += ' peer';
  return css;
})

//computed
const ddCss = computed(() => {
  let css = props.size;
  css += ' font-light px-3 py-1';
  css += ' block whitespace-nowrap';
  if(props.variant) {
    css += ` cursor-pointer dropdown-hover-${props.variant}`;
  } else {
    if(props.subtle) {
      css += ' dropdown-hover-subtle';
    }
    if(props.outline) {
      css += ' dropdown-hover-outline';
    }
  }


  return css;
});

const chevronPos = computed(() => {
  return props.chevronDirection.split('-')[0];
});
const chevronDir = computed(() => {
  let chevron = props.chevronDirection.split('-')[1];
  return `mdi:chevron-${chevron}`;
});

// helpers
const isString = (item) => typeof item === 'string' || typeof item === 'number' || typeof item === 'boolean';
const getLabel = (item) => {
  if (isString(item)) return String(item);
  return item?.label ?? item?.text ?? (item?.value != null ? String(item.value) : '');
};
const getIcon = (item) => {
  if (isString(item)) return null;
  return item?.icon ?? null;
};
const getSubtext = (item) => {
  if (isString(item)) return null;
  return item?.subtext ?? item?.subtitle ?? item?.description ?? null;
};
const getEmitValue = (item) => {
  if (isString(item)) return item;
  return Object.prototype.hasOwnProperty.call(item, 'value') ? item.value : item;
};
const getKey = (item, idx) => {
  if (!isString(item) && Object.prototype.hasOwnProperty.call(item, 'value')) return `opt-${String(item.value)}`;
  return `opt-${idx}-${getLabel(item)}`;
};

// handlers & methods
const emit = defineEmits(['select']);
const open = ref(false);
const openUp = ref(false);
const alignRight = ref(false);
const btnRef = ref(null);
const menuRef = ref(null);

const computePlacement = () => {
  const btn = btnRef.value;
  const menu = menuRef.value;
  if (!btn || !menu) return;

  const btnRect = btn.getBoundingClientRect();
  const menuWidth = menu.offsetWidth || 0;
  const menuHeight = menu.offsetHeight || 0;
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  // Vertical: prefer down; flip up if it would overflow and there is space above
  const wouldOverflowBottom = btnRect.bottom + menuHeight > vh;
  const hasSpaceAbove = btnRect.top - menuHeight > 0;
  openUp.value = wouldOverflowBottom && hasSpaceAbove;

  // Horizontal: derive preferred from chevron position, then correct if overflowing
  const preferRightAlign = props.chevronDirection.split('-')[0] === 'left'; // right align when chevron on left
  let rightAligned = preferRightAlign;

  // If left-aligned but would overflow right, align right
  const wouldOverflowRight = btnRect.left + menuWidth > vw;
  if (!rightAligned && wouldOverflowRight) {
    rightAligned = true;
  }
  // If right-aligned but would overflow left, align left
  const wouldOverflowLeft = btnRect.right - menuWidth < 0;
  if (rightAligned && wouldOverflowLeft) {
    rightAligned = false;
  }
  alignRight.value = rightAligned;
};

const toggleDropdown = async () => {
  open.value = !open.value;
  if (open.value) {
    await nextTick();
    computePlacement();
  }
};

const selected = (e, item) => {
  e.preventDefault();
  open.value = false;
  emit('select', getEmitValue(item));
};

onMounted(() => {
  if (props['id'] === undefined || props['id'] === null) {
    throw 'DropDownMenu: Se debe especificar un id para el componente';
  }
  // close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    const btn = btnRef.value;
    const menu = menuRef.value;
    if (!btn || !menu) return;
    if (!menu.contains(e.target) && !btn.contains(e.target)) {
      open.value = false;
    }
  });
});
</script>

<template>
  <div class="relative inline-block text-left">
    <div class="group">
      <button ref="btnRef" :id="'_btn' + props.id" :disabled="disabled" :class="applyCss" @click="toggleDropdown">
        <div class="flex justify-between items-center gap-1">
          <slot>
            <Icon v-if="!props.hideChevron && chevronPos === 'left'" :icon="chevronDir"></Icon>
            <Icon v-if="icon" :icon="icon" ></Icon>
            <span v-if="!iconOnly" class="capitalize">{{label}}</span>
            <Icon v-if="!props.hideChevron && chevronPos === 'right'" :icon="chevronDir"></Icon>
          </slot>
        </div>
      </button>
      <div ref="menuRef" :id="props.id" :class="[
        'z-40 dropdown',
        { 'rounded-md': props.rounded },
        { 'dropdown-show': open },
        alignRight ? 'drop-right' : 'drop-left',
        openUp ? 'dropdown-up' : 'dropdown-down'
      ]">
        <div v-for="(item, idx) in options" :key="getKey(item, idx)" :class="ddCss" @click="selected($event,item)">
          <div class="flex justify-start items-center gap-2 text-left">
            <div v-if="getIcon(item)" class="flex-shrink-0">
              <Icon :icon="getIcon(item)"></Icon>
            </div>
            <div class="flex-grow min-w-0">
              <div class="truncate">{{ getLabel(item) }}</div>
              <div v-if="getSubtext(item)" class="text-xs truncate">{{ getSubtext(item) }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
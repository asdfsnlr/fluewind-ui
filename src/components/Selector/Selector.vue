<script setup>
import './selector.css';
import { computed, onMounted } from 'vue';
import { Icon } from '@iconify/vue';

// define props
const props = defineProps({
  id: { type: String, required: true },
  label: { type: String, default: 'Selector' },
  size: { type: String, default: 'md' },
  variant: { type: String, default: 'primary' },
  disabled: { type: Boolean, default: false },
  // modelValue can be a primitive (value) or an option object
  modelValue: { type: [Object, String, Number, Boolean, null], default: null },
  // options can be array of strings or objects with shape:
  // { value?: any, label?: string, text?: string, icon?: string, subtext?: string, subtitle?: string, description?: string }
  options: { type: Array, default: () => [] }
});

// emits
const emit = defineEmits(['update:modelValue']);

// helpers
const isPrimitive = (v) => ['string', 'number', 'boolean'].includes(typeof v);
const isStringish = (item) => isPrimitive(item);
const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj ?? {}, key);
const getLabel = (item) => {
  if (item == null) return '';
  if (isStringish(item)) return String(item);
  return item?.label ?? item?.text ?? (hasOwn(item, 'value') ? String(item.value) : '');
};
const getIcon = (item) => {
  if (item == null || isStringish(item)) return null;
  return item?.icon ?? null;
};
const getSubtext = (item) => {
  if (item == null || isStringish(item)) return null;
  return item?.subtext ?? item?.subtitle ?? item?.description ?? null;
};
const getEmitValue = (item) => {
  if (isStringish(item)) return item;
  return hasOwn(item, 'value') ? item.value : item;
};
const getKey = (item, idx) => {
  if (!isStringish(item) && hasOwn(item, 'value')) return `opt-${String(item.value)}`;
  return `opt-${idx}-${getLabel(item)}`;
};
const isUrl = (str) => typeof str === 'string' && /^(https?:)?\/\//.test(str);

// appended helpers: support a generic `appended` string (iconify name, URL image, or plain text)
// and explicit fields: appendedIcon, appendedImage/appendedAvatar, appendedText
const getAppended = (item) => {
  if (item == null || isStringish(item)) return null;
  // explicit precedence
  if (item.appendedIcon) return { type: 'icon', value: item.appendedIcon };
  if (item.appendedImage) return { type: 'image', value: item.appendedImage };
  if (item.appendedAvatar) return { type: 'image', value: item.appendedAvatar };
  if (item.appendedText != null) return { type: 'text', value: String(item.appendedText) };

  const ap = item.appended;
  if (ap == null) return null;
  if (typeof ap === 'string') {
    if (isUrl(ap)) return { type: 'image', value: ap };
    // heuristic: strings containing ':' are likely iconify icon names
    if (ap.includes(':')) return { type: 'icon', value: ap };
    return { type: 'text', value: ap };
  }
  return null;
};

// resolve currently selected option from modelValue
const selectedOption = computed(() => {
  const opts = props.options || [];
  const mv = props.modelValue;
  if (mv == null) return null;

  // if primitive, find by value equality
  if (isPrimitive(mv)) {
    for (const it of opts) {
      if (isStringish(it) && it === mv) return it;
      if (!isStringish(it) && hasOwn(it, 'value') && it.value === mv) return it;
    }
    return mv; // fallback display
  }

  // object: try reference first
  if (opts.includes(mv)) return mv;
  // try match by value
  if (hasOwn(mv, 'value')) {
    for (const it of opts) {
      if (!isStringish(it) && hasOwn(it, 'value') && it.value === mv.value) return it;
    }
  }
  return mv; // unknown object, best effort
});

// methods
const toggleSelector = (event) => {
  event.preventDefault();
  if (props.disabled) return;
  const selectorList = document.querySelector(`#${props.id} .selector-list`);
  if (selectorList) {
    selectorList.classList.toggle('selector-list-show');
  }
};
const selected = (event, option) => {
  event.preventDefault();
  emit('update:modelValue', getEmitValue(option));
  const selectorList = document.querySelector(`#${props.id} .selector-list`);
  if (selectorList) {
    selectorList.classList.remove('selector-list-show');
  }
};

// hooks
onMounted(() => {
  if (props['id'] === undefined || props['id'] === null) {
    throw 'Selector: Se debe especificar un id para el componente';
  }
  // close dropdown when clicking outside the list
  document.addEventListener('click', (e) => {
    const target = e.target;
    const selectorElement = document.querySelector(`#${props.id}`);

    if (selectorElement && !selectorElement.contains(target)) {
      const selectorList = document.querySelector(`#${props.id} .selector-list`);
      if (selectorList) {
        selectorList.classList.remove('selector-list-show');
      }
    }
  });
});
</script>

<template>
  <div class="w-full">
    <div :id="id" class="relative mt-1">
      <label :for="id" class="selector-label">{{ label }}</label>
      <button :class="['selector', `selector-focus-${variant}`]" :disabled="disabled" @click="toggleSelector($event)">
        <span class="flex items-center min-w-0">
          <!-- Icon: supports iconify name or image URL -->
          <template v-if="getIcon(selectedOption)">
            <Icon v-if="!isUrl(getIcon(selectedOption))" class="h-5 w-5 flex-shrink-0" :icon="getIcon(selectedOption)" />
            <img v-else class="h-5 w-5 flex-shrink-0 rounded-full" :src="getIcon(selectedOption)" alt="" />
          </template>
          <span class="ml-3 block truncate">
            {{ getLabel(selectedOption) || label }}
          </span>
        </span>
        <span class="selector-caret">
          <svg :class="[`selector-caret-svg-${variant}`]" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M10 3a.75.75 0 01.55.24l3.25 3.5a.75.75 0 11-1.1 1.02L10 4.852 7.3 7.76a.75.75 0 01-1.1-1.02l3.25-3.5A.75.75 0 0110 3zm-3.76 9.2a.75.75 0 011.06.04l2.7 2.908 2.7-2.908a.75.75 0 111.1 1.02l-3.25 3.5a.75.75 0 01-1.1 0l-3.25-3.5a.75.75 0 01.04-1.06z" clip-rule="evenodd" />
          </svg>
        </span>
      </button>
      <ul class="selector-list">
        <li
          v-for="(item, idx) in options"
          :key="getKey(item, idx)"
          :class="['cursor-pointer', 'selector-item', `selector-item-hover-${variant}`]"
          @click="selected($event, item)"
        >
          <div class="flex items-center cursor-pointer min-w-0 gap-2">
            <template v-if="getIcon(item)">
              <Icon v-if="!isUrl(getIcon(item))" class="h-5 w-5 flex-shrink-0" :icon="getIcon(item)" />
              <img v-else class="h-5 w-5 flex-shrink-0 rounded-full" :src="getIcon(item)" alt="" />
            </template>
            <div class="ml-1 min-w-0">
              <div class="block truncate font-normal">{{ getLabel(item) }}</div>
              <div v-if="getSubtext(item)" class="text-xs truncate ">{{ getSubtext(item) }}</div>
            </div>
            <!-- Appended element on the right side of option -->
            <div v-if="getAppended(item)" class="ml-auto pl-2 flex items-center shrink-0">
              <template v-if="getAppended(item).type === 'icon'">
                <Icon class="h-5 w-5" :icon="getAppended(item).value" />
              </template>
              <template v-else-if="getAppended(item).type === 'image'">
                <img class="h-5 w-5 rounded-full" :src="getAppended(item).value" alt="" />
              </template>
              <template v-else>
                <span class="text-xs truncate">{{ getAppended(item).value }}</span>
              </template>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>

</style>
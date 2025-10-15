<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  title: { type: String, default: '' },
  description: { type: String, default: '' },
  code: { type: String, default: '' },
  language: { type: String, default: 'html' },
  initiallyOpenCode: { type: Boolean, default: false }
});

const activeTab = ref(props.initiallyOpenCode ? 'code' : 'preview');
const canCopy = computed(() => !!props.code && props.code.length > 0);

const copyLabel = ref('Copiar');
const copy = async () => {
  if (!canCopy.value) return;
  try {
    await navigator.clipboard.writeText(props.code);
    const prev = copyLabel.value;
    copyLabel.value = 'Copiado!';
    setTimeout(() => copyLabel.value = prev, 1200);
  } catch {}
};
</script>

<template>
  <div class="rounded-lg border border-gray-200 dark:border-slate-800 overflow-hidden">
    <div class="flex items-center justify-between px-3 py-2 bg-gray-50 dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700">
      <div class="min-w-0">
        <h4 v-if="title" class="text-sm font-medium text-slate-800 dark:text-slate-100 truncate">{{ title }}</h4>
        <p v-if="description" class="text-xs text-slate-600 dark:text-slate-300 truncate">{{ description }}</p>
      </div>
      <div class="flex items-center gap-1 text-xs">
        <button :class="['px-2 py-1 rounded', activeTab==='preview' ? 'bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 text-slate-800 dark:text-slate-100' : 'text-slate-600 dark:text-slate-300 hover:bg-white/40 dark:hover:bg-slate-700/40']" @click="activeTab='preview'">Vista</button>
        <button :class="['px-2 py-1 rounded', activeTab==='code' ? 'bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 text-slate-800 dark:text-slate-100' : 'text-slate-600 dark:text-slate-300 hover:bg-white/40 dark:hover:bg-slate-700/40']" @click="activeTab='code'">Código</button>
        <button v-if="canCopy" class="ml-1 px-2 py-1 rounded text-slate-600 dark:text-slate-300 hover:bg-white/40 dark:hover:bg-slate-700/40" @click="copy">{{ copyLabel }}</button>
      </div>
    </div>

    <div v-show="activeTab==='preview'" class="p-4">
      <slot />
    </div>

    <div v-show="activeTab==='code'" class="p-0 bg-gray-900 text-gray-100 text-xs overflow-auto">
      <pre class="m-0 p-4 whitespace-pre leading-relaxed"><code>{{ code }}</code></pre>
    </div>
  </div>
</template>

<style scoped>
</style>

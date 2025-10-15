<script setup>
import {Icon} from "@iconify/vue";
import {useTheme} from "@/composables/useTheme.js";
import {computed} from "vue";

const { isDark, themeMode, toggleTheme, getThemeInfo } = useTheme();

const currentTheme = computed(() => getThemeInfo());

const getIconClass = (iconType) => {
  const baseClass = "absolute inset-0 w-4 h-4 transition-all duration-300";
  
  switch(iconType) {
    case 'sun':
      return `${baseClass} text-yellow-500 ${
        themeMode.value === 'light' ? 'opacity-100 rotate-0' : 'opacity-0 rotate-90'
      }`;
    case 'moon':
      return `${baseClass} text-blue-400 ${
        themeMode.value === 'dark' ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90'
      }`;
    case 'system':
      return `${baseClass} ${
        themeMode.value === 'system' ? 'opacity-100 rotate-0' : 'opacity-0 rotate-180'
      } ${isDark.value ? 'text-fluent-300' : 'text-gray-600'}`;
    default:
      return `${baseClass} opacity-0`;
  }
};
</script>

<template>
  <button
      @click="toggleTheme"
      class="p-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200 rounded"
      :title="currentTheme.title"
  >
    <div class="relative w-4 h-4">
      <!-- Sol (Light) -->
      <Icon
          icon="fluent:weather-sunny-28-filled"
          :class="getIconClass('sun')"
      />
      <!-- Luna (Dark) -->
      <Icon
          icon="fluent:weather-moon-28-filled"
          :class="getIconClass('moon')"
      />
      <!-- Monitor (System) -->
      <Icon
          icon="fluent:desktop-24-regular"
          :class="getIconClass('system')"
      />
    </div>
  </button>
</template>

<style scoped>
</style>
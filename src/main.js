import './assets/main.css'
import { createApp } from 'vue'
import App from './App.vue'
import {useTheme} from "@/composables/useTheme.js";

const app = createApp(App);

// Initialize theme
const { initTheme } = useTheme();
initTheme();

app.mount('#app')

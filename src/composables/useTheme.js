import {ref, watch} from "vue";

const themeMode = ref('system'); // 'light', 'dark', 'system'
const isDark = ref(false);

export function useTheme() {

    // Initialize theme from localStorage or system preference.
    const initTheme = () => {
        const savedTheme = localStorage.getItem('theme');
        if(savedTheme && ['light', 'dark', 'system'].includes(savedTheme)) {
            themeMode.value = savedTheme;
        } else {
            themeMode.value = 'system';
        }
        applyTheme();
        
        // Listen for system theme changes
        if(themeMode.value === 'system') {
            watchSystemTheme();
        }
    }

    // Watch for system theme changes
    const watchSystemTheme = () => {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handleSystemThemeChange = (e) => {
            if(themeMode.value === 'system') {
                isDark.value = e.matches;
                applyTheme();
            }
        };
        
        mediaQuery.addEventListener('change', handleSystemThemeChange);
        return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
    }

    // Apply theme to the html document
    const applyTheme = () => {
        if(themeMode.value === 'system') {
            isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches;
        } else {
            isDark.value = themeMode.value === 'dark';
        }
        
        if(isDark.value) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }

    // Cycle through theme modes
    const toggleTheme = () => {
        const modes = ['light', 'dark', 'system'];
        const currentIndex = modes.indexOf(themeMode.value);
        const nextIndex = (currentIndex + 1) % modes.length;
        themeMode.value = modes[nextIndex];
        
        applyTheme();
        
        // Set up system theme watching if switched to system mode
        if(themeMode.value === 'system') {
            watchSystemTheme();
        }
    }

    // Set a specific theme
    const setTheme = (theme) => {
        if(['light', 'dark', 'system'].includes(theme)) {
            themeMode.value = theme;
            applyTheme();
            
            if(theme === 'system') {
                watchSystemTheme();
            }
        }
    }

    // Get current theme info
    const getThemeInfo = () => {
        switch(themeMode.value) {
            case 'light':
                return { mode: 'light', icon: 'fluent:weather-sunny-28-filled', title: 'Tema claro' };
            case 'dark':
                return { mode: 'dark', icon: 'fluent:weather-moon-28-filled', title: 'Tema oscuro' };
            case 'system':
                return { 
                    mode: 'system', 
                    icon: isDark.value ? 'fluent:desktop-28-filled' : 'fluent:desktop-28-filled', 
                    title: 'Tema del sistema'
                };
            default:
                return { mode: 'system', icon: 'fluent:desktop-28-filled', title: 'Tema del sistema' };
        }
    }

    // watch for changes and set it to localStorage
    watch(themeMode, (newValue) => {
        localStorage.setItem('theme', newValue);
    });

    return {
        isDark,
        themeMode,
        toggleTheme,
        setTheme,
        initTheme,
        getThemeInfo
    }
}
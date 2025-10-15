<script setup>
import MessageBar from "@/components/MessageBar/MessageBar.vue";
import ThemeToggle from "@/components/ThemeToggle.vue";
import { onMounted, ref } from "vue";

// Pages demonstrating each component family
import ButtonsPage from "@/pages/ButtonsPage.vue";
import CheckBoxesPage from "@/pages/CheckBoxesPage.vue";
import AvatarsPage from "@/pages/AvatarsPage.vue";
import TooltipsPage from "@/pages/TooltipsPage.vue";
import AccordionsPage from "@/pages/AccordionsPage.vue";
import CompundButtonsPage from "@/pages/CompundButtonsPage.vue";
import InputsPage from "@/pages/InputsPage.vue";
import SelectorsPage from "@/pages/SelectorsPage.vue";
import DropDownMenusPage from "@/pages/DropDownMenusPage.vue";
import SkeletonsPage from "@/pages/SkeletonsPage.vue";
import DataGridsPage from "@/pages/DataGridsPage.vue";

const msgBar = ref(null);

onMounted(() => {
  // Example message to showcase the MessageBar component
  msgBar.value?.showMessage(
    'Bienvenido a Fluewind UI — esta página actúa como una documentación viva con ejemplos interactivos.',
    'info'
  );
});
</script>

<template>
  <!-- Global helpers -->
  <MessageBar ref="msgBar" />

  <!-- Sticky top bar with theme toggle -->
  <header class="sticky top-0 z-30 backdrop-blur bg-white/60 dark:bg-slate-900/60 border-b border-gray-200 dark:border-slate-800">
    <div class="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
      <h1 class="text-base sm:text-lg font-semibold text-slate-800 dark:text-slate-100">Fluewind UI Docs</h1>
      <ThemeToggle />
    </div>
  </header>

  <!-- Main layout: sidebar (TOC) + content -->
  <main class="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-[16rem_1fr] gap-6">
    <!-- Sidebar TOC on large screens -->
    <aside class="hidden lg:block">
      <nav class="sticky top-20">
        <p class="px-2 pb-2 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-4 00">Contenido</p>
        <ul class="space-y-1 text-sm">
          <li><a href="#buttons" class="block px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-slate-800">Botones</a></li>
          <li><a href="#checkboxes" class="block px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-slate-800">CheckBoxes</a></li>
          <li><a href="#avatars" class="block px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-slate-800">Avatares</a></li>
          <li><a href="#tooltips" class="block px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-slate-800">Tooltips</a></li>
          <li><a href="#accordions" class="block px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-slate-800">Acordeones</a></li>
          <li><a href="#compound-buttons" class="block px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-slate-800">Botones Compuestos</a></li>
          <li><a href="#inputs" class="block px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-slate-800">Inputs</a></li>
          <li><a href="#selectors" class="block px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-slate-800">Selectores</a></li>
          <li><a href="#dropdowns" class="block px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-slate-800">Menús Desplegables</a></li>
          <li><a href="#skeletons" class="block px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-slate-800">Skeletons</a></li>
          <li><a href="#datagrids" class="block px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-slate-800">Data Grids</a></li>
        </ul>
      </nav>
    </aside>

    <!-- Content -->
    <section class="space-y-12">
      <!-- Intro -->
      <div class="prose dark:prose-invert max-w-none">
        <h2 class="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100">Bienvenido a Fluewind UI</h2>
        <p class="text-slate-600 dark:text-slate-300">
          Esta página sirve como documentación con ejemplos interactivos de los componentes. Use el índice para navegar
          entre secciones. Cada bloque incluye ejemplos en vivo para que pueda ver el comportamiento en tiempo real.
        </p>
      </div>

      <!-- Sections -->
      <div id="buttons">
        <h3 class="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-100">Botones</h3>
        <p class="text-sm mb-4 text-slate-600 dark:text-slate-300">Variantes, estados, tamaños y estilos de botones.</p>
        <div class="rounded-lg border border-gray-200 dark:border-slate-800 p-4">
          <ButtonsPage />
        </div>
      </div>

      <div id="checkboxes">
        <h3 class="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-100">CheckBoxes</h3>
        <p class="text-sm mb-4 text-slate-600 dark:text-slate-300">Estados marcados, indeterminados y deshabilitados.</p>
        <div class="rounded-lg border border-gray-200 dark:border-slate-800 p-4">
          <CheckBoxesPage />
        </div>
      </div>

      <div id="avatars">
        <h3 class="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-100">Avatares</h3>
        <p class="text-sm mb-4 text-slate-600 dark:text-slate-300">Imágenes, iniciales y tamaños.</p>
        <div class="rounded-lg border border-gray-200 dark:border-slate-800 p-4">
          <AvatarsPage />
        </div>
      </div>

      <div id="tooltips">
        <h3 class="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-100">Tooltips</h3>
        <p class="text-sm mb-4 text-slate-600 dark:text-slate-300">Posiciones, disparadores y contenidos.</p>
        <div class="rounded-lg border border-gray-200 dark:border-slate-800 p-4">
          <TooltipsPage />
        </div>
      </div>

      <div id="accordions">
        <h3 class="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-100">Acordeones</h3>
        <p class="text-sm mb-4 text-slate-600 dark:text-slate-300">Secciones expandibles con diferentes estilos.</p>
        <div class="rounded-lg border border-gray-200 dark:border-slate-800 p-4">
          <AccordionsPage />
        </div>
      </div>

      <div id="compound-buttons">
        <h3 class="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-100">Botones Compuestos</h3>
        <p class="text-sm mb-4 text-slate-600 dark:text-slate-300">Botones con íconos, estados y agrupaciones.</p>
        <div class="rounded-lg border border-gray-200 dark:border-slate-800 p-4">
          <CompundButtonsPage />
        </div>
      </div>

      <div id="inputs">
        <h3 class="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-100">Inputs</h3>
        <p class="text-sm mb-4 text-slate-600 dark:text-slate-300">Variantes, íconos, estados y tamaños.</p>
        <div class="rounded-lg border border-gray-200 dark:border-slate-800 p-4">
          <InputsPage />
        </div>
      </div>

      <div id="selectors">
        <h3 class="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-100">Selectores</h3>
        <p class="text-sm mb-4 text-slate-600 dark:text-slate-300">Selector de opciones con búsqueda y estados.</p>
        <div class="rounded-lg border border-gray-200 dark:border-slate-800 p-4">
          <SelectorsPage />
        </div>
      </div>

      <div id="dropdowns">
        <h3 class="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-100">Menús Desplegables</h3>
        <p class="text-sm mb-4 text-slate-600 dark:text-slate-300">Posicionamiento automático y variantes.</p>
        <div class="rounded-lg border border-gray-200 dark:border-slate-800 p-4">
          <DropDownMenusPage />
        </div>
      </div>

      <div id="skeletons">
        <h3 class="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-100">Skeletons</h3>
        <p class="text-sm mb-4 text-slate-600 dark:text-slate-300">Cargas simuladas para mejorar la percepción.</p>
        <div class="rounded-lg border border-gray-200 dark:border-slate-800 p-4">
          <SkeletonsPage />
        </div>
      </div>

      <div id="datagrids">
        <h3 class="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-100">Data Grids</h3>
        <p class="text-sm mb-4 text-slate-600 dark:text-slate-300">Búsqueda, filtros, paginación y exportación.</p>
        <div class="rounded-lg border border-gray-200 dark:border-slate-800 p-4">
          <DataGridsPage />
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
/* No extra CSS required; the page uses utility classes for layout. */
</style>

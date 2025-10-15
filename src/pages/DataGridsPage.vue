<script setup>
import DataGrid from "@/components/DataGrid/DataGrid.vue";
import DocsExample from "@/components/DocsExample.vue";
import { ref } from "vue";

// Sample data
const sampleRows = ref([
  { id: 1, firstName: 'Ana', lastName: 'García', role: 'Admin', age: 28, country: 'España' },
  { id: 2, firstName: 'Luis', lastName: 'Pérez', role: 'User', age: 34, country: 'México' },
  { id: 3, firstName: 'María', lastName: 'López', role: 'Manager', age: 41, country: 'Colombia' },
  { id: 4, firstName: 'Carlos', lastName: 'Sánchez', role: 'User', age: 22, country: 'Chile' },
  { id: 5, firstName: 'Lucía', lastName: 'Fernández', role: 'User', age: 26, country: 'Argentina' },
  { id: 6, firstName: 'Jorge', lastName: 'Ramírez', role: 'Admin', age: 39, country: 'Perú' },
  { id: 7, firstName: 'Elena', lastName: 'Torres', role: 'Manager', age: 31, country: 'España' },
  { id: 8, firstName: 'Sofía', lastName: 'Díaz', role: 'User', age: 29, country: 'México' },
  { id: 9, firstName: 'Miguel', lastName: 'Vargas', role: 'User', age: 24, country: 'Colombia' },
  { id: 10, firstName: 'Pedro', lastName: 'Castro', role: 'Admin', age: 45, country: 'Chile' },
  { id: 11, firstName: 'Marta', lastName: 'Gómez', role: 'User', age: 33, country: 'España' },
  { id: 12, firstName: 'Hugo', lastName: 'Flores', role: 'User', age: 21, country: 'Perú' },
  { id: 13, firstName: 'Andrea', lastName: 'Morales', role: 'Manager', age: 37, country: 'México' },
  { id: 14, firstName: 'Pablo', lastName: 'Rojas', role: 'User', age: 30, country: 'Argentina' },
  { id: 15, firstName: 'Valeria', lastName: 'Silva', role: 'User', age: 27, country: 'Chile' },
  { id: 16, firstName: 'Daniel', lastName: 'Núñez', role: 'Admin', age: 42, country: 'Colombia' },
  { id: 17, firstName: 'Paula', lastName: 'Iglesias', role: 'User', age: 25, country: 'España' },
  { id: 18, firstName: 'Santiago', lastName: 'Suárez', role: 'User', age: 36, country: 'México' },
  { id: 19, firstName: 'Camila', lastName: 'Ortega', role: 'Manager', age: 32, country: 'Perú' },
  { id: 20, firstName: 'Felipe', lastName: 'Mendoza', role: 'User', age: 23, country: 'Colombia' },
  { id: 21, firstName: 'Sara', lastName: 'Pineda', role: 'User', age: 29, country: 'Chile' },
  { id: 22, firstName: 'Iván', lastName: 'Cortés', role: 'Admin', age: 44, country: 'Argentina' },
  { id: 23, firstName: 'Natalia', lastName: 'Ruiz', role: 'User', age: 26, country: 'España' },
  { id: 24, firstName: 'Diego', lastName: 'Molina', role: 'User', age: 35, country: 'México' },
  { id: 25, firstName: 'Carolina', lastName: 'Herrera', role: 'Manager', age: 38, country: 'Colombia' }
]);

const definedColumns = ref([
  { field: 'firstName', header: 'Nombre', sortable: true, filterable: true },
  { field: 'lastName', header: 'Apellido', sortable: true, filterable: true },
  { field: 'role', header: 'Rol', sortable: true, filterable: true },
  { field: 'age', header: 'Edad', sortable: true, filterable: false },
  { field: 'country', header: 'País', sortable: true, filterable: true }
]);

// Code snippets
const codeBasic = `<DataGrid :rows="rows" />`;

const codeSearch = `<DataGrid :rows="rows" searchable />`;

const codePaginationBottom = `<DataGrid
  :rows="rows"
  searchable
  pagination
  :page-size="5"
  :page-size-options="[5,10,20]"
  page-size-selector
  page-size-selector-position="bottom"
/>`;

const codePaginationTop = `<DataGrid
  :rows="rows"
  pagination
  :page-size="10"
  pagination-position="top"
  page-size-selector
  page-size-selector-position="top"
/>`;

const codeDefinedColumns = `<DataGrid
  :rows="rows"
  :columns="[
    { field: 'firstName', header: 'Nombre', sortable: true, filterable: true },
    { field: 'lastName', header: 'Apellido', sortable: true, filterable: true },
    { field: 'role', header: 'Rol', sortable: true, filterable: true },
    { field: 'age', header: 'Edad', sortable: true, filterable: false },
    { field: 'country', header: 'País', sortable: true, filterable: true }
  ]"
  searchable
  pagination
/>`;

const codeWithOptionsSlot = `<DataGrid :rows=\"rows\" searchable :page-size=\"5\" pagination show-options>
  <template #options>
    <div class=\"flex gap-2\">
      <button class=\"text-xs px-2 py-1 rounded bg-gray-100 dark:bg-slate-700\">Acción 1</button>
      <button class=\"text-xs px-2 py-1 rounded bg-gray-100 dark:bg-slate-700\">Acción 2</button>
    </div>
  </template>
</DataGrid>`;
</script>

<template>
  <div class="space-y-6">
    <DocsExample title="Básico" description="Columnas derivadas automáticamente a partir de los datos" :code="codeBasic">
      <DataGrid :rows="sampleRows" />
    </DocsExample>

    <DocsExample title="Con búsqueda" description="Habilita la barra de búsqueda global" :code="codeSearch">
      <DataGrid :rows="sampleRows" searchable />
    </DocsExample>

    <DocsExample title="Paginación inferior" description=":page-size y selector en la parte inferior" :code="codePaginationBottom">
      <DataGrid :rows="sampleRows" searchable pagination :page-size="5" :page-size-options="[5,10,20]" page-size-selector page-size-selector-position="bottom" />
    </DocsExample>

    <DocsExample title="Paginación superior" description="Controles de página arriba y selector arriba" :code="codePaginationTop">
      <DataGrid :rows="sampleRows" pagination :page-size="10" pagination-position="top" page-size-selector page-size-selector-position="top" />
    </DocsExample>

    <DocsExample title="Columnas definidas" description="Control explícito de columnas, sort y filtros" :code="codeDefinedColumns">
      <DataGrid :rows="sampleRows" :columns="definedColumns" searchable pagination />
    </DocsExample>

    <DocsExample title="Opciones personalizadas" description="Slot intermedio con acciones definidas por el usuario" :code="codeWithOptionsSlot">
      <DataGrid :rows="sampleRows" searchable :page-size="5" pagination show-options>
        <template #options>
          <div class="flex gap-2">
            <button class="text-xs px-2 py-1 rounded bg-gray-100 dark:bg-slate-700">Acción 1</button>
            <button class="text-xs px-2 py-1 rounded bg-gray-100 dark:bg-slate-700">Acción 2</button>
          </div>
        </template>
      </DataGrid>
    </DocsExample>
  </div>
</template>

<style scoped>
</style>

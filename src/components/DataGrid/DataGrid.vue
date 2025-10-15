<script setup>
import './datagrid.css';
import {ref, computed, onMounted, onBeforeUnmount, nextTick} from 'vue';
import {tableSizes, headerSizes, cellSizes, inputSizes, buttonSizes} from "@/composables/useSizing.js";
import Button from "@/components/Button/Button.vue";
import {Icon} from "@iconify/vue";
import Input from "@/components/Input/Input.vue";
import CheckBox from "@/components/CheckBox/CheckBox.vue";
import DropDownMenu from "@/components/DropDownMenu/DropDownMenu.vue";
import Pagination from "@/components/Pagination.vue";
import {
  exportCSV as exportCSVFile,
  exportJSON as exportJSONFile,
  exportExcel as exportExcelFile
} from "@/composables/useExport.js";

// Obtiene las propiedades de la tabla de datos como filas, columnas, opciones de búsqueda y paginación
const props = defineProps({
  rows: {
    type: Array,
    required: true
  },
  columns: {
    type: Array,
    default: () => []
  },
  searchable: {
    type: Boolean,
    default: false
  },
  pagination: {
    type: Boolean,
    default: false
  },
  paginationPosition: {
    type: String,
    default: 'bottom',
    validator: (value) => ['top', 'bottom'].includes(value)
  },
  pageSize: {
    type: Number,
    default: 10
  },
  pageSizeOptions: {
    type: Array,
    default: () => [5, 10, 20, 50, 100]
  },
  pageSizeSelector: {
    type: Boolean,
    default: true
  },
  pageSizeSelectorPosition: {
    type: String,
    default: 'bottom',
    validator: (value) => ['top', 'bottom'].includes(value)
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['xs', 'sm', 'md', 'lg', 'xl'].includes(value)
  },
  // When true, DataGrid adapts its internal size to the parent container width
  responsive: {
    type: Boolean,
    default: true
  },
  // User-defined options area (slot) visibility and placeholder
  showOptions: {
    type: Boolean,
    default: false
  },
  optionsPlaceholder: {
    type: String,
    default: 'Opciones del grid'
  }
});

// Responsive sizing based on parent container
const responsive = computed(() => props['responsive'] === true);
const gridSize = ref(props.size);
const containerRef = ref(null);
let ro = null;

const widthToSize = (w) => {
  // Breakpoints mapping parent width to size token
  if (w < 360) return 'md';
  if (w < 600) return 'md';
  if (w < 900) return 'xs';
  if (w < 1200) return 'xs';
  return 'xs';
};

const updateGridSize = (w) => {
  if (!responsive.value) return;
  const next = widthToSize(w || 0);
  if (next !== gridSize.value) {
    gridSize.value = next;
  }
};

onMounted(async () => {
  await nextTick();
  try {
    const target = containerRef.value?.parentElement || containerRef.value;
    if (!target) return;
    // Initialize size
    updateGridSize(target.clientWidth);
    // Observe parent element for resize
    ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const cr = entry.contentRect;
        updateGridSize(cr.width);
      }
    });
    ro.observe(target);
    // Also listen to window resize as a fallback
    window.addEventListener('resize', () => updateGridSize(target.clientWidth));
  } catch {}
});

onBeforeUnmount(() => {
  try {
    if (ro) ro.disconnect();
  } catch {}
});

// Variables reactivas para el estado de la tabla
const searchQuery = ref('');
const currentPage = ref(1);
const sortField = ref('');
const sortDirection = ref('asc');
const columnFilters = ref({});
const openFilterDropdown = ref('');
const dropdownPosition = ref({top: 0, left: 0});
const filterSearchQueries = ref({});
const dropdownWidth = ref(256);
const selectedPageSize = ref(props.pageSize);

// Calcula las clases CSS según el tamaño definido
const sizeClasses = computed(() => ({
  table: tableSizes[gridSize.value],
  header: headerSizes[gridSize.value],
  cell: cellSizes[gridSize.value],
  input: inputSizes[gridSize.value],
  button: buttonSizes[gridSize.value]
}));

// Calcula las columnas derivadas con sus opciones
const derivedColumns = computed(() => {
  if (props.columns.length) {
    return props.columns.map(column => ({
      ...column,
      sortable: column.sortable !== undefined ? column.sortable : true,
      filterable: column.filterable !== undefined ? column.filterable : true
    }));
  }

  if (props.rows.length === 0) {
    return [];
  }

  const firstRow = props.rows[0];
  return Object.keys(firstRow).map(key => ({
    field: key,
    header: key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()),
    sortable: true,
    filterable: true
  }));
});

// Obtiene valores únicos para una columna
const getUniqueValuesForColumn = (columnField) => {
  const values = props.rows.map(row => row[columnField]);
  const uniqueValues = [...new Set(values)]
      .filter(value => value !== null && value !== undefined && value !== '')
      .sort();
  return uniqueValues;
};

// Obtiene valores filtrados para una columna
const getFilteredValuesForColumn = (columnField) => {
  const allValues = getUniqueValuesForColumn(columnField);
  const searchQuery = filterSearchQueries.value[columnField];

  if (!searchQuery || searchQuery.trim() === '') {
    return allValues;
  }

  return allValues.filter(value =>
      String(value).toLowerCase().includes(searchQuery.toLowerCase())
  );
};

// Calcula el ancho del menú desplegable
const calculateDropdownWidth = (columnField) => {
  const values = getUniqueValuesForColumn(columnField);
  const headerText = derivedColumns.value.find(col => col.field === columnField)?.header || '';

  const tempElement = document.createElement('div');
  tempElement.style.position = 'absolute';
  tempElement.style.visibility = 'hidden';
  tempElement.style.whiteSpace = 'nowrap';
  tempElement.style.fontSize = '14px';
  tempElement.style.fontFamily = 'inherit';
  document.body.appendChild(tempElement);

  let maxWidth = 0;

  tempElement.textContent = `Filtrar ${headerText}`;
  maxWidth = Math.max(maxWidth, tempElement.offsetWidth);

  values.forEach(value => {
    tempElement.textContent = String(value);
    maxWidth = Math.max(maxWidth, tempElement.offsetWidth);
  });

  tempElement.textContent = 'Buscar valores...';
  maxWidth = Math.max(maxWidth, tempElement.offsetWidth);

  tempElement.textContent = 'Seleccionar todo';
  maxWidth = Math.max(maxWidth, tempElement.offsetWidth);

  document.body.removeChild(tempElement);

  const calculatedWidth = maxWidth + 80;
  const minWidth = 200;
  const maxWidthLimit = 400;

  return Math.min(Math.max(calculatedWidth, minWidth), maxWidthLimit);
};

// Ordena las filas según el campo y dirección especificados
const sortedRows = computed(() => {
  if (!sortField.value) {
    return props.rows;
  }

  return [...props.rows].sort((a, b) => {
    const aValue = a[sortField.value];
    const bValue = b[sortField.value];

    let comparison = 0;

    if (aValue === null || aValue === undefined) {
      comparison = 1;
    } else if (bValue === null || bValue === undefined) {
      comparison = -1;
    } else if (typeof aValue === 'string' && typeof bValue === 'string') {
      comparison = aValue.localeCompare(bValue);
    } else if (typeof aValue === 'number' && typeof bValue === 'number') {
      comparison = aValue - bValue;
    } else {
      comparison = String(aValue).localeCompare(String(bValue));
    }

    return sortDirection.value === 'asc' ? comparison : -comparison;
  });
});

// Aplica los filtros de columna a las filas ordenadas
const columnFilteredRows = computed(() => {
  let rows = sortedRows.value;

  Object.keys(columnFilters.value).forEach(field => {
    const selectedValues = columnFilters.value[field];
    if (selectedValues && selectedValues.length > 0) {
      rows = rows.filter(row => selectedValues.includes(row[field]));
    }
  });

  return rows;
});

// Aplica la búsqueda general a las filas filtradas
const filteredRows = computed(() => {
  if (!props.searchable || !searchQuery.value) {
    return columnFilteredRows.value;
  }
  return columnFilteredRows.value.filter(row => {
    return Object.values(row).some(value =>
        String(value).toLowerCase().includes(searchQuery.value.toLowerCase())
    );
  });
});

// Aplica la paginación a las filas filtradas
const paginatedRows = computed(() => {
  if (!props.pagination) {
    return filteredRows.value;
  }
  const start = (currentPage.value - 1) * selectedPageSize.value;
  const end = start + selectedPageSize.value;
  return filteredRows.value.slice(start, end);
});

// Calcula el total de páginas
const totalPages = computed(() => {
  return Math.ceil(filteredRows.value.length / selectedPageSize.value);
});

// Navega a una página específica
const goToPage = (page) => {
  currentPage.value = page;
};

// Maneja el ordenamiento de columnas
const handleSort = (column) => {
  if (!column.sortable) return;

  if (sortField.value === column.field) {
    if (sortDirection.value === 'asc') {
      sortDirection.value = 'desc';
    } else {
      sortField.value = '';
      sortDirection.value = 'asc';
    }
  } else {
    sortField.value = column.field;
    sortDirection.value = 'asc';
  }

  currentPage.value = 1;
};

// Obtiene el icono de ordenamiento para una columna
const getSortIcon = (column) => {
  if (!column.sortable) return null;

  if (sortField.value !== column.field) {
    return 'fluent:arrow-sort-20-regular';
  }

  return sortDirection.value === 'asc'
      ? 'fluent:arrow-up-20-filled'
      : 'fluent:arrow-down-20-filled';
};

// Calcula la posición del menú desplegable
const calculateDropdownPosition = (event) => {
  const iconRect = event.target.getBoundingClientRect();
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const scrollLeft = window.scrollX || document.documentElement.scrollLeft;
  const currentDropdownWidth = dropdownWidth.value;
  const dropdownHeight = 360;

  let left = iconRect.left + scrollLeft;
  let top = iconRect.bottom + scrollTop + 8;

  const viewportWidth = window.innerWidth;
  if (iconRect.left + currentDropdownWidth > viewportWidth) {
    left = iconRect.right + scrollLeft - currentDropdownWidth;
  }

  const viewportHeight = window.innerHeight;
  if (iconRect.bottom + dropdownHeight > viewportHeight) {
    top = iconRect.top + scrollTop - dropdownHeight - 8;
  }

  left = Math.max(8 + scrollLeft, left);
  top = Math.max(20 + scrollTop, top);

  return {top, left};
};

// Alterna el menú desplegable de filtros
const toggleFilterDropdown = async (columnField, event) => {
  if (openFilterDropdown.value === columnField) {
    openFilterDropdown.value = '';
    filterSearchQueries.value[columnField] = '';
  } else {
    dropdownWidth.value = calculateDropdownWidth(columnField);

    const position = calculateDropdownPosition(event);
    dropdownPosition.value = position;
    openFilterDropdown.value = columnField;
    if (!filterSearchQueries.value[columnField]) {
      filterSearchQueries.value[columnField] = '';
    }
  }
};

// Verifica si un filtro está activo
const isFilterActive = (columnField) => {
  return columnFilters.value[columnField] && columnFilters.value[columnField].length > 0;
};

// Alterna un valor en el filtro de una columna
const toggleFilterValue = (columnField, value) => {
  if (!columnFilters.value[columnField]) {
    columnFilters.value[columnField] = [];
  }

  const index = columnFilters.value[columnField].indexOf(value);
  if (index > -1) {
    columnFilters.value[columnField].splice(index, 1);
  } else {
    columnFilters.value[columnField].push(value);
  }

  currentPage.value = 1;
};

// Limpia el filtro de una columna
const clearColumnFilter = (columnField) => {
  columnFilters.value[columnField] = [];
  currentPage.value = 1;
  closeDropdowns();
};

// Selecciona todos los valores filtrados para una columna
const selectAllFilterValues = (columnField) => {
  columnFilters.value[columnField] = [...getFilteredValuesForColumn(columnField)];
  currentPage.value = 1;
};

// Verifica si un valor está seleccionado en el filtro
const isValueSelected = (columnField, value) => {
  return columnFilters.value[columnField] && columnFilters.value[columnField].includes(value);
};

// Cierra todos los menús desplegables
const closeDropdowns = () => {
  openFilterDropdown.value = '';
  Object.keys(filterSearchQueries.value).forEach(key => {
    filterSearchQueries.value[key] = '';
  });
};

// Actualiza un filtro
const updateFilter = (field, value) => {
  if (value) {
    filters.value[field] = value;
  } else {
    delete filters.value[field];
  }
};

// Maneja el cambio de tamaño de página
const handlePageSizeChange = (size) => {
  selectedPageSize.value = size;
  currentPage.value = 1;
};

// Limpia la búsqueda en el filtro
const clearFilterSearch = (columnField) => {
  filterSearchQueries.value[columnField] = '';
};

// Obtiene las filas para exportar
const getExportRows = computed(() => filteredRows.value);

// Maneja el cambio en la exportación
const onExportChange = (value) => {
  if (!value) return;
  const cols = derivedColumns.value;
  const rows = getExportRows.value;
  if (value === 'excel') exportExcelFile(rows, cols, 'datagrid-export.xlsx');
  if (value === 'csv') exportCSVFile(rows, cols, 'datagrid-export.csv');
  if (value === 'json') exportJSONFile(rows, cols, 'datagrid-export.json');
};

// Maneja la selección del formato de exportación
const onExportSelect = (item) => {
  if (!item) return;
  const v = String(item).toLowerCase();
  const cols = derivedColumns.value;
  const rows = getExportRows.value;
  if (v.includes('excel')) return exportExcelFile(rows, cols, 'datagrid-export.xlsx');
  if (v.includes('csv')) return exportCSVFile(rows, cols, 'datagrid-export.csv');
  if (v.includes('json')) return exportJSONFile(rows, cols, 'datagrid-export.json');
};
</script>

<template>
  <div class="datagrid-container" ref="containerRef" @click="closeDropdowns">
    <!-- Top Controls Row: Search (left), User Options (center), Download (right) -->
    <div class="search-container">
      <!-- Left: Search -->
      <div class="flex items-center gap-2 -mt-3.5">
        <Input v-if="searchable" :size="gridSize" id="searchable"
               icon-position="left" icon="fluent:search-16-filled" searchable outlined variant="secondary"
               v-model="searchQuery" placeholder="Escriba para buscar..."/>
      </div>

      <!-- Middle: User-defined options via slot -->
      <div v-if="showOptions" class="flex-1 flex items-center justify-center px-2">
        <slot name="options">
          <span class="text-xs text-slate-500 dark:text-slate-400">{{ optionsPlaceholder }}</span>
        </slot>
      </div>

      <!-- Right: Download/Export dropdown -->
      <div class="flex items-center mr-3.5">
        <DropDownMenu id="dgExport"
                      label="Exportar"
                      icon-only
                      icon="fluent:arrow-download-16-filled"
                      variant="subtle"
                      :size="gridSize"
                      rounded
                      :options="[
                        { label: 'Excel (.xlsx)', value: 'excel', icon: 'fluent:document-table-20-filled', subtext: 'Exporta a archivo .xlsx' },
                        { label: 'CSV (.csv)', value: 'csv', icon: 'fluent:document-text-20-regular', subtext: 'Exporta a archivo .csv' },
                        { label: 'JSON (.json)', value: 'json', icon: 'fluent:code-20-regular', subtext: 'Exporta a archivo .json' }
                      ]"
                      @select="onExportSelect"/>
      </div>
    </div>
    <div class="controls-container">
      <!-- Top Page Size Selector -->
      <div
          v-if="pageSizeSelector && pageSizeSelectorPosition === 'top'"
          class="page-size-container"
      >
        <div class="page-size-wrapper">
        <span :class="['page-size-label', sizeClasses.table]">
          Mostrar:
        </span>
          <select
              v-model="selectedPageSize"
              @change="handlePageSizeChange(selectedPageSize)"
              :class="['page-size-select', sizeClasses.input]"
          >
            <option
                v-for="option in pageSizeOptions"
                :key="option"
                :value="option"
            >
              {{ option }}
            </option>
          </select>
          <span :class="['page-size-label', sizeClasses.table]">
          por página
        </span>
        </div>
      </div>

      <!-- Top Pagination -->
      <Pagination
          v-if="pagination && paginationPosition === 'top'"
          :current-page="currentPage"
          :total-pages="totalPages"
          :size-class="sizeClasses.table"
          position="top"
          @go-to-page="goToPage"
      />
    </div>

    <!-- Table -->
    <div class="table-wrapper">
      <table :class="['table-base', sizeClasses.table]">
        <thead class="table-header">
        <tr>
          <th
              v-for="column in derivedColumns"
              :key="column.field"
              :class="[sizeClasses.header, 'table-header-cell']"
          >
            <div class="header-content">
              <span
                  :class="[
                  column.sortable ? 'sortable-header' : ''
                ]"
                  @click="column.sortable ? handleSort(column) : null"
              >
                {{ column.header }}
              </span>
              <div class="header-icons">
                <!-- Sort Icon -->
                <Icon
                    v-if="column.sortable"
                    :icon="getSortIcon(column)"
                    class="sort-icon"
                    :class="{
                    'sort-icon-active': sortField === column.field,
                    'sort-icon-inactive': sortField !== column.field
                  }"
                    @click="handleSort(column)"
                />

                <!-- Filter Icon -->
                <Icon
                    v-if="column.filterable"
                    icon="fluent:filter-20-regular"
                    class="filter-icon"
                    :class="{
                    'filter-icon-active': isFilterActive(column.field),
                    'filter-icon-inactive': !isFilterActive(column.field)
                  }"
                    @click.stop="toggleFilterDropdown(column.field, $event)"
                />
              </div>
            </div>
          </th>
        </tr>
        </thead>
        <tbody>
        <tr
            v-for="row in paginatedRows"
            :key="row.id"
            class="table-row"
        >
          <td
              v-for="column in derivedColumns"
              :key="column.field"
              :class="sizeClasses.cell"
          >
            {{ row[column.field] }}
          </td>
        </tr>
        </tbody>
      </table>
    </div>

    <!-- Bottom Controls -->
    <div class="bottom-controls">
      <div
          v-if="pageSizeSelector && pageSizeSelectorPosition === 'bottom'"
          class="page-size-container"
      >
        <div class="page-size-wrapper">
        <span :class="['page-size-label-bottom', sizeClasses.table]">
          Mostrar:
        </span>
          <select
              v-model="selectedPageSize"
              @change="handlePageSizeChange(selectedPageSize)"
              :class="['page-size-select-bottom', sizeClasses.input]"
          >
            <option
                v-for="option in pageSizeOptions"
                :key="option"
                :value="option"
            >
              {{ option }}
            </option>
          </select>
          <span :class="['page-size-label', sizeClasses.table]">
          por página
        </span>
        </div>
      </div>
      <Pagination
          v-if="pagination && paginationPosition === 'bottom'"
          :current-page="currentPage"
          :total-pages="totalPages"
          :size-class="sizeClasses.table"
          position="bottom"
          @go-to-page="goToPage"
      />
    </div>

    <!-- Floating Filter Dropdown -->
    <Teleport to="body">
      <div
          v-if="openFilterDropdown"
          class="filter-dropdown"
          :style="{
          position: 'absolute',
          top: dropdownPosition.top + 'px',
          left: dropdownPosition.left + 'px',
          width: dropdownWidth + 'px',
          height: '360px',
          zIndex: 30
        }"
          @click.stop
      >
        <!-- Header -->
        <div class="filter-dropdown-header">
          <div class="filter-dropdown-header-content">
            <span class="filter-dropdown-title">
              Filtrar {{ derivedColumns.find(col => col.field === openFilterDropdown)?.header }}
            </span>
            <button
                @click="closeDropdowns"
                class="filter-dropdown-close"
            >
              <Icon icon="fluent:dismiss-20-regular" class="w-4 h-4"/>
            </button>
          </div>

          <!-- Search Input -->
          <div class="filter-dropdown-search">
            <Input id="searchFilter" searchable :size="gridSize" v-model="filterSearchQueries[openFilterDropdown]"
                   placeholder="Buscar valores..." @click.stop/>
          </div>
        </div>

        <!-- Values List -->
        <div class="filter-dropdown-list">
          <div
              v-for="value in getFilteredValuesForColumn(openFilterDropdown)"
              :key="value"
              class="filter-dropdown-item"
              @click="toggleFilterValue(openFilterDropdown, value)"
          >
            <CheckBox :size="gridSize" :id="`chk_${value}`" :label="value" class="mr-2"
                      :checked="isValueSelected(openFilterDropdown, value)"
                      @change="toggleFilterValue(openFilterDropdown, value)"/>
          </div>

          <div v-if="getFilteredValuesForColumn(openFilterDropdown).length === 0" class="filter-dropdown-empty">
            <div v-if="filterSearchQueries[openFilterDropdown]">
              No se encontraron valores que coincidan con "{{ filterSearchQueries[openFilterDropdown] }}"
            </div>
            <div v-else>
              No hay valores para filtrar
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div class="filter-dropdown-footer">
          <div class="filter-dropdown-actions">
            <Button :size="gridSize" variant="secondary"
                    @click="clearColumnFilter(openFilterDropdown)">
              <Icon icon="fluent:dismiss-20-regular"/>
              Limpiar
            </Button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
</style>
// Utilidades de exportación genéricas para ser usadas en varios componentes
// Exporta archivos CSV, JSON y Excel (tabla HTML) desde los datos proporcionados
// API: exportCSV(filas, columnas?, nombreArchivo?), exportJSON(filas, columnas?, nombreArchivo?), exportExcel(filas, columnas?, nombreArchivo?)
// - filas: Array de objetos simples
// - columnas: Array opcional de definiciones de columnas { campo, encabezado }
//   Si se proporciona, las funciones proyectarán valores usando el orden de columnas y encabezados
//   Si se omite, las funciones inferirán las columnas de las claves de la primera fila y usarán esas claves como encabezados
// - nombreArchivo: Nombre de archivo opcional. Si se omite, se usan valores predeterminados sensatos.

function downloadBlob(content, mimeType, filename) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function normalizeColumns(rows, columns) {
  if (columns && Array.isArray(columns) && columns.length) return columns;
  if (!rows || !rows.length) return [];
  const keys = Object.keys(rows[0]);
  return keys.map(k => ({ field: k, header: k }));
}

function rowsToCSV(rows, columns) {
  const headers = columns.map(c => '"' + String(c.header).replace(/"/g, '""') + '"').join(',');
  const lines = rows.map(row => columns.map(col => {
    let val = row[col.field];
    if (val === null || val === undefined) val = '';
    val = String(val);
    const needsQuotes = /[",\n]/.test(val);
    val = val.replace(/"/g, '""');
    return needsQuotes ? '"' + val + '"' : val;
  }).join(','));
  return [headers, ...lines].join('\n');
}

export function exportCSV(rows, columns, filename) {
  const cols = normalizeColumns(rows, columns);
  const csv = rowsToCSV(rows || [], cols);
  const bom = '\uFEFF';
  downloadBlob(bom + csv, 'text/csv;charset=utf-8;', filename || 'export.csv');
}

export function exportJSON(rows, columns, filename) {
  const cols = normalizeColumns(rows, columns);
  let data;
  if (cols.length) {
    data = (rows || []).map(r => {
      const obj = {};
      cols.forEach(c => { obj[c.header] = r[c.field]; });
      return obj;
    });
  } else {
    data = rows || [];
  }
  const json = JSON.stringify(data, null, 2);
  const bom = '\uFEFF';
  downloadBlob(bom + json, 'application/json;charset=utf-8;', filename || 'export.json');
}

import * as XLSX from 'xlsx';

export function exportExcel(rows, columns, filename) {
  const cols = normalizeColumns(rows, columns);
  // Armar array the arrays con encabezado como primera fila
  const headerRow = cols.map(c => c.header);
  const dataRows = (rows || []).map(r => cols.map(c => r?.[c.field] ?? ''));
  const aoa = [headerRow, ...dataRows];

  const ws = XLSX.utils.aoa_to_sheet(aoa);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Data');

  const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  downloadBlob(wbout, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', filename || 'export.xlsx');
}

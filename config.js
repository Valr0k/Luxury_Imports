// Pegá acá la URL de la implementación web de tu Apps Script (termina en /exec)
const URL_SCRIPT = 'https://script.google.com/macros/s/AKfycbxglaDI_pxZGHRwdKWL-Yw-e2HjdvK6hMANNBHN0W16T0QvawOtyB70ibc4egpgOaL3/exec';

async function llamarScript(datos) {
  const respuesta = await fetch(URL_SCRIPT, { method: 'POST', body: JSON.stringify(datos) });
  const json = await respuesta.json();
  if (!json.ok) throw new Error(json.error || 'Error desconocido');
  return json;
}

function escaparHtml(valor) {
  return String(valor === null || valor === undefined ? '' : valor)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function formatoUsd(valor) {
  const n = Number(valor);
  if (!isFinite(n)) return '—';
  return 'US$ ' + n.toLocaleString('es-AR', { maximumFractionDigits: 2 });
}

function nombreEquipo(eq) {
  return [eq.modelo, eq.detalle, eq.capacidad_gb ? (eq.capacidad_gb >= 1024 ? eq.capacidad_gb / 1024 + 'TB' : eq.capacidad_gb + 'GB') : '', eq.color]
    .filter(Boolean).join(' · ');
}

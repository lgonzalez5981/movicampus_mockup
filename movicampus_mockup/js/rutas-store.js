// Almacén de rutas compartido por el Panel (consulta) y Gestión (administración). HU-08.
// Las rutas viven en localStorage; la primera vez se copian desde data/datos.js.
(() => {
  const K = 'movicampus.rutas';
  let memoria = null;   // respaldo si el navegador no permite localStorage
  const leer = () => { try { return JSON.parse(localStorage.getItem(K)); } catch { return null; } };
  const guardar = l => { memoria = l; try { localStorage.setItem(K, JSON.stringify(l)); } catch {} };

  function todas() {
    let l = leer() || memoria;
    if (!l) { l = window.DATOS.rutas.map(r => ({ ...r, activa: true })); guardar(l); }
    return l;
  }
  const activas = () => todas().filter(r => r.activa !== false);
  const obtener = id => todas().find(r => r.id === id);
  const HORA = /^([01]\d|2[0-3]):[0-5]\d$/;

  // Validación de los datos de una ruta (HU-08, criterio 2: horarios incoherentes => error)
  function validar(d, idActual) {
    if (d.nombre.length < 3) return 'Escribe el nombre de la ruta.';
    if (todas().some(r => r.id !== idActual && r.nombre.toLowerCase() === d.nombre.toLowerCase())) return 'Ya existe una ruta con ese nombre.';
    if (!Number.isInteger(d.minutos) || d.minutos < 1 || d.minutos > 240) return 'La duración debe ser un número de minutos entre 1 y 240.';
    if (!d.tipo.length) return 'Selecciona al menos un tipo de transporte.';
    if (!d.origenes.length) return 'Escribe al menos un origen.';
    if (d.paradas.length < 2) return 'Escribe al menos dos paradas, separadas por coma y en orden.';
    if (!d.salidas.length) return 'Escribe al menos un horario de salida.';
    const malo = d.salidas.find(h => !HORA.test(h));
    if (malo) return `El horario “${malo}” no es válido. Usa el formato HH:MM entre 00:00 y 23:59.`;
    if (new Set(d.salidas).size !== d.salidas.length) return 'Hay horarios repetidos.';
    return null;
  }
  const ordenar = h => [...h].sort();

  function crear(d) {
    const l = todas(), id = l.reduce((m, r) => Math.max(m, r.id), 0) + 1;
    guardar([...l, { ...d, id, salidas: ordenar(d.salidas), activa: true }]); return id;
  }
  function actualizar(id, d) { guardar(todas().map(r => r.id === id ? { ...r, ...d, salidas: ordenar(d.salidas) } : r)); }
  function alternar(id) { guardar(todas().map(r => r.id === id ? { ...r, activa: r.activa === false } : r)); }
  function eliminar(id) { guardar(todas().filter(r => r.id !== id)); }

  window.RutasStore = { todas, activas, obtener, validar, crear, actualizar, alternar, eliminar };
})();

// Lógica del Panel principal: próximas salidas (HU-02) y filtro por transporte (HU-03).
// Los datos vienen de data/datos.js.
(() => {
  const { rutas, origenes, destino, actualizado } = window.DATOS;
  const $ = id => document.getElementById(id);
  const list = $('route-list'), emptyMsg = $('empty-msg');
  const state = { filtro: 'todos', origen: '', destino: '', soloFavoritas: false };
  const favs = new Set();

  // ---- Utilidades
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
  const aMin = hhmm => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
  const ahora = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
  const nombreTipo = t => ({ bus: 'Bus', metro: 'Metro', bici: 'Bicicleta' })[t];

  // HU-02: próximas salidas a partir de la hora actual (si ya no hay, muestra las primeras del día siguiente)
  function proximas(r) {
    const n = ahora(), sig = r.salidas.filter(s => aMin(s) >= n).slice(0, 3);
    return sig.length ? { horas: sig, etiqueta: 'Próximas salidas' } : { horas: r.salidas.slice(0, 3), etiqueta: 'Primeras salidas de mañana' };
  }

  // HU-01: coincidencia de origen y destino
  const coincideOrigen = r => !state.origen || r.origenes.some(o => norm(o).includes(norm(state.origen)));
  const coincideDestino = () => !state.destino || norm(destino).includes(norm(state.destino)) || ['campus','universidad','ibero','iberoamericana'].some(k => norm(state.destino).includes(k));

  function tarjeta(r) {
    const p = proximas(r), fav = favs.has(r.id);
    const li = document.createElement('li');
    li.className = 'card route'; li.dataset.id = r.id;
    li.innerHTML = `
      <div class="route__head">
        <div class="route__info"><strong></strong><span class="route__meta"></span></div>
      </div>
      <p class="route__times"><span class="route__label">${p.etiqueta}</span>${p.horas.map(h => `<span class="time">${h}</span>`).join('')}</p>
      <p class="route__stops"></p>`;
    li.querySelector('strong').textContent = r.nombre;
    li.querySelector('.route__meta').textContent = `${r.minutos} min · costo ${r.costo} · ${r.tipo.map(nombreTipo).join(' + ')}`;
    li.querySelector('.route__stops').textContent = 'Paradas: ' + r.paradas.join(' → ');
    return li;
  }

  function pintar() {
    const vis = rutas.filter(r =>
      (state.filtro === 'todos' || r.tipo.includes(state.filtro)) &&
      coincideOrigen(r) && coincideDestino() && (!state.soloFavoritas || favs.has(r.id)));
    list.replaceChildren(...vis.map(tarjeta));
    emptyMsg.hidden = vis.length > 0;
    emptyMsg.textContent = state.soloFavoritas ? 'Aún no has guardado rutas.' :
      (state.origen ? `No hay rutas desde “${state.origen}”. Prueba con otro origen o barrio.` : 'No hay rutas para este filtro.');
    $('count-msg').textContent = `${vis.length} ${vis.length === 1 ? 'ruta' : 'rutas'} · Horarios actualizados el ${actualizado}`;
  }

  // ---- Eventos
  $('filters').addEventListener('click', e => {
    const b = e.target.closest('[data-filter]'); if (!b) return;
    state.filtro = b.dataset.filter;
    $('filters').querySelectorAll('.chip').forEach(c => { c.classList.toggle('is-active', c === b); c.setAttribute('aria-pressed', c === b); });
    pintar();
  });

  pintar();
  setInterval(pintar, 60000); // refresca las próximas salidas cada minuto
})();

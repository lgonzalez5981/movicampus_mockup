// Administración de rutas (HU-08): solo accesible con rol Admin (ver script.js).
(() => {
  const $ = id => document.getElementById(id);
  const lista = $('gestion-list'), dlg = $('dlg-ruta'), form = $('form-ruta');
  const listaTxt = s => s.split(',').map(x => x.trim()).filter(Boolean);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  // ---- Lista y contadores
  function pintar() {
    const rutas = RutasStore.todas();
    $('g-rutas').textContent = rutas.length;
    $('g-paradas').textContent = rutas.reduce((n, r) => n + r.paradas.length, 0);
    $('gestion-vacio').hidden = rutas.length > 0;
    lista.replaceChildren(...rutas.map(r => {
      const li = document.createElement('li');
      li.className = 'card card--manage' + (r.activa === false ? ' is-off' : ''); li.dataset.id = r.id;
      li.innerHTML = `
        <div class="card__top"><strong>${esc(r.nombre)}</strong><span class="muted">${r.minutos} min</span></div>
        <div class="card__bottom">
          <span class="status ${r.activa === false ? 'status--warn' : 'status--ok'}">${r.activa === false ? 'Suspendida' : 'Activa'}</span>
          <span class="actions"></span>
        </div>`;
      return li;
    }));
  }

  // ---- Formulario de ruta (crear)
  const leerForm = () => ({
    nombre: $('rt-nombre').value.trim(),
    minutos: Number($('rt-min').value),
    costo: $('rt-costo').value,
    tipo: [...document.querySelectorAll('input[name=rt-tipo]:checked')].map(c => c.value),
    origenes: listaTxt($('rt-origenes').value),
    paradas: listaTxt($('rt-paradas').value),
    salidas: listaTxt($('rt-horarios').value)
  });
  const error = t => { const p = $('ruta-error'); p.textContent = t || ''; p.hidden = !t; };
  const ESTADO_FORM = { id: null };

  function abrirForm(r) {
    ESTADO_FORM.id = r ? r.id : null;
    $('ruta-titulo').textContent = r ? 'Editar ruta' : 'Nueva ruta';
    form.reset(); error('');
    if (r) {
      $('rt-nombre').value = r.nombre; $('rt-min').value = r.minutos; $('rt-costo').value = r.costo;
      document.querySelectorAll('input[name=rt-tipo]').forEach(c => c.checked = r.tipo.includes(c.value));
      $('rt-origenes').value = r.origenes.join(', '); $('rt-paradas').value = r.paradas.join(', '); $('rt-horarios').value = r.salidas.join(', ');
    }
    dlg.showModal();
  }
  $('btn-nueva').addEventListener('click', () => abrirForm(null));
  $('ruta-cancelar').addEventListener('click', () => dlg.close());

  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = leerForm(), msg = RutasStore.validar(d, null);
    if (msg) return error(msg);
    RutasStore.crear(d);          // queda disponible en el Panel de inmediato (criterio 1)
    dlg.close(); pintar();
  });

  pintar();
})();

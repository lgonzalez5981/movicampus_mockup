// Navegación por hash entre las 5 pantallas del prototipo
const screens = ['login','registro','panel','gestion','reportes'];
const inner = ['panel','gestion','reportes'];
const topbar = document.getElementById('topbar');
const bottombar = document.getElementById('bottombar');

function show() {
  let id = location.hash.replace('#','');
  if (!screens.includes(id)) id = 'login';
  const ses = Auth.sesion();
  if (!ses && inner.includes(id)) { location.hash = 'login'; return; }                    // rutas internas exigen sesión
  if (ses && !inner.includes(id)) { location.hash = 'panel'; return; }                    // con sesión no se vuelve al login
  if (ses && !Auth.esAdmin() && (id === 'gestion' || id === 'reportes')) { location.hash = 'panel'; return; } // HU-08: solo admin
  document.querySelectorAll('[data-admin]').forEach(a => a.hidden = !Auth.esAdmin());
  if (ses) document.getElementById('t-panel').textContent = 'Hola, ' + ses.nombre.split(' ')[0] + ' 👋';
  screens.forEach(s => document.getElementById('s-' + s).classList.toggle('is-active', s === id));
  const isInner = inner.includes(id);
  const narrow = matchMedia('(max-width:1023px)').matches;   // móvil y tablet: barra inferior; PC: barra superior
  topbar.hidden = !isInner || narrow;
  bottombar.hidden = !(isInner && narrow);
  document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('is-current', a.dataset.nav === id));
  document.title = 'MoviCampus – ' + ({login:'Iniciar sesión',registro:'Crear cuenta',panel:'Panel principal',gestion:'Gestión de rutas',reportes:'Reportes'})[id];
  window.scrollTo(0, 0);
}
addEventListener('hashchange', show);
matchMedia('(max-width:1023px)').addEventListener('change', show);
show();

// Formularios que llevan a otra pantalla
document.querySelectorAll('[data-go]').forEach(el => {
  const go = () => { location.hash = el.dataset.go; };
  if (el.tagName === 'FORM') el.addEventListener('submit', e => { e.preventDefault(); go(); });
  else el.addEventListener('click', go);
});

// Chips de periodo (solo cambia el estado visual)
document.getElementById('period').addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  e.currentTarget.querySelectorAll('.chip').forEach(c => { c.classList.toggle('is-active', c === b); c.setAttribute('aria-pressed', c === b); });
});

// Diálogo simple para "Nueva ruta" y "Publicar novedad"
const dlg = document.getElementById('dlg');
document.querySelectorAll('[data-dialog]').forEach(b => b.addEventListener('click', () => {
  document.getElementById('dlg-title').textContent = b.dataset.dialog;
  document.getElementById('dlg-field').placeholder = b.dataset.field;
  document.getElementById('dlg-field').setAttribute('aria-label', b.dataset.field);
  dlg.showModal();
}));


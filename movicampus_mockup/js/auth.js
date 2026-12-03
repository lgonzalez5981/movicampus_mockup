// Registro e inicio de sesión (HU-05), simulados en el navegador:
// usuarios en localStorage, sesión en sessionStorage (o localStorage si se marca "Recordarme").
// IMPORTANTE: esto es una simulación académica; en un sistema real la validación se hace en un servidor.
(() => {
  const DOMINIO = '@iberoamericana.edu.co';
  const K_USERS = 'movicampus.usuarios', K_SES = 'movicampus.sesion', K_INT = 'movicampus.intentos';
  const MAX_INTENTOS = 5, BLOQUEO_MIN = 15;
  const $ = id => document.getElementById(id);

  const leer = (st, k, def) => { try { return JSON.parse(st.getItem(k)) ?? def; } catch { return def; } };
  const escribir = (st, k, v) => { try { st.setItem(k, JSON.stringify(v)); } catch {} };

  // ---- Hash de contraseña (SHA-256 con sal; respaldo simple si el navegador no ofrece crypto.subtle)
  async function hash(sal, pass) {
    const txt = sal + pass;
    if (window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt));
      return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
    }
    let h = 5381; for (const c of txt) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0; return 'x' + h.toString(16);
  }

  // ---- Almacén de usuarios (se siembra con data/usuarios.js la primera vez)
  function usuarios() {
    let u = leer(localStorage, K_USERS, null);
    if (!u) { u = window.USUARIOS_INICIALES.slice(); escribir(localStorage, K_USERS, u); }
    return u;
  }
  const buscar = correo => usuarios().find(u => u.correo === correo.trim().toLowerCase());

  // ---- Sesión
  const sesion = () => leer(sessionStorage, K_SES, null) || leer(localStorage, K_SES, null);
  function iniciar(u, recordar) {
    const s = { nombre: u.nombre, correo: u.correo, rol: u.rol };
    try { sessionStorage.removeItem(K_SES); localStorage.removeItem(K_SES); } catch {}
    escribir(recordar ? localStorage : sessionStorage, K_SES, s);
  }
  function cerrar() { try { sessionStorage.removeItem(K_SES); localStorage.removeItem(K_SES); } catch {} }

  const error = (id, texto) => { const p = $(id); p.textContent = texto; p.hidden = !texto; };
  const validaPass = p => p.length >= 8 && /[A-Z]/.test(p) && /\d/.test(p);

  // ---- Inicio de sesión
  $('form-login').addEventListener('submit', async e => {
    e.preventDefault();
    const correo = $('login-correo').value.trim().toLowerCase(), pass = $('login-pass').value;
    if (!correo || !pass) return error('login-error', 'Escribe tu correo y tu contraseña.');
    if (!correo.endsWith(DOMINIO)) return error('login-error', `Usa tu correo institucional (${DOMINIO}).`);   // criterio 3
    const intentos = leer(localStorage, K_INT, {}), reg = intentos[correo] || { n: 0, hasta: 0 };
    if (reg.hasta > Date.now()) {                                                                                // criterio 4
      return error('login-error', `Cuenta bloqueada por intentos fallidos. Intenta de nuevo en ${Math.ceil((reg.hasta - Date.now()) / 60000)} min.`);
    }
    const u = buscar(correo);
    const ok = u && (await hash(u.sal, pass)) === u.hash;
    if (!ok) {
      reg.n = (reg.n || 0) + 1;
      if (reg.n >= MAX_INTENTOS) { reg.n = 0; reg.hasta = Date.now() + BLOQUEO_MIN * 60000; }
      intentos[correo] = reg; escribir(localStorage, K_INT, intentos);
      return error('login-error', 'Correo o contraseña incorrectos.');                                          // criterio 2: no dice cuál falló
    }
    delete intentos[correo]; escribir(localStorage, K_INT, intentos);
    iniciar(u, $('login-recordar').checked);
    error('login-error', ''); e.target.reset();
    location.hash = 'panel';
  });

  // ---- Registro
  $('form-registro').addEventListener('submit', async e => {
    e.preventDefault();
    const nombre = $('reg-nombre').value.trim(), correo = $('reg-correo').value.trim().toLowerCase();
    const pass = $('reg-pass').value, pass2 = $('reg-pass2').value;
    const rol = (document.querySelector('input[name=rol]:checked') || {}).value || 'Estudiante';
    if (nombre.length < 3) return error('reg-error', 'Escribe tu nombre completo.');
    if (!correo.endsWith(DOMINIO) || correo.length <= DOMINIO.length) return error('reg-error', `Usa tu correo institucional (${DOMINIO}).`);
    if (!validaPass(pass)) return error('reg-error', 'La contraseña debe tener mínimo 8 caracteres, una mayúscula y un número.');
    if (pass !== pass2) return error('reg-error', 'Las contraseñas no coinciden.');
    if (!$('reg-terminos').checked) return error('reg-error', 'Debes aceptar los términos y condiciones.');
    if (buscar(correo)) return error('reg-error', 'Ya existe una cuenta con ese correo. Inicia sesión.');
    const sal = Math.random().toString(36).slice(2, 10);
    const u = { nombre, correo, rol, sal, hash: await hash(sal, pass) };
    escribir(localStorage, K_USERS, [...usuarios(), u]);
    iniciar(u, false);
    error('reg-error', ''); e.target.reset();
    location.hash = 'panel';
  });

  // ---- Perfil / cerrar sesión
  const dlg = $('dlg-perfil');
  document.querySelectorAll('[data-perfil]').forEach(b => b.addEventListener('click', ev => {
    ev.preventDefault();
    const s = sesion(); if (!s) return;
    $('perfil-nombre').textContent = s.nombre; $('perfil-datos').textContent = `${s.correo} · ${s.rol}`;
    dlg.showModal();
  }));
  $('btn-salir').addEventListener('click', () => { cerrar(); dlg.close(); location.hash = 'login'; });

  window.Auth = { sesion, cerrar, esAdmin: () => (sesion() || {}).rol === 'Admin' };
})();

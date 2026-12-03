// Usuarios iniciales (equivalente a un JSON de credenciales). Se copian a localStorage la primera vez.
// Las contraseñas NO se guardan en claro: se guarda sal + hash SHA-256.
// Cuentas de prueba:  estudiante@iberoamericana.edu.co / Estudiante1   ·   admin@iberoamericana.edu.co / Admin1234
window.USUARIOS_INICIALES = [
  { nombre: "Valentina Ríos", correo: "estudiante@iberoamericana.edu.co", rol: "Estudiante", sal: "e1",
    hash: "1938e8f0e6900ad889ed58fdd3307cb942b7c5523200911f703abd60cc0caee8" },
  { nombre: "Administrador MoviCampus", correo: "admin@iberoamericana.edu.co", rol: "Admin", sal: "a1",
    hash: "3b5ea94a2e00f860606e1b5d45584345d5f0f5b2a0daf13317d71e69984de1fa" }
];

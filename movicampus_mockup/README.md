# MoviCampus – MVP (Actividad 3)

Plataforma web para consultar rutas, horarios y opciones de transporte hacia el campus.

## Funcionalidad principal implementada
**Buscar rutas y guardar favoritas** (HU-01, HU-02, HU-03, HU-06):
- Búsqueda por origen y destino, con sugerencias y mensajes de validación / sin resultados (HU-01).
- Próximas salidas calculadas con la hora actual del equipo (HU-02).
- Filtro por tipo de transporte: Todos, Bus, Metro, Bicicleta (HU-03).
- Guardar y quitar rutas favoritas; persisten al recargar la página (HU-06).

## Registro e inicio de sesión (HU-05)
- Registro con nombre, correo institucional (@iberoamericana.edu.co), contraseña (mín. 8 caracteres, una mayúscula y un número), confirmación y términos.
- Inicio de sesión que valida las credenciales: mensaje genérico si fallan, rechazo de correos de otro dominio y bloqueo de 15 min tras 5 intentos fallidos.
- Las pantallas internas exigen sesión; Gestión y Reportes solo se abren con rol Admin (HU-08, criterio 3).
- Cuentas de prueba: `estudiante@iberoamericana.edu.co` / `Estudiante1` y `admin@iberoamericana.edu.co` / `Admin1234`.
- Simulación académica: los usuarios se guardan en el navegador (sal + hash SHA-256, sin contraseña en claro). Un sistema real validaría en un servidor.

## Datos y persistencia
- `data/datos.js`: rutas, paradas y horarios de ejemplo (sustituyen a una base de datos).
- `data/usuarios.js`: usuarios iniciales; se copian a `localStorage` la primera vez y ahí se agregan los registros nuevos.
- Favoritos: `localStorage` del navegador (clave `movicampus.favoritas`).
  Decisión: el MVP no requiere cuentas ni datos compartidos entre usuarios.

## Cómo ejecutarlo
Abrir `index.html` en el navegador (doble clic). No requiere instalar nada.

## Estructura
```
index.html        pantallas (Login, Registro, Panel, Gestión, Reportes)
styles.css        estilos con variables del UI Kit
script.js         navegación entre pantallas y diálogos
js/auth.js        registro, inicio y cierre de sesión
js/app.js         lógica del Panel principal (búsqueda, filtros, salidas, favoritos)
data/datos.js     rutas de ejemplo
data/usuarios.js  usuarios iniciales
```

## Fuera del alcance de este MVP
Gestión de rutas (HU-08), publicación de novedades (HU-09) y reportes: se mantienen como pantallas de diseño.

// Datos de ejemplo del MVP (HU-01, HU-02, HU-03, HU-04).
// Sustituyen a una base de datos: el MVP no necesita cuentas ni datos compartidos entre usuarios.
// tipo: "bus" | "metro" | "bici" (una ruta puede combinar varios).
window.DATOS = {
  actualizado: "2026-12-01",
  destino: "Campus Iberoamericana",
  origenes: ["Sabaneta", "Itagüí", "Envigado", "Estación Itagüí", "Estación Envigado", "Estación Poblado", "Centro", "Bello"],
  rutas: [
    { id: 1, nombre: "Ruta 1: Metro + bus",       tipo: ["metro", "bus"], minutos: 42, costo: "medio", origenes: ["Sabaneta", "Itagüí", "Estación Itagüí"],
      paradas: ["Estación Itagüí", "Estación Poblado", "Parada Campus"],
      salidas: ["05:40","06:00","06:20","06:40","07:00","07:20","08:00","09:00","12:00","14:00","16:00","18:00","20:00"] },
    { id: 2, nombre: "Ruta 2: bus directo",       tipo: ["bus"],          minutos: 28, costo: "bajo",  origenes: ["Envigado", "Estación Envigado", "Sabaneta"],
      paradas: ["Envigado", "Av. Las Vegas", "Parada Campus"],
      salidas: ["05:35","05:55","06:15","06:35","06:55","07:15","07:35","08:15","10:00","12:30","15:00","17:30","19:30"] },
    { id: 3, nombre: "Ruta 3: bicicleta + Metro", tipo: ["bici", "metro"], minutos: 35, costo: "sin costo", origenes: ["Estación Poblado", "Envigado", "Centro"],
      paradas: ["Ciclorruta Envigado", "Estación Poblado", "Parada Campus"],
      salidas: ["06:00","06:45","07:05","07:25","08:00","09:30","13:00","16:30","18:30"] },
    { id: 4, nombre: "Ruta 4: Metro + Metrocable", tipo: ["metro"],        minutos: 50, costo: "medio", origenes: ["Bello", "Centro"],
      paradas: ["Estación Bello", "Estación Centro", "Parada Campus"],
      salidas: ["05:30","06:10","06:50","07:30","08:10","12:00","17:00","19:00"] },
    { id: 5, nombre: "Ruta 5: bus nocturno",       tipo: ["bus"],          minutos: 38, costo: "medio", origenes: ["Centro", "Itagüí", "Estación Itagüí"],
      paradas: ["Centro", "Av. Guayabal", "Parada Campus"],
      salidas: ["19:30","20:30","21:30","22:15","23:00"] }
  ]
};

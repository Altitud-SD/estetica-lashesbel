# Conectar Turnos y Servicios con Google Sheets

Podés usar **el mismo archivo de Google Sheets** con dos pestañas (hojas) distintas:

---

## Hoja 1: Turnos

Columnas en la primera fila:
- `Fecha` (ej: `15/12` o `15/12/2026` o `2026-12-15`)
- `Hora` (ej: `9:30`, `15:00`)
- `Estado` (`disponible`, `reservado` o `pendiente`)

## Hoja 2: Servicios

Columnas en la primera fila:
- `Nombre` *(obligatoria)* — ej: `Lifting de pestañas`
- `Precio` — ej: `25000` o `$ 25.000`
- `Categoria` — ej: `Extensiones`, `Lifting`, `Cejas`, `Mantenimiento`, `Combos`
- `Destacado` *(opcional)* — `si` para mostrar insignia
- `Activo` *(opcional)* — poné `no` si querés ocultar temporalmente un servicio

---

## Cómo publicar cada hoja por separado

1. En Google Sheets andá a **Archivo → Compartir → Publicar en la web**.
2. Para la primera URL, elegí solo la hoja **Turnos** y formato **Valores separados por comas (.csv)**.
3. Para la segunda URL, desplegá el menú de hojas, elegí solo la hoja **Servicios** y formato **Valores separados por comas (.csv)**.
4. Pegá ambos enlaces en tu archivo `.env`:
   ```env
   VITE_SLOTS_CSV_URL=https://docs.google.com/spreadsheets/d/e/.../pub?gid=...&single=true&output=csv
   VITE_SERVICES_CSV_URL=https://docs.google.com/spreadsheets/d/e/.../pub?gid=...&single=true&output=csv
   ```

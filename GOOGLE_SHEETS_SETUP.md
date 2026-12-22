# Conectar Turnos, Servicios y Testimonios con Google Sheets

Podés usar **el mismo archivo de Google Sheets** con tres pestañas (hojas) distintas:

---

## Hoja 1: Turnos (automático cada 15 días)

Columnas en la primera fila: `Fecha`, `Hora`, `Estado`.
- **Hora**: únicamente `todo` o las horas separadas por coma (ej: `9:00, 10:00, 11:00`).
- **Estado**: únicamente `disponible`, `reservado` y `cerrado`.

1. **Cargá tus horarios base por día de la semana** (se muestran automáticamente para los próximos 15 días):
   - `base lunes` | `9:00, 10:00, 11:00, 15:00` | `disponible`
   - `base martes` | `9:30, 10:30, 12:00` | `disponible`
   - `base domingo` | `todo` | `cerrado`
2. **Debajo anotás solo las excepciones día por día**:
   - Si reservan un horario: `15/12` | `10:00` | `reservado` *(aparece tachado como Reservado)*
   - Si cerrás un horario puntual: `16/12` | `10:30, 12:00` | `cerrado` *(se oculta)*
   - Si cerrás todo un día: `24/12` | `todo` | `cerrado` *(cierra ese día completo)*

## Hoja 2: Servicios

Columnas en la primera fila:
- `Nombre` *(obligatoria)* — ej: `Lifting`
- `Precio` — ej: `32000` o `$32.000`
- `Categoria` — ej: `Lifting`, `Cejas`, `Promos`
- `Destacado` *(opcional)* — `si` para mostrar insignia

## Hoja 3: Testimonios

Columnas en la primera fila:
- `Nombre` — nombre de la clienta
- `Comentario` — texto de la reseña
- `Estrellas` — número del `1` al `5`

Opcionalmente podés agregar una fila especial para mostrar el puntaje real de Google Maps arriba de las reseñas:
- `total` | `50` *(cantidad total de reseñas)* | `4.9` *(promedio de estrellas)*

---

## Cómo publicar cada hoja por separado

1. En Google Sheets andá a **Archivo → Compartir → Publicar en la web**.
2. Elegí una hoja por vez (**Turnos**, **Servicios**, **Testimonios**) en formato **Valores separados por comas (.csv)**.
3. Pegá cada enlace en tu archivo `.env`:
   ```env
   VITE_SLOTS_CSV_URL=https://docs.google.com/spreadsheets/d/e/.../pub?gid=...&single=true&output=csv
   VITE_SERVICES_CSV_URL=https://docs.google.com/spreadsheets/d/e/.../pub?gid=...&single=true&output=csv
   VITE_TESTIMONIALS_CSV_URL=https://docs.google.com/spreadsheets/d/e/.../pub?gid=...&single=true&output=csv
   ```

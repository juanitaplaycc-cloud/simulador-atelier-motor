# Atelier Motor · Simulador de cotización de autos de lujo

**Pre-Entrega 9: Asincronismo y Promesas** · Coderhouse · Full Stack Developer
Autora: Juanita Callejas

Simulador de un concesionario de autos de lujo. El usuario explora la colección, elige un modelo, lo personaliza (color y extras), calcula su cuota de financiación y envía una solicitud de visita al showroom.

> 🔗 **Demo (GitHub Pages):** `https://https://github.com/juanitaplaycc-cloud/simulador-atelier-motor.git`

---

## Cómo ejecutarlo

El proyecto es estático (HTML + CSS + JavaScript). No necesita instalar dependencias ni ninguna configuración.

**Opción A. Abrirlo directamente**
1. Descarga o clona el repositorio.
2. Haz doble clic en `index.html`.

**Opción B. Con Live Server (recomendado)**
1. Abre la carpeta del proyecto en VS Code.
2. Instala la extensión **Live Server**.
3. Clic derecho en `index.html` → **Open with Live Server**.

**Opción C. Clonar y servir desde la terminal**
```bash
git clone https://github.com/TU-USUARIO/NOMBRE-DEL-REPO.git
cd NOMBRE-DEL-REPO
npm start            # sirve el proyecto en http://localhost:5500
# o, sin Node:  python3 -m http.server 5500
```

---

## Verificación automática

Con Node.js instalado (no requiere instalar dependencias):

```bash
npm run verificar
# o:  node scripts/verificar.js
```

El script revisa la estructura del repositorio, los enlaces del `<head>`, el temporizador, las promesas, el `await` dentro de `try/catch/finally` y los mensajes de carga y error. Al final muestra `🎉 Todas las comprobaciones pasaron.` si todo cumple. La salida completa está en [`docs/EVIDENCIAS.md`](docs/EVIDENCIAS.md#verificación-automática).

---

## Cumplimiento de la consigna

Cada criterio de la rúbrica tiene su evidencia en el código y los pasos para comprobarla en [`docs/EVIDENCIAS.md`](docs/EVIDENCIAS.md).

| Criterio de la rúbrica | Dónde está en el código | Cómo comprobarlo |
| --- | --- | --- |
| **1. Temporizador con `setTimeout()`** | [`js/main.js` · `programarAviso()`](js/main.js#L657-L662), llamada desde [`iniciar()`](js/main.js#L848-L855) | Entra a la página y espera **6 segundos**: aparece un aviso con la tasa de financiación preferencial (1,00% mensual). Si pulsas **Activar tasa**, la cuota se recalcula. |
| **2. Manejo de errores con `try / catch / finally`** | [`cargarDatos()`](js/main.js#L284-L312), [`manejarSolicitud()`](js/main.js#L675-L705), [`restaurarFavoritos()`](js/main.js#L324-L335), [`restaurarSeleccion()`](js/main.js#L337-L359) | Marca **"Simular error de conexión"** y pulsa **Reintentar**: el `catch` muestra el mensaje y el `finally` oculta "Cargando…". En el formulario, envía datos incompletos: el `catch` muestra qué falta. |
| **3. Promesa consumida con `async/await`** | [`obtenerAutos()`](js/main.js#L244-L255), [`obtenerTasas()`](js/main.js#L257-L268) y [`enviarSolicitud()`](js/main.js#L270-L280): devuelven una `Promise` resuelta con `setTimeout`. Se consumen con `await` en [línea 293](js/main.js#L293) y [línea 685](js/main.js#L685), dentro del `try`. | Al abrir la página se ve "Cargando la colección…" y 1,5 s después aparecen los autos. Si la promesa se rechaza, el `catch` muestra: *"No pudimos cargar la colección…"*. |
| **4. Contexto: herramientas complementarias al simulador** | La carga del catálogo, la tasa preferencial y el envío de la solicitud son parte del flujo de cotización. | Elige un auto → personalízalo → mira la cuota → envía la solicitud. |
| **Avance en el proyecto** | Fotos reales con respaldo, favoritos, comparador de modelos, ventana de detalle, selector de color con vista previa, búsqueda, filtros y persistencia en `localStorage`. | Ver la lista de funcionalidades más abajo. |
| **Estructura y enlaces** | [`index.html` líneas 15-16](index.html#L15-L16) | Ver la sección *Estructura del repositorio*. |

---

## Estructura del repositorio

```
├── index.html          ← en la raíz
├── css/
│   └── style.css       ← <link rel="stylesheet" href="css/style.css" />
├── js/
│   └── main.js         ← <script src="js/main.js" defer></script>
├── img/                ← fotografías de los modelos (ver img/LEEME.txt)
├── docs/
│   ├── EVIDENCIAS.md   ← evidencias por criterio
│   └── capturas/       ← capturas de pantalla
├── scripts/
│   └── verificar.js    ← verificación automática de la rúbrica
├── package.json        ← scripts: npm start y npm run verificar
├── .gitignore
└── README.md
```

Enlaces en el `<head>` de `index.html`:

```html
<link rel="stylesheet" href="css/style.css" />
<script src="js/main.js" defer></script>
```

---

## Funcionalidades

- Catálogo de 8 modelos cargado de forma asíncrona (promesa + `async/await`).
- Esqueletos de carga y mensaje "Cargando la colección…" mientras llegan los datos.
- Mensaje de error claro con botón **Reintentar** si la carga falla.
- Aviso temporizado con `setTimeout` que ofrece una tasa preferencial.
- Búsqueda con retardo (debounce con `setTimeout`), filtros por categoría y orden por precio o potencia.
- Favoritos y comparador de hasta 3 modelos.
- Ventana de detalle de cada modelo.
- Selector de 7 colores con vista previa en vivo.
- Cálculo de cuota (sistema francés) con cuota inicial y plazo ajustables.
- Formulario de solicitud con validación y mensajes claros.
- Diseño adaptable a celular y accesible (teclado, etiquetas, movimiento reducido).

## Tecnologías

HTML5 · CSS3 · JavaScript (ES2020) · Google Fonts (Italiana y Manrope).

## Créditos de imágenes

Las fotografías van en `img/`. Si falta una, el sitio muestra una ilustración SVG de respaldo. Completa esta tabla con tus fotos:

| Archivo | Autor | Fuente |
| --- | --- | --- |
| `hero.jpg` | | |
| `porsche-911.jpg` | | |
| `mercedes-amg-gt63.jpg` | | |
| `bmw-m5.jpg` | | |
| `audi-rs-etron-gt.jpg` | | |
| `range-rover-autobiography.jpg` | | |
| `bentley-continental-gt.jpg` | | |
| `maserati-grecale.jpg` | | |
| `lexus-ls500h.jpg` | | |

> Los precios, especificaciones y tasas son valores ilustrativos con fines académicos.

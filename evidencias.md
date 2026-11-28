# Evidencias · Pre-Entrega 9: Asincronismo y Promesas
 
Este documento muestra, criterio por criterio, **dónde está el código** y **cómo comprobarlo** en el navegador.
 
- Proyecto: Atelier Motor (simulador de cotización de autos de lujo)
- Archivos principales: [`index.html`](../index.html) · [`css/style.css`](../css/style.css) · [`js/main.js`](../js/main.js)
---
 
## Criterio 1 · Temporizador con `setTimeout()`
 
**Qué pide la consigna:** mostrar información valiosa unos segundos después de ingresar al simulador.
 
**Dónde está:** [`js/main.js`, líneas 657-662](../js/main.js#L657-L662)
 
```js
function programarAviso() {
  setTimeout(() => {
    if (promoActiva) return; // Si ya la activó, no se muestra.
    el.aviso.hidden = false;
  }, RETARDO_AVISO_MS); // 6000 ms
}
```
 
Se llama al iniciar la aplicación desde `iniciar()` ([línea 853](../js/main.js#L853)). Cuando el usuario pulsa **Activar tasa**, `activarPromo()` ([líneas 650-655](../js/main.js#L650-L655)) recalcula la cuota con la tasa preferencial.
 
**Cómo comprobarlo**
1. Abre `index.html` y no hagas nada.
2. A los **6 segundos** aparece arriba un aviso: *"Beneficio de bienvenida: cotiza hoy y accede a una tasa preferencial de 1,00% mensual."*
3. Elige un auto, pulsa **Activar tasa** y observa cómo cambia la cuota mensual y la tasa en el resumen.
📷 Captura sugerida: `docs/capturas/01-temporizador.png`
 
**Contexto:** la información complementaria (tasa preferencial) afecta directamente al cálculo del simulador.
 
---
 
## Criterio 2 · Manejo de errores con `try / catch / finally`
 
**Qué pide la consigna:** una estructura `try/catch/finally` sobre código propenso a errores, con un mensaje claro en el `catch`.
 
El proyecto la usa en **cinco** lugares:
 
| Función | Líneas | Qué protege |
| --- | --- | --- |
| `cargarDatos()` | [284-312](../js/main.js#L284-L312) | La carga del catálogo (promesa). `catch` → mensaje de error con botón **Reintentar**. `finally` → oculta "Cargando…". |
| `manejarSolicitud()` | [675-705](../js/main.js#L675-L705) | El evento *submit* del formulario. `catch` → muestra qué dato falta o es inválido. `finally` → reactiva el botón. |
| `guardar()` | [316-322](../js/main.js#L316-L322) | Escritura en `localStorage` (puede fallar si el almacenamiento está bloqueado). |
| `restaurarFavoritos()` | [324-335](../js/main.js#L324-L335) | Lectura del `JSON` guardado en `localStorage`. |
| `restaurarSeleccion()` | [337-359](../js/main.js#L337-L359) | Lectura del `JSON` guardado en `localStorage`. |
 
**Cómo comprobarlo**
 
*A. Error de carga*
1. Marca la casilla **"Simular error de conexión"**.
2. Pulsa **Reintentar** (o recarga la página con la casilla marcada).
3. Resultado: aparece un recuadro rojo con *"No pudimos cargar la colección… Revisa tu conexión e inténtalo de nuevo."* y el mensaje "Cargando…" desaparece (`finally`).
4. Desmarca la casilla y pulsa **Reintentar**: el catálogo se carga.
*B. Error en el formulario (evento)*
1. Elige un auto.
2. Pulsa **Enviar solicitud** sin llenar nada.
3. Resultado: mensaje *"Escribe tu nombre completo."*; con un correo mal escrito aparece *"Escribe un correo válido…"*.
📷 Capturas sugeridas: `docs/capturas/02-error-de-carga.png` y `docs/capturas/03-error-formulario.png`
 
---
 
## Criterio 3 · Promesa consumida con `async/await`
 
**Qué pide la consigna:** una función que devuelva una `Promise` resuelta con `setTimeout`, consumida con `await` dentro del `try/catch`; si se rechaza, el `catch` muestra un mensaje claro.
 
**Funciones que devuelven una `Promise`**
 
| Función | Líneas | Qué simula |
| --- | --- | --- |
| `obtenerAutos(fallar)` | [244-255](../js/main.js#L244-L255) | Carga del catálogo (1,5 s). Se rechaza si `fallar` es `true`. |
| `obtenerTasas(fallar)` | [257-268](../js/main.js#L257-L268) | Consulta de las tasas del día (0,9 s). |
| `enviarSolicitud(datos)` | [270-280](../js/main.js#L270-L280) | Envío de la solicitud al asesor (1,2 s). |
 
**Dónde se consumen con `await` dentro del `try`**
- [Línea 293](../js/main.js#L293): `const [lista, tasasDia] = await Promise.all([obtenerAutos(fallar), obtenerTasas(fallar)]);`
- [Línea 685](../js/main.js#L685): `const respuesta = await enviarSolicitud({ ... });`
**Cómo comprobarlo**
1. Recarga la página: se ven esqueletos de carga y el mensaje **"Cargando la colección…"**.
2. Después de ~1,5 s aparecen los 8 autos.
3. Elige un auto, completa el formulario con datos válidos y pulsa **Enviar solicitud**: el botón dice **"Enviando…"** y, tras ~1,2 s, aparece *"Solicitud AM-xxxxx enviada…"*.
4. Para ver el rechazo de la promesa, repite el paso A del criterio 2.
📷 Capturas sugeridas: `docs/capturas/04-cargando.png` y `docs/capturas/05-solicitud-enviada.png`
 
---
 
## Criterio 4 · Contexto y avance del proyecto
 
Las herramientas asíncronas **no están aisladas**: forman parte del flujo del simulador.
 
| Herramienta | Cómo se integra al simulador |
| --- | --- |
| Promesa del catálogo | Los autos que ves y cotizas llegan por la promesa. |
| Promesa de tasas | La tasa alimenta el cálculo de la cuota mensual. |
| Temporizador | Ofrece una tasa preferencial que cambia la cuota. |
| Promesa de solicitud | Cierra el proceso: el usuario envía su cotización a un asesor. |
 
**Avances respecto a entregas anteriores:** fotos reales con ilustración de respaldo, favoritos, comparador de hasta 3 modelos, ventana de detalle, selector de color con vista previa, búsqueda con retardo, filtros, orden, y persistencia con `localStorage`.
 
📷 Captura sugerida: `docs/capturas/06-cotizacion-completa.png`
 
---
 
## Criterio 5 · Estructura y enlaces
 
En [`index.html`, líneas 15-16](../index.html#L15-L16):
 
```html
<link rel="stylesheet" href="css/style.css" />
<script src="js/main.js" defer></script>
```
 
El repositorio tiene `index.html` en la raíz, `css/style.css` y `js/main.js` (ver el árbol en el [README](../README.md#estructura-del-repositorio)).
 
---
 
## Verificación automática
 
El repositorio incluye un script que comprueba cada criterio leyendo el código. Se ejecuta con:
 
```bash
npm run verificar
```
 
Salida obtenida:
 
```text
1. Estructura del repositorio y enlaces
---------------------------------------
✅ index.html está en la raíz
✅ css/style.css existe
✅ js/main.js existe
✅ README.md con instrucciones de ejecución
✅ docs/EVIDENCIAS.md con las evidencias por criterio
✅ style.css enlazado en el <head>  →  <link rel="stylesheet" href="css/style.css" />
✅ main.js enlazado en el <head> con defer  →  <script src="js/main.js" defer></script>
 
2. Temporizador con setTimeout()
--------------------------------
✅ programarAviso() usa setTimeout  →  línea 657
✅ el aviso aparece segundos después de entrar  →  6 s
✅ el temporizador se programa al iniciar la aplicación
 
3. Funciones que devuelven una Promise resuelta con setTimeout
--------------------------------------------------------------
✅ se encontraron 3 funciones que devuelven una Promise
✅ obtenerAutos() se resuelve con setTimeout  →  línea 244
✅ obtenerAutos() puede rechazarse (reject)
✅ obtenerTasas() se resuelve con setTimeout  →  línea 257
✅ obtenerTasas() puede rechazarse (reject)
✅ enviarSolicitud() se resuelve con setTimeout  →  línea 270
✅ enviarSolicitud() puede rechazarse (reject)
 
4. await dentro de try / catch / finally
----------------------------------------
✅ se encontraron 5 bloques try
✅ cargarDatos() · try con catch  →  línea 290 · contiene await
✅ cargarDatos() · el catch muestra un mensaje al usuario
✅ cargarDatos() · tiene finally
✅ guardar() · try con catch  →  línea 317
✅ restaurarFavoritos() · try con catch  →  línea 326
✅ restaurarSeleccion() · try con catch  →  línea 339
✅ manejarSolicitud() · try con catch  →  línea 681 · contiene await
✅ manejarSolicitud() · el catch muestra un mensaje al usuario
✅ manejarSolicitud() · tiene finally
✅ hay 2 bloques try que consumen una promesa con await
 
5. Mensajes de carga y de error en la interfaz
----------------------------------------------
✅ existe el mensaje de carga en el HTML
✅ existe el contenedor del mensaje de error
✅ existe el botón Reintentar
✅ existe la casilla para simular un error (prueba del catch)
 
🎉 Todas las comprobaciones pasaron.
```
 
---
 
## Verificación realizada
 
Se ejecutó el proyecto en un navegador simulado (jsdom, con tiempos reales) y se comprobó:
 
| Comprobación | Resultado |
| --- | --- |
| Al entrar se ve "Cargando la colección…" | ✅ |
| Tras la promesa se renderizan 8 autos y desaparece el mensaje de carga (`finally`) | ✅ |
| El aviso temporizado **no** aparece antes de los 6 s | ✅ |
| El aviso aparece a los ~6,4 s (`setTimeout`) | ✅ |
| Con error simulado, la promesa se rechaza y el `catch` muestra el mensaje | ✅ |
| El `finally` oculta "Cargando…" también cuando hay error | ✅ |
| **Reintentar** recupera el catálogo | ✅ |
| Formulario incompleto: el `catch` muestra un mensaje claro | ✅ |
| Envío válido: el `await` resuelve y muestra el código de solicitud | ✅ |
| El `finally` reactiva el botón de envío | ✅ |
| Sin errores de JavaScript | ✅ |
 
> Esta verificación complementa, pero no reemplaza, la revisión manual en el navegador descrita arriba.
 
---
 
## Lista de comprobación para el revisor
 
- [ ] `npm run verificar` termina con "Todas las comprobaciones pasaron".
- [ ] `index.html` está en la raíz del repositorio.
- [ ] `css/style.css` y `js/main.js` existen y están enlazados en el `<head>`.
- [ ] Al entrar se ve el mensaje de carga y luego el catálogo.
- [ ] A los 6 s aparece el aviso (`setTimeout`).
- [ ] "Simular error de conexión" + **Reintentar** muestra el error (`catch`) y oculta la carga (`finally`).
- [ ] El formulario muestra mensajes claros con datos inválidos.
- [ ] El envío válido muestra el código de la solicitud (`await`).
 
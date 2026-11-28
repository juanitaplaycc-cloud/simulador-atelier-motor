/* ==========================================================
   Verificación automática de la Pre-Entrega 9
   Uso:  node scripts/verificar.js   (o)   npm run verificar
   No necesita instalar dependencias.
   ========================================================== */

const fs = require("fs");
const path = require("path");

const raiz = path.join(__dirname, "..");
const leer = (ruta) => fs.readFileSync(path.join(raiz, ruta), "utf8");
const existe = (ruta) => fs.existsSync(path.join(raiz, ruta));

let fallos = 0;
const ok = (condicion, mensaje, detalle = "") => {
  if (!condicion) fallos++;
  console.log(`${condicion ? "✅" : "❌"} ${mensaje}${detalle ? `  →  ${detalle}` : ""}`);
};
const titulo = (texto) => console.log(`\n${texto}\n${"-".repeat(texto.length)}`);

/* ---------- utilidades de análisis ---------- */

const lineaDe = (texto, indice) => texto.slice(0, indice).split("\n").length;

// Devuelve el índice de la llave que cierra la llave abierta en "abre".
function cerrarBloque(texto, abre) {
  let nivel = 0;
  for (let i = abre; i < texto.length; i++) {
    if (texto[i] === "{") nivel++;
    if (texto[i] === "}") {
      nivel--;
      if (nivel === 0) return i;
    }
  }
  return -1;
}

function nombreDeFuncion(texto, indice) {
  const antes = texto.slice(0, indice);
  const coincidencias = [...antes.matchAll(/(?:async\s+)?function\s+(\w+)\s*\(/g)];
  return coincidencias.length ? coincidencias[coincidencias.length - 1][1] : "(global)";
}

/* ---------- 1. Estructura y enlaces ---------- */

titulo("1. Estructura del repositorio y enlaces");
ok(existe("index.html"), "index.html está en la raíz");
ok(existe("css/style.css"), "css/style.css existe");
ok(existe("js/main.js"), "js/main.js existe");
ok(existe("README.md"), "README.md con instrucciones de ejecución");
ok(existe("docs/EVIDENCIAS.md"), "docs/EVIDENCIAS.md con las evidencias por criterio");

const html = existe("index.html") ? leer("index.html") : "";
const cabeza = (html.match(/<head[\s\S]*?<\/head>/i) || [""])[0];
ok(/<link\s+rel="stylesheet"\s+href="css\/style\.css"\s*\/?>/.test(cabeza), 'style.css enlazado en el <head>', '<link rel="stylesheet" href="css/style.css" />');
ok(/<script\s+src="js\/main\.js"\s+defer>\s*<\/script>/.test(cabeza), "main.js enlazado en el <head> con defer", '<script src="js/main.js" defer></script>');

const js = existe("js/main.js") ? leer("js/main.js") : "";

/* ---------- 2. Temporizador ---------- */

titulo("2. Temporizador con setTimeout()");
const aviso = js.match(/function\s+programarAviso\s*\(\)\s*\{[\s\S]*?setTimeout\(/);
ok(Boolean(aviso), "programarAviso() usa setTimeout", aviso ? `línea ${lineaDe(js, aviso.index)}` : "");
const retardo = js.match(/RETARDO_AVISO_MS\s*=\s*(\d+)/);
ok(Boolean(retardo) && Number(retardo[1]) >= 1000, "el aviso aparece segundos después de entrar", retardo ? `${Number(retardo[1]) / 1000} s` : "");
ok(/function\s+iniciar\s*\(\)\s*\{[\s\S]*?programarAviso\(\)/.test(js), "el temporizador se programa al iniciar la aplicación");

/* ---------- 3. Promesas ---------- */

titulo("3. Funciones que devuelven una Promise resuelta con setTimeout");
const promesas = [...js.matchAll(/function\s+(\w+)\s*\([^)]*\)\s*\{\s*return new Promise\(/g)];
ok(promesas.length >= 1, `se encontraron ${promesas.length} funciones que devuelven una Promise`);
promesas.forEach((m) => {
  const abre = js.indexOf("{", m.index);
  const cuerpo = js.slice(abre, cerrarBloque(js, abre) + 1);
  ok(/setTimeout\(/.test(cuerpo), `${m[1]}() se resuelve con setTimeout`, `línea ${lineaDe(js, m.index)}`);
  ok(/reject\(/.test(cuerpo), `${m[1]}() puede rechazarse (reject)`);
});

/* ---------- 4. await dentro de try / catch / finally ---------- */

titulo("4. await dentro de try / catch / finally");
const bloquesTry = [...js.matchAll(/\btry\s*\{/g)];
ok(bloquesTry.length >= 1, `se encontraron ${bloquesTry.length} bloques try`);

let tryConAwait = 0;
bloquesTry.forEach((m) => {
  const abre = js.indexOf("{", m.index);
  const cierre = cerrarBloque(js, abre);
  const cuerpoTry = js.slice(abre, cierre);
  const resto = js.slice(cierre + 1);
  const catchM = resto.match(/^\s*catch\s*\(\w*\)\s*\{/);
  const funcion = nombreDeFuncion(js, m.index);
  const linea = lineaDe(js, m.index);

  let cuerpoCatch = "";
  let tieneFinally = false;
  if (catchM) {
    const abreCatch = cierre + 1 + catchM[0].length - 1;
    const cierreCatch = cerrarBloque(js, abreCatch);
    cuerpoCatch = js.slice(abreCatch, cierreCatch);
    tieneFinally = /^\s*finally\s*\{/.test(js.slice(cierreCatch + 1));
  }

  const usaAwait = /\bawait\b/.test(cuerpoTry);
  if (usaAwait) tryConAwait++;
  ok(Boolean(catchM), `${funcion}() · try con catch`, `línea ${linea}${usaAwait ? " · contiene await" : ""}`);
  if (usaAwait) {
    ok(/mostrarMensaje\(|textContent\s*=/.test(cuerpoCatch), `${funcion}() · el catch muestra un mensaje al usuario`);
    ok(tieneFinally, `${funcion}() · tiene finally`);
  }
});
ok(tryConAwait >= 1, `hay ${tryConAwait} bloques try que consumen una promesa con await`);

/* ---------- 5. Interfaz ---------- */

titulo("5. Mensajes de carga y de error en la interfaz");
ok(/id="estado-carga"/.test(html) && /Cargando/.test(html), "existe el mensaje de carga en el HTML");
ok(/id="error-carga"/.test(html), "existe el contenedor del mensaje de error");
ok(/id="reintentar"/.test(html), "existe el botón Reintentar");
ok(/id="simular-error"/.test(html), "existe la casilla para simular un error (prueba del catch)");

/* ---------- Resultado ---------- */

console.log(`\n${fallos === 0 ? "🎉 Todas las comprobaciones pasaron." : `⚠️  Fallaron ${fallos} comprobaciones.`}\n`);
process.exit(fallos === 0 ? 0 : 1);


/* Atelier Motor · Simulador de cotización de autos de lujo
   Pre-Entrega 9: Asincronismo y Promesas */
/* Datos y clase */
 
class Automovil {
  constructor(datos) {
    Object.assign(this, datos);
  }
 
  get nombre() {
    return `${this.marca} ${this.modelo}`;
  }
}
 
// Valores de referencia ilustrativos (precios en COP).
const DATOS_AUTOS = [
  { 
    id: 1, marca: "Porsche", 
    imagen: "img/porsche-911.jpg",
    modelo: "911 Carrera", 
    anio: 2025, 
    categoria: "Deportivo", 
    carroceria: "coupe", 
    motor: "6 cilindros bóxer biturbo", 
    traccion: "Trasera", 
    potencia: 394, 
    aceleracion: 4.1, 
    precio: 850000000, 
    colorBase: "#7b8189", 
    descripcion: "El deportivo de referencia: motor trasero, tracción precisa y uso diario." 
},
  { id: 2, 
    imagen: "img/mecedes-amg-gt63.jpg",
    marca: "Mercedes-AMG", 
    modelo: "GT 63", 
    anio: 2025, 
    categoria: "Gran turismo", 
    carroceria: "gt", 
    motor: "V8 biturbo", 
    traccion: "Integral", 
    potencia: 577, 
    aceleracion: 3.2, 
    precio: 1100000000, 
    colorBase: "#1c1f26", 
    descripcion: "Cuatro puertas, interior de alta gama y rendimiento de pista." 
},
  { id: 3, 
    imagen: "img/bmw-m5.jpg",
    marca: "BMW", 
    modelo: "M5", 
    anio: 2025, 
    categoria: "Sedán", 
    carroceria: "sedan", 
    motor: "V8 híbrido", 
    traccion: "Integral", 
    potencia: 717, 
    aceleracion: 3.5, 
    precio: 780000000, 
    colorBase: "#1d3557", 
    descripcion: "Un sedán familiar con prestaciones de auto deportivo." 
},
  { id: 4, 
    imagen: "img/audi-rs-etron-gt.jpg",
    marca: "Audi",
     modelo: "RS e-tron GT", 
     anio: 2025, 
     categoria: "Eléctrico", 
     carroceria: "electrico", 
     motor: "Dos motores eléctricos", 
     traccion: "Integral", 
     potencia: 637, 
     aceleracion: 3.3, 
     precio: 720000000, 
     colorBase: "#e9ecef", 
     descripcion: "Aceleración inmediata, silencio total y líneas de gran turismo." 
    },
  { id: 5, 
    imagen: "img/range-roder-autobiography.jpg",
    marca: "Range Rover", 
    modelo: "Autobiography", 
    anio: 2025, 
    categoria: "SUV", 
    carroceria: "suv", 
    motor: "V8", 
    traccion: "Integral", 
    potencia: 523, 
    aceleracion: 4.6, 
    precio: 1050000000, 
    colorBase: "#1f4d3a", 
    descripcion: "El SUV de lujo por excelencia: espacio, altura y confort absoluto." 
},
  { id: 6, 
    imagen: "img/bentley-continental-gt.jpg",
    marca: "Bentley", 
    modelo: "Continental GT", 
    anio: 2025, 
    categoria: "Gran turismo", 
    carroceria: "gt", 
    motor: "V8 híbrido", 
    traccion: "Integral", 
    potencia: 771, 
    aceleracion: 3.2, 
    precio: 1900000000, 
    colorBase: "#c9b48a", 
    descripcion: "Artesanía británica, cuero y madera trabajados a mano." 
},
  { id: 7, 
    imagen: "img/maserati-grecale.jpg",
    marca: "Maserati", 
    modelo: "Grecale", 
    anio: 2025, 
    categoria: "SUV", 
    carroceria: "suv", 
    motor: "V6 biturbo", 
    traccion: "Integral", 
    potencia: 523, 
    aceleracion: 3.8, 
    precio: 520000000, 
    colorBase: "#8f1d2c", 
    descripcion: "Carácter italiano en un SUV compacto y deportivo." 
},
  { 
    id: 8, 
    imagen: "img/lexus-ls500h.jpg",
    marca: "Lexus", 
    modelo: "LS 500h", 
    anio: 2025, 
    categoria: "Sedán", 
    carroceria: "sedan", 
    motor: "V6 híbrido", 
    traccion: "Trasera", 
    potencia: 354, 
    aceleracion: 5.1, 
    precio: 640000000, 
    colorBase: "#e9ecef", 
    descripcion: "Sedán insignia de la marca: silencioso, refinado y muy fiable." 
},
];


const COLORES = [
  { id: "negro", nombre: "Negro Obsidiana", hex: "#1c1f26", extra: 0 },
  { id: "blanco", nombre: "Blanco Perla", hex: "#e9ecef", extra: 0 },
  { id: "gris", nombre: "Gris Nardo", hex: "#7b8189", extra: 0 },
  { id: "azul", nombre: "Azul Medianoche", hex: "#1d3557", extra: 18000000 },
  { id: "rojo", nombre: "Rojo Rubí", hex: "#8f1d2c", extra: 18000000 },
  { id: "verde", nombre: "Verde Británico", hex: "#1f4d3a", extra: 18000000 },
  { id: "champan", nombre: "Champán", hex: "#c9b48a", extra: 18000000 },
];
 
const EXTRAS = [
  { id: "cuero", nombre: "Interior en cuero Nappa", precio: 22000000 },
  { id: "rines", nombre: "Rines forjados", precio: 14000000 },
  { id: "blindaje", nombre: "Blindaje nivel III", precio: 120000000 },
  { id: "mantenimiento", nombre: "Mantenimiento por 3 años", precio: 15000000 },
];
 
const PLAZOS = [24, 36, 48, 60, 72];
const MAX_COMPARAR = 3;
const CLAVE_SELECCION = "atelier-motor-seleccion";
const CLAVE_FAVORITOS = "atelier-motor-favoritos";
 
const RETARDO_AVISO_MS = 6000;
const RETARDO_CARGA_MS = 1500;
const RETARDO_TASAS_MS = 900;
const RETARDO_SOLICITUD_MS = 1200;
const RETARDO_BUSQUEDA_MS = 250;
const DURACION_TOAST_MS = 3500;
 
/* Ilustraciones SVG de los autos */
 
const SILUETAS = {
  coupe: {
    cuerpo: "M40 216 C40 196 60 189 100 185 L190 171 C230 141 290 129 350 129 C410 129 450 141 490 169 L572 181 C600 187 608 199 608 216 L608 229 L40 229 Z",
    vidrio: "M214 169 C244 147 290 139 340 139 C390 139 420 147 446 169 Z",
    ruedas: [150, 500], r: 36,
    faro: "M572 189 L604 196 L597 204 L570 199 Z", piloto: "M42 197 L72 192 L70 201 L44 206 Z",
  },
  gt: {
    cuerpo: "M30 219 C30 201 50 193 90 189 L180 177 C225 147 300 133 380 135 C450 137 500 157 540 179 L585 189 C604 194 612 206 612 219 L612 231 L30 231 Z",
    vidrio: "M205 175 C240 153 305 143 370 145 C430 147 470 161 500 179 Z",
    ruedas: [145, 505], r: 38,
    faro: "M582 195 L608 201 L602 209 L580 204 Z", piloto: "M32 203 L66 197 L64 206 L34 210 Z",
  },
  sedan: {
    cuerpo: "M32 215 C32 199 50 193 88 189 L170 181 L215 151 C250 133 330 127 400 129 C450 131 480 147 505 173 L575 183 C602 189 610 201 610 215 L610 231 L32 231 Z",
    vidrio: "M222 173 L252 149 C285 139 340 136 395 138 C430 140 455 153 474 173 Z",
    ruedas: [148, 495], r: 36,
    faro: "M574 190 L604 197 L598 205 L572 200 Z", piloto: "M34 200 L64 196 L62 205 L36 208 Z",
  },
  suv: {
    cuerpo: "M34 208 C34 190 48 182 78 178 L150 172 C165 142 190 114 230 106 C300 98 400 98 470 108 C510 114 535 142 548 170 L590 178 C608 184 614 198 614 212 L614 233 L34 233 Z",
    vidrio: "M200 168 C212 134 230 118 262 114 C330 108 410 108 470 114 C500 120 520 142 530 168 Z",
    ruedas: [155, 495], r: 42,
    faro: "M590 186 L612 192 L608 202 L588 197 Z", piloto: "M36 192 L60 190 L58 202 L36 204 Z",
  },
  electrico: {
    cuerpo: "M32 218 C32 200 52 193 92 189 L185 176 C230 147 305 132 385 134 C455 136 505 156 545 178 L588 188 C606 193 612 205 612 218 L612 231 L32 231 Z",
    vidrio: "M210 174 C245 152 310 142 372 144 C432 146 474 160 504 178 Z",
    ruedas: [148, 502], r: 38,
    faro: "M578 190 L610 194 L608 199 L576 196 Z", piloto: "M32 198 L70 195 L70 199 L32 202 Z",
  },
};
 
let contadorSvg = 0;
 
const leerHex = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
 
function mezclar(hex, destino, t) {
  const a = leerHex(hex);
  const b = leerHex(destino);
  return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0")).join("");
}
 
function dibujarRueda(cx, r) {
  const rayos = [0, 72, 144, 216, 288]
    .map((a) => `<line x1="${cx}" y1="230" x2="${cx}" y2="${230 - r * 0.6}" transform="rotate(${a} ${cx} 230)" stroke="#6b737c" stroke-width="3"/>`)
    .join("");
  return `
    <circle cx="${cx}" cy="230" r="${r + 7}" fill="#0a0d12"/>
    <circle cx="${cx}" cy="230" r="${r}" fill="#14171c"/>
    <circle cx="${cx}" cy="230" r="${r * 0.66}" fill="#c9cfd6"/>
    ${rayos}
    <circle cx="${cx}" cy="230" r="${r * 0.2}" fill="#3a4048"/>`;
}
 
// Devuelve el SVG de un auto en el color indicado.
function crearSvgAuto(carroceria, hex, etiqueta = "") {
  const s = SILUETAS[carroceria];
  const id = `svg${++contadorSvg}`;
  const aria = etiqueta ? `role="img" aria-label="${etiqueta}"` : 'aria-hidden="true"';
  const claro = mezclar(hex, "#ffffff", 0.38);
  const oscuro = mezclar(hex, "#000000", 0.5);
 
  return `
  <svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" ${aria}>
    <defs>
      <linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${claro}"/>
        <stop offset="0.45" stop-color="${hex}"/>
        <stop offset="1" stop-color="${oscuro}"/>
      </linearGradient>
      <linearGradient id="${id}v" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#6c7a8c"/>
        <stop offset="1" stop-color="#10161f"/>
      </linearGradient>
    </defs>
    <ellipse cx="325" cy="274" rx="290" ry="13" fill="rgba(0,0,0,0.3)"/>
    <path d="${s.cuerpo}" fill="url(#${id}c)"/>
    <path d="${s.cuerpo}" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>
    <path d="${s.vidrio}" fill="url(#${id}v)"/>
    <path d="M345 150 L345 222" stroke="rgba(0,0,0,0.22)" stroke-width="2"/>
    <path d="M110 203 L570 203" stroke="rgba(0,0,0,0.2)" stroke-width="2"/>
    <path d="${s.faro}" fill="#f4f1e6"/>
    <path d="${s.piloto}" fill="#b3232f"/>
    ${s.ruedas.map((cx) => dibujarRueda(cx, s.r)).join("")}
  </svg>`;
}
 
// Foto real del auto (carpeta img/). Si el archivo no existe o falla, se usa la ilustración SVG.
function crearImagenAuto(auto) {
  return `<img class="foto" src="${auto.imagen}" alt="${auto.nombre}" loading="lazy" width="800" height="500"
    data-carroceria="${auto.carroceria}" data-color="${auto.colorBase}" />`;
}
 
// El evento "error" no se propaga, por eso se escucha en la fase de captura.
document.addEventListener(
  "error",
  (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.classList.contains("foto")) return;
    console.warn(`No se pudo cargar la imagen: ${img.getAttribute("src")}`);
    img.outerHTML = crearSvgAuto(img.dataset.carroceria, img.dataset.color, img.alt);
  },
  true
);
 
/* Estado */
 
let autos = []; // array de instancias de Automovil
let tasas = { estandar: 0.0135, promo: 0.01 };
let categoriaActiva = "Todos";
let textoBusqueda = "";
let soloFavoritos = false;
let favoritos = [];
let comparar = [];
let promoActiva = false;
let seleccion = { autoId: null, colorId: null, extras: [], cuotaPct: 30, plazo: 48 };
let temporizadorBusqueda = null;
 
/*  Referencias al DOM */
 
const $ = (id) => document.getElementById(id);
 
const el = {
  aviso: $("aviso-promo"), avisoTasa: $("aviso-tasa"), avisoActivar: $("aviso-activar"), avisoCerrar: $("aviso-cerrar"),
  heroImagen: $("hero-imagen"), statModelos: $("stat-modelos"), statTasa: $("stat-tasa"),
  tasaDia: $("tasa-dia"),
  buscar: $("buscar"), orden: $("orden"), filtros: $("filtros"), soloFavoritos: $("solo-favoritos"),
  simularError: $("simular-error"), estadoCarga: $("estado-carga"),
  errorCarga: $("error-carga"), errorCargaTexto: $("error-carga-texto"), reintentar: $("reintentar"),
  lista: $("lista-autos"), sinResultados: $("sin-resultados"),
  sinAuto: $("sin-auto"), detalle: $("detalle"), preview: $("preview"),
  autoCategoria: $("auto-categoria"), autoNombre: $("auto-nombre"),
  colores: $("colores"), colorNombre: $("color-nombre"), listaExtras: $("lista-extras"),
  cuotaPct: $("cuota-pct"), cuotaPctValor: $("cuota-pct-valor"), plazo: $("plazo"),
  resCuota: $("res-cuota"), resPrecio: $("res-precio"), resInicial: $("res-inicial"),
  resFinanciado: $("res-financiado"), resTasa: $("res-tasa"), resIntereses: $("res-intereses"), resTotal: $("res-total"),
  form: $("form-solicitud"), nombre: $("nombre"), correo: $("correo"), fecha: $("fecha"),
  btnSolicitar: $("btn-solicitar"), mensaje: $("mensaje"),
  barra: $("barra-comparar"), barraTexto: $("barra-texto"), btnComparar: $("btn-comparar"), btnLimpiar: $("btn-limpiar-comparar"),
  modalAuto: $("modal-auto"), modalContenido: $("modal-contenido"),
  modalComparar: $("modal-comparar"), compararContenido: $("comparar-contenido"),
  toasts: $("toasts"),
};
 
/*  Utilidades */
 
const formatoPesos = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
const pesos = (valor) => formatoPesos.format(valor);
const porcentaje = (valor) =>
  `${(valor * 100).toLocaleString("es-CO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
 
const hoyISO = () => new Date().toLocaleDateString("en-CA"); // AAAA-MM-DD en hora local
const buscarAuto = (id) => autos.find((a) => a.id === id);
const buscarColor = (id) => COLORES.find((c) => c.id === id);
 
// Cuota fija (sistema francés): P · i / (1 − (1 + i)^−n)
const calcularCuota = (financiado, tasa, meses) =>
  Math.round((financiado * tasa) / (1 - Math.pow(1 + tasa, -meses)));
 
function mostrarMensaje(texto, tipo = "ok") {
  el.mensaje.textContent = texto;
  el.mensaje.className = `mensaje mensaje--${tipo}`;
  el.mensaje.hidden = false;
}
 
function ocultarMensaje() {
  el.mensaje.hidden = true;
  el.mensaje.textContent = "";
}
 
// Notificación flotante que desaparece sola (setTimeout).
function mostrarToast(texto, tipo = "ok") {
  const toast = document.createElement("p");
  toast.className = `toast toast--${tipo}`;
  toast.textContent = texto;
  el.toasts.appendChild(toast);
  setTimeout(() => toast.remove(), DURACION_TOAST_MS);
}
 
/*  Promesas que simulan carga de datos */
 
// Se resuelve con el catálogo o se rechaza si "fallar" es true.
function obtenerAutos(fallar = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fallar) {
        reject(new Error("El servidor del catálogo no respondió."));
        return;
      }
      resolve(DATOS_AUTOS.map((datos) => new Automovil(datos)));
    }, RETARDO_CARGA_MS);
  });
}
 
// Se resuelve con las tasas vigentes del día.
function obtenerTasas(fallar = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fallar) {
        reject(new Error("No se pudieron consultar las tasas del día."));
        return;
      }
      resolve({ estandar: 0.0135, promo: 0.01 });
    }, RETARDO_TASAS_MS);
  });
}
 
// Simula el envío de la solicitud al asesor comercial.
function enviarSolicitud(solicitud) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!solicitud.auto) {
        reject(new Error("La solicitud no tiene un auto asociado."));
        return;
      }
      resolve({ codigo: `AM-${Math.floor(10000 + Math.random() * 90000)}`, ...solicitud });
    }, RETARDO_SOLICITUD_MS);
  });
}
 
/* Carga inicial: async/await + try/catch/finally */
 
async function cargarDatos() {
  el.errorCarga.hidden = true;
  el.estadoCarga.hidden = false;
  el.sinResultados.hidden = true;
  renderEsqueletos(6);
 
  try {
    const fallar = el.simularError.checked;
    // Las dos promesas se esperan en paralelo con Promise.all.
    const [lista, tasasDia] = await Promise.all([obtenerAutos(fallar), obtenerTasas(fallar)]);
 
    autos = lista;
    tasas = tasasDia;
    restaurarFavoritos();
    restaurarSeleccion();
    renderTasas();
    renderFiltros();
    renderCatalogo();
    renderCotizacion();
  } catch (error) {
    el.lista.replaceChildren();
    el.errorCargaTexto.textContent =
      `No pudimos cargar la colección (${error.message}) Revisa tu conexión e inténtalo de nuevo.`;
    el.errorCarga.hidden = false;
  } finally {
    // Se ejecuta siempre, con éxito o con error.
    el.estadoCarga.hidden = true;
  }
}
 
/*  Persistencia: try/catch/finally sobre JSON */
 
function guardar(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch (error) {
    console.warn(`No se pudo guardar "${clave}":`, error.message);
  }
}
 
function restaurarFavoritos() {
  let ids = [];
  try {
    ids = JSON.parse(localStorage.getItem(CLAVE_FAVORITOS)) ?? [];
    if (!Array.isArray(ids)) throw new TypeError("Los favoritos guardados no son una lista.");
  } catch (error) {
    console.warn("Favoritos inválidos, se reinician:", error.message);
    ids = [];
  } finally {
    favoritos = ids.filter((id) => autos.some((a) => a.id === id));
  }
}
 
function restaurarSeleccion() {
  let guardada = null;
  try {
    guardada = JSON.parse(localStorage.getItem(CLAVE_SELECCION));
    if (guardada !== null && (typeof guardada !== "object" || !Array.isArray(guardada.extras))) {
      throw new TypeError("La selección guardada no tiene el formato esperado.");
    }
  } catch (error) {
    console.warn("Selección guardada inválida, se reinicia:", error.message);
    guardada = null;
  } finally {
    if (guardada && buscarAuto(guardada.autoId)) {
      const pct = Number(guardada.cuotaPct);
      seleccion = {
        autoId: guardada.autoId,
        colorId: buscarColor(guardada.colorId) ? guardada.colorId : null,
        extras: guardada.extras.filter((id) => EXTRAS.some((e) => e.id === id)),
        cuotaPct: pct >= 20 && pct <= 70 ? pct : 30,
        plazo: PLAZOS.includes(Number(guardada.plazo)) ? Number(guardada.plazo) : 48,
      };
    }
  }
}
 
/*  Cálculo de la cotización */
 
function calcularCotizacion() {
  const auto = buscarAuto(seleccion.autoId);
  if (!auto) return null;
 
  const color = buscarColor(seleccion.colorId);
  const extras = EXTRAS.filter((e) => seleccion.extras.includes(e.id));
  const totalExtras = extras.reduce((acc, e) => acc + e.precio, 0);
  const precioTotal = auto.precio + totalExtras + (color ? color.extra : 0);
  const cuotaInicial = Math.round((precioTotal * seleccion.cuotaPct) / 100);
  const financiado = precioTotal - cuotaInicial;
  const tasa = promoActiva ? tasas.promo : tasas.estandar;
  const cuotaMensual = calcularCuota(financiado, tasa, seleccion.plazo);
  const intereses = cuotaMensual * seleccion.plazo - financiado;
 
  return { auto, color, precioTotal, cuotaInicial, financiado, tasa, cuotaMensual, intereses, totalPagar: cuotaInicial + cuotaMensual * seleccion.plazo };
}
 
/*  Render: portada, filtros y catálogo */
 
function renderHero() {
  el.heroImagen.innerHTML = `<img class="foto" src="img/hero.jpg" alt="Automóvil de lujo en el showroom" width="1200" height="750"
    data-carroceria="gt" data-color="#8f1d2c" />`;
}
 
function renderTasas() {
  el.statModelos.textContent = String(autos.length);
  el.statTasa.textContent = porcentaje(tasas.promo);
  el.avisoTasa.textContent = porcentaje(tasas.promo);
  el.tasaDia.textContent = `Tasa de hoy: ${porcentaje(tasas.estandar)} mensual`;
  el.tasaDia.hidden = false;
}
 
function renderEsqueletos(cantidad) {
  el.lista.replaceChildren();
  for (let i = 0; i < cantidad; i++) {
    const esqueleto = document.createElement("div");
    esqueleto.className = "esqueleto";
    esqueleto.setAttribute("aria-hidden", "true");
    esqueleto.innerHTML = '<div class="esqueleto__imagen"></div><div class="esqueleto__linea"></div><div class="esqueleto__linea esqueleto__linea--corta"></div>';
    el.lista.appendChild(esqueleto);
  }
}
 
function renderFiltros() {
  const categorias = ["Todos", ...new Set(autos.map((a) => a.categoria))];
  el.filtros.replaceChildren();
  categorias.forEach((categoria) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "filtro";
    boton.textContent = categoria;
    boton.dataset.categoria = categoria;
    boton.setAttribute("aria-pressed", String(categoria === categoriaActiva));
    el.filtros.appendChild(boton);
  });
}
 
function obtenerAutosVisibles() {
  const texto = textoBusqueda.trim().toLowerCase();
  const visibles = autos
    .filter((a) => categoriaActiva === "Todos" || a.categoria === categoriaActiva)
    .filter((a) => !soloFavoritos || favoritos.includes(a.id))
    .filter((a) => a.nombre.toLowerCase().includes(texto));
 
  const criterios = {
    "precio-asc": (a, b) => a.precio - b.precio,
    "precio-desc": (a, b) => b.precio - a.precio,
    "potencia-desc": (a, b) => b.potencia - a.potencia,
  };
  const criterio = criterios[el.orden.value];
  return criterio ? visibles.sort(criterio) : visibles;
}
 
function renderCatalogo() {
  const visibles = obtenerAutosVisibles();
  el.lista.replaceChildren();
  el.sinResultados.hidden = visibles.length > 0;
 
  visibles.forEach((auto) => {
    const elegido = auto.id === seleccion.autoId;
    const esFavorito = favoritos.includes(auto.id);
 
    const tarjeta = document.createElement("article");
    tarjeta.className = `auto${elegido ? " auto--elegido" : ""}`;
    tarjeta.dataset.id = auto.id;
    tarjeta.innerHTML = `
      <div class="auto__imagen">
        ${crearImagenAuto(auto)}
        <span class="auto__etiqueta"></span>
        <button type="button" class="favorito" data-accion="favorito" aria-pressed="${esFavorito}"
          aria-label="${esFavorito ? "Quitar de favoritos" : "Agregar a favoritos"}">${esFavorito ? "♥" : "♡"}</button>
      </div>
      <div class="auto__cuerpo">
        <h3 class="auto__nombre"><span class="auto__marca"></span><span class="auto__modelo"></span></h3>
        <p class="auto__motor"></p>
        <ul class="auto__datos">
          <li><strong>${auto.potencia}</strong> hp</li>
          <li><strong>${auto.aceleracion.toFixed(1)}</strong> s 0-100</li>
        </ul>
        <p class="auto__precio">${pesos(auto.precio)}</p>
        <div class="auto__acciones">
          <button type="button" class="boton boton--borde" data-accion="detalle">Ver detalle</button>
          <button type="button" class="boton ${elegido ? "boton--elegido" : ""}" data-accion="cotizar">${elegido ? "Cotizando" : "Cotizar"}</button>
        </div>
        <label class="casilla casilla--comparar">
          <input type="checkbox" data-accion="comparar" ${comparar.includes(auto.id) ? "checked" : ""} />
          Comparar
        </label>
      </div>`;
    tarjeta.querySelector(".auto__etiqueta").textContent = `${auto.categoria}, ${auto.anio}`;
    tarjeta.querySelector(".auto__marca").textContent = auto.marca;
    tarjeta.querySelector(".auto__modelo").textContent = auto.modelo;
    tarjeta.querySelector(".auto__motor").textContent = `${auto.motor} · ${auto.traccion}`;
    el.lista.appendChild(tarjeta);
  });
}
 
/* Render: panel de cotización */
 
function renderControles(auto) {
  const colorActual = buscarColor(seleccion.colorId);
 
  el.colores.replaceChildren();
  COLORES.forEach((color) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "color";
    boton.dataset.color = color.id;
    boton.style.setProperty("--muestra", color.hex);
    boton.setAttribute("role", "radio");
    boton.setAttribute("aria-checked", String(color.id === (colorActual ? colorActual.id : null)));
    boton.setAttribute("aria-label", `${color.nombre}${color.extra ? `, más ${pesos(color.extra)}` : ", sin costo"}`);
    el.colores.appendChild(boton);
  });
 
  el.listaExtras.replaceChildren();
  EXTRAS.forEach((extra) => {
    const fila = document.createElement("label");
    fila.className = "extra";
    fila.innerHTML = `<input type="checkbox" value="${extra.id}" ${seleccion.extras.includes(extra.id) ? "checked" : ""} />
      <span></span><span class="extra__precio">+ ${pesos(extra.precio)}</span>`;
    fila.querySelector("span").textContent = extra.nombre;
    el.listaExtras.appendChild(fila);
  });
 
  el.plazo.replaceChildren();
  PLAZOS.forEach((meses) => {
    const opcion = document.createElement("option");
    opcion.value = String(meses);
    opcion.textContent = `${meses} meses`;
    opcion.selected = meses === seleccion.plazo;
    el.plazo.appendChild(opcion);
  });
 
  el.cuotaPct.value = String(seleccion.cuotaPct);
  el.autoCategoria.textContent = auto.categoria;
  el.autoNombre.textContent = auto.nombre;
}
 
function renderCotizacion() {
  const cotizacion = calcularCotizacion();
  el.sinAuto.hidden = Boolean(cotizacion);
  el.detalle.hidden = !cotizacion;
  if (!cotizacion) return;
 
  renderControles(cotizacion.auto);
  actualizarNumeros();
}
 
// Actualiza vista previa y números sin recrear los controles que el usuario está usando.
function actualizarNumeros() {
  const c = calcularCotizacion();
  if (!c) return;
 
  const hex = c.color ? c.color.hex : c.auto.colorBase;
  el.preview.innerHTML = crearSvgAuto(c.auto.carroceria, hex, `Vista previa de ${c.auto.nombre}`);
  el.colorNombre.textContent = c.color ? c.color.nombre : "Original de fábrica";
  el.colores.querySelectorAll(".color").forEach((b) => {
    b.setAttribute("aria-checked", String(c.color ? b.dataset.color === c.color.id : false));
  });
 
  el.cuotaPctValor.textContent = `${seleccion.cuotaPct}%`;
  el.resCuota.textContent = pesos(c.cuotaMensual);
  el.resPrecio.textContent = pesos(c.precioTotal);
  el.resInicial.textContent = pesos(c.cuotaInicial);
  el.resFinanciado.textContent = pesos(c.financiado);
  el.resTasa.textContent = porcentaje(c.tasa);
  el.resIntereses.textContent = pesos(c.intereses);
  el.resTotal.textContent = pesos(c.totalPagar);
}
 
/*  Ventanas: detalle y comparador  */
 
function abrirDetalle(id) {
  const auto = buscarAuto(id);
  if (!auto) return;
 
  el.modalContenido.innerHTML = `
    <div class="modal__imagen">${crearImagenAuto(auto)}</div>
    <div class="modal__cuerpo">
      <p class="auto__etiqueta-simple"></p>
      <h3 id="modal-titulo" class="modal__titulo"></h3>
      <p class="modal__descripcion"></p>
      <dl class="ficha">
        <div><dt>Motor</dt><dd id="d-motor"></dd></div>
        <div><dt>Tracción</dt><dd id="d-traccion"></dd></div>
        <div><dt>Potencia</dt><dd>${auto.potencia} hp</dd></div>
        <div><dt>0 a 100 km/h</dt><dd>${auto.aceleracion.toFixed(1)} s</dd></div>
        <div><dt>Precio de referencia</dt><dd>${pesos(auto.precio)}</dd></div>
      </dl>
      <div class="modal__acciones">
        <button type="button" class="boton" data-accion="cotizar-modal">Cotizar este modelo</button>
        <button type="button" class="boton boton--borde" data-accion="cerrar-modal">Cerrar</button>
      </div>
    </div>`;
  el.modalContenido.querySelector(".auto__etiqueta-simple").textContent = `${auto.categoria}, ${auto.anio}`;
  el.modalContenido.querySelector(".modal__titulo").textContent = auto.nombre;
  el.modalContenido.querySelector(".modal__descripcion").textContent = auto.descripcion;
  el.modalContenido.querySelector("#d-motor").textContent = auto.motor;
  el.modalContenido.querySelector("#d-traccion").textContent = auto.traccion;
  el.modalContenido.dataset.id = auto.id;
  el.modalAuto.showModal();
}
 
function abrirComparador() {
  const elegidos = comparar.map(buscarAuto).filter(Boolean);
  const cuotaEstimada = (a) => pesos(calcularCuota(a.precio * 0.7, tasas.estandar, 48));
 
  const filas = [
    ["Categoría", (a) => a.categoria],
    ["Motor", (a) => a.motor],
    ["Tracción", (a) => a.traccion],
    ["Potencia", (a) => `${a.potencia} hp`],
    ["0 a 100 km/h", (a) => `${a.aceleracion.toFixed(1)} s`],
    ["Precio de referencia", (a) => pesos(a.precio)],
    ["Cuota estimada (30% inicial, 48 meses)", cuotaEstimada],
  ];
 
  const tabla = document.createElement("table");
  tabla.className = "tabla";
  const cabecera = tabla.createTHead().insertRow();
  cabecera.insertCell().outerHTML = '<th scope="col"><span class="visualmente-oculto">Característica</span></th>';
  elegidos.forEach((a) => {
    const th = document.createElement("th");
    th.scope = "col";
    th.innerHTML = `<div class="tabla__img">${crearImagenAuto(a)}</div><span></span>`;
    th.querySelector("span").textContent = a.nombre;
    cabecera.appendChild(th);
  });
  const cuerpo = tabla.createTBody();
  filas.forEach(([titulo, obtener]) => {
    const fila = cuerpo.insertRow();
    const th = document.createElement("th");
    th.scope = "row";
    th.textContent = titulo;
    fila.appendChild(th);
    elegidos.forEach((a) => (fila.insertCell().textContent = obtener(a)));
  });
 
  el.compararContenido.replaceChildren();
  const titulo = document.createElement("h3");
  titulo.id = "comparar-titulo";
  titulo.className = "modal__titulo";
  titulo.textContent = "Comparar modelos";
  const envoltorio = document.createElement("div");
  envoltorio.className = "tabla__scroll";
  envoltorio.appendChild(tabla);
  const cerrar = document.createElement("button");
  cerrar.type = "button";
  cerrar.className = "boton boton--borde";
  cerrar.dataset.accion = "cerrar-modal";
  cerrar.textContent = "Cerrar";
  const caja = document.createElement("div");
  caja.className = "modal__cuerpo";
  caja.append(titulo, envoltorio, cerrar);
  el.compararContenido.appendChild(caja);
  el.modalComparar.showModal();
}
 
function renderBarraComparar() {
  el.barra.hidden = comparar.length === 0;
  el.barraTexto.textContent = `${comparar.length} de ${MAX_COMPARAR} modelos para comparar`;
  el.btnComparar.disabled = comparar.length < 2;
}
 
/*  Temporizador: beneficio a los pocos segundos  */
 
function activarPromo() {
  if (promoActiva) return;
  promoActiva = true;
  actualizarNumeros();
  mostrarToast(`Tasa preferencial activada: ${porcentaje(tasas.promo)} mensual.`);
}
 
function programarAviso() {
  setTimeout(() => {
    if (promoActiva) return; // Si ya la activó, no se muestra.
    el.aviso.hidden = false;
  }, RETARDO_AVISO_MS);
}
 
/*  Enviar solicitud: async/await + try/catch/finally */
 
function validarSolicitud(nombre, correo, fecha) {
  if (!seleccion.autoId) throw new Error("Elige un modelo antes de enviar la solicitud.");
  if (nombre.trim().length < 3) throw new Error("Escribe tu nombre completo.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) {
    throw new Error("Escribe un correo válido, por ejemplo nombre@correo.com.");
  }
  if (!fecha || fecha < hoyISO()) throw new Error("Elige una fecha de visita de hoy en adelante.");
}
 
async function manejarSolicitud(evento) {
  evento.preventDefault();
  ocultarMensaje();
  el.btnSolicitar.disabled = true;
  el.btnSolicitar.textContent = "Enviando…";
 
  try {
    validarSolicitud(el.nombre.value, el.correo.value, el.fecha.value);
 
    const c = calcularCotizacion();
    const respuesta = await enviarSolicitud({
      nombre: el.nombre.value.trim(),
      correo: el.correo.value.trim(),
      fecha: el.fecha.value,
      auto: c.auto.nombre,
      color: c.color ? c.color.nombre : "Original de fábrica",
      cuotaMensual: c.cuotaMensual,
    });
 
    mostrarMensaje(
      `Solicitud ${respuesta.codigo} enviada. Un asesor te escribirá a ${respuesta.correo} con la propuesta ` +
      `del ${respuesta.auto} (${respuesta.color}). Cuota estimada: ${pesos(respuesta.cuotaMensual)}.`,
      "ok"
    );
    el.form.reset();
  } catch (error) {
    mostrarMensaje(error.message, "error");
  } finally {
    el.btnSolicitar.disabled = false;
    el.btnSolicitar.textContent = "Enviar solicitud";
  }
}
 
/*  Eventos */
 
function elegirAuto(id) {
  if (seleccion.autoId !== id) {
    seleccion = { autoId: id, colorId: null, extras: [], cuotaPct: 30, plazo: 48 };
  }
  guardar(CLAVE_SELECCION, seleccion);
  ocultarMensaje();
  renderCatalogo();
  renderCotizacion();
  $("cotizacion").scrollIntoView({ behavior: "smooth", block: "start" });
}
 
function alternarFavorito(id) {
  favoritos = favoritos.includes(id) ? favoritos.filter((f) => f !== id) : [...favoritos, id];
  guardar(CLAVE_FAVORITOS, favoritos);
  const auto = buscarAuto(id);
  mostrarToast(favoritos.includes(id) ? `${auto.nombre} agregado a favoritos.` : `${auto.nombre} quitado de favoritos.`, "info");
  renderCatalogo();
}
 
function registrarEventos() {
  el.lista.addEventListener("click", (e) => {
    const boton = e.target.closest("button[data-accion]");
    const tarjeta = e.target.closest(".auto");
    if (!boton || !tarjeta) return;
    const id = Number(tarjeta.dataset.id);
    if (boton.dataset.accion === "favorito") alternarFavorito(id);
    if (boton.dataset.accion === "detalle") abrirDetalle(id);
    if (boton.dataset.accion === "cotizar") elegirAuto(id);
  });
 
  el.lista.addEventListener("change", (e) => {
    if (e.target.dataset.accion !== "comparar") return;
    const id = Number(e.target.closest(".auto").dataset.id);
    if (e.target.checked && comparar.length >= MAX_COMPARAR) {
      e.target.checked = false;
      mostrarToast(`Solo puedes comparar hasta ${MAX_COMPARAR} modelos.`, "error");
      return;
    }
    comparar = e.target.checked ? [...comparar, id] : comparar.filter((c) => c !== id);
    renderBarraComparar();
  });
 
  el.filtros.addEventListener("click", (e) => {
    const boton = e.target.closest("button[data-categoria]");
    if (!boton) return;
    categoriaActiva = boton.dataset.categoria;
    renderFiltros();
    renderCatalogo();
  });
 
  // Búsqueda con retardo (debounce con setTimeout)
  el.buscar.addEventListener("input", () => {
    clearTimeout(temporizadorBusqueda);
    temporizadorBusqueda = setTimeout(() => {
      textoBusqueda = el.buscar.value;
      renderCatalogo();
    }, RETARDO_BUSQUEDA_MS);
  });
 
  el.orden.addEventListener("change", renderCatalogo);
  el.soloFavoritos.addEventListener("change", () => {
    soloFavoritos = el.soloFavoritos.checked;
    renderCatalogo();
  });
 
  // Panel de cotización
  el.colores.addEventListener("click", (e) => {
    const boton = e.target.closest("button[data-color]");
    if (!boton) return;
    seleccion.colorId = boton.dataset.color;
    guardar(CLAVE_SELECCION, seleccion);
    actualizarNumeros();
  });
 
  el.listaExtras.addEventListener("change", (e) => {
    if (e.target.type !== "checkbox") return;
    seleccion.extras = e.target.checked
      ? [...seleccion.extras, e.target.value]
      : seleccion.extras.filter((id) => id !== e.target.value);
    guardar(CLAVE_SELECCION, seleccion);
    actualizarNumeros();
  });
 
  el.cuotaPct.addEventListener("input", () => {
    seleccion.cuotaPct = Number(el.cuotaPct.value);
    guardar(CLAVE_SELECCION, seleccion);
    actualizarNumeros();
  });
 
  el.plazo.addEventListener("change", () => {
    seleccion.plazo = Number(el.plazo.value);
    guardar(CLAVE_SELECCION, seleccion);
    actualizarNumeros();
  });
 
  el.form.addEventListener("submit", manejarSolicitud);
  el.reintentar.addEventListener("click", cargarDatos);
 
  // Comparador
  el.btnComparar.addEventListener("click", abrirComparador);
  el.btnLimpiar.addEventListener("click", () => {
    comparar = [];
    renderBarraComparar();
    renderCatalogo();
  });
 
  // Ventanas (dialog)
  el.modalContenido.addEventListener("click", (e) => {
    const boton = e.target.closest("button[data-accion]");
    if (!boton) return;
    if (boton.dataset.accion === "cerrar-modal") el.modalAuto.close();
    if (boton.dataset.accion === "cotizar-modal") {
      const id = Number(el.modalContenido.dataset.id);
      el.modalAuto.close();
      elegirAuto(id);
    }
  });
  el.compararContenido.addEventListener("click", (e) => {
    if (e.target.closest('button[data-accion="cerrar-modal"]')) el.modalComparar.close();
  });
  [el.modalAuto, el.modalComparar].forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.close(); // clic en el fondo
    });
  });
 
  // Aviso temporizado
  el.avisoActivar.addEventListener("click", () => {
    activarPromo();
    el.aviso.hidden = true;
  });
  el.avisoCerrar.addEventListener("click", () => {
    el.aviso.hidden = true;
  });
}
 
/*  Inicio */
 
function iniciar() {
  el.fecha.min = hoyISO();
  renderHero();
  registrarEventos();
  renderBarraComparar();
  programarAviso();
  cargarDatos();
}
 
iniciar();
 
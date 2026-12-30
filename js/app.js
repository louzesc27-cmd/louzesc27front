// ==========================================================================
// LOUZE - APLICACIÓN PRINCIPAL (Tienda, Carrito, Personalizador y Panel Admin)
// ==========================================================================

// Logo de Louze (corona dorada, fondo transparente)
const LOGO = "data:image/webp;base64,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";

// ================== DATOS INICIALES ==================
// Se usan solo la primera vez. Después todo se cambia desde "Acceso emprendedor".
const DATOS_INICIALES = {
  tienda: {
    nombre: "Louze",
    whatsapp: "584128950580",   // 0412-8950580 en formato internacional
    instagram: "https://www.instagram.com/louze_sc",
    tiktok: "https://www.tiktok.com/@louze_sc",
    retiro: true,               // ofrecer retiro en persona
    puntoRetiro: "Gimnasio El Edén, Barrio Obrero",
    mapaRetiro: "https://www.google.com/maps/place/7%C2%B047'45.0%22N+72%C2%B013'03.5%22W/@7.7952001,-72.2176128,18.5z/data=!4m4!3m3!8m2!3d7.795825!4d-72.217625?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
    horarioRetiro: "Lunes a viernes, 5:30 p. m.",
  },
  // Tasas del día: cuántos pesos vale 1 dólar y 1 bolívar (null = sin definir)
  // Bolívares: pesos ÷ tasa, redondeado (ej. 10.000 COP ÷ 2,9 = Bs 3.448)
  tasas: { usd: null, bs: 2.9 },
  // moneda: "COP" pesos, "USD" dólares, "Bs" bolívares
  // datos: una línea por dato, con el formato "Nombre del dato: valor"
  // referencia: qué comprobante se le pide a la clienta ("" = no pide ninguno, como en efectivo)
  pagos: [
    { nombre: "Pago móvil", moneda: "Bs",
      datos: "Banco: Banco de Venezuela\nTeléfono: 0414-9762446\nCédula: 31.481.171",
      referencia: "Número de referencia" },
    { nombre: "Bancolombia", moneda: "COP",
      datos: "Cuenta de ahorros: 629-895073-17\nTitular: Norelys Duitama\nCédula: 1.232.396.413",
      referencia: "Número de comprobante" },
    { nombre: "Binance", moneda: "USD",
      datos: "Correo: Luisana.chacon27@gmail.com",
      referencia: "ID de la orden" },
    { nombre: "Efectivo", moneda: "COP", datos: "", referencia: "" },
    { nombre: "Efectivo", moneda: "USD", datos: "", referencia: "" },
  ],
  // Catálogos por temporada. El PDF se sube desde el panel.
  // archivo: ruta de un PDF publicado junto a la página (ej. "catalogos/oro.pdf"), para que lo vean todas las clientas
  catalogos: [
    { id: "oro", nombre: "Oro", temporada: "", archivo: "", pdfNombre: "", pdfTamano: 0, pdfFecha: "" },
    { id: "plata", nombre: "Plata", temporada: "", archivo: "", pdfNombre: "", pdfTamano: 0, pdfFecha: "" },
  ],
  // Texto de la página Quiénes somos (se edita desde el panel)
  nosotros: {
    lema: "Nuestra Esencia: Elegancia que Empodera",
    intro: "En LOUZE creemos que los accesorios no son un simple complemento; son una declaración de intenciones. Nacimos en San Cristóbal con una misión clara: acompañar a la mujer moderna en su día a día a través de piezas de joyería fina —collares, anillos y zarcillos— diseñadas para resistir el ritmo de su vida y realzar su presencia.",
    destacada: "Queremos que cada pieza sea un recordatorio tangible de tu propio valor. Porque cuando una mujer elige qué ponerse por la mañana, también está eligiendo cómo quiere pisar el mundo: con seguridad, con elegancia y con un poder inquebrantable.",
    tituloValores: "Nuestros Principios y Valores",
    valores: [
      { titulo: "Autoridad y Presencia",
        texto: "Diseñamos para que cada mujer sienta que ocupa su espacio con seguridad, luciendo accesorios que transmiten distinción y carácter." },
      { titulo: "Calidad Duradera",
        texto: "Apostamos por piezas resistentes y de excelente acabado (como el acero inoxidable), pensadas para acompañarte hoy, mañana y siempre, sin perder su brillo." },
      { titulo: "Versatilidad Sofisticada",
        texto: "Sabemos que tu agenda es dinámica. Por eso, nuestros accesorios están creados para adaptarse sin esfuerzo a cualquier momento, desde una reunión importante hasta una salida casual." },
      { titulo: "Ambición sin Límites",
        texto: "Creemos en las mujeres que sueñan en grande, que construyen su propio camino y que buscan sentirse inspiradas y poderosas en cada faceta de su vida." },
    ],
    tituloPerfiles: "¿Para quién es LOUZE?",
    introPerfiles: "Nuestra comunidad está formada por mujeres auténticas, decididas y multifacéticas. LOUZE es para ti si te identificas con alguno de estos perfiles:",
    perfiles: [
      { titulo: "La joven estudiante y emprendedora",
        texto: "Esa fuerza joven que equilibra los libros, los proyectos, los sueños de negocio y las ganas de comerse el mundo, buscando siempre un estilo que refleje su madurez y ambición." },
      { titulo: "La mamá trabajadora",
        texto: "Esa mujer imparable que lidera con el ejemplo, gestiona su tiempo con maestría y necesita sentirse cómoda, arreglada y segura de sí misma en cada rol que desempeña." },
    ],
    cierre: "En definitiva, LOUZE es para la mujer que quiere sentirse bien en su propia piel, que valora la calidad y que busca en los detalles pequeños el impulso perfecto para sentirse poderosa y lista para conquistar cualquier meta.",
  },
  notaCatalogos: "Estos pedidos tardan 2 semanas en llegar. Para pedirlo pagas la mitad y la otra mitad la pagas al llegar el pedido.",
  // Precios en pesos colombianos. precio: null = el delivery se acuerda por WhatsApp
  zonas: [
    { nombre: "Abejal de Palmira", precio: 15000 },
    { nombre: "Alcabala Mirador", precio: 7000 },
    { nombre: "Arjona", precio: 15000 },
    { nombre: "Av. Ferrero Tamayo", precio: 10000 },
    { nombre: "Av. Libertador", precio: 7000 },
    { nombre: "Barrancas", precio: 5000 },
    { nombre: "Barrio Bolívar", precio: 10000 },
    { nombre: "Barrio El Río", precio: 10000 },
    { nombre: "Barrio Obrero", precio: 10000 },
    { nombre: "Barrio Sucre", precio: 15000 },
    { nombre: "Caneyes", precio: 12000 },
    { nombre: "Capachito", precio: 20000 },
    { nombre: "Capacho", precio: 30000 },
    { nombre: "Centro", precio: 8000 },
    { nombre: "Copa de Oro", precio: 18000 },
    { nombre: "Cordero", precio: 25000 },
    { nombre: "Cueva del Oso", precio: 15000 },
    { nombre: "El Diamante", precio: 12000 },
    { nombre: "El Llanito", precio: 20000 },
    { nombre: "El Pueblito", precio: 20000 },
    { nombre: "El Tope", precio: 15000 },
    { nombre: "El Valle", precio: 15000 },
    { nombre: "Hospital Central", precio: 12000 },
    { nombre: "Junco Páramo", precio: 20000 },
    { nombre: "La 14 de Táriba", precio: 10000 },
    { nombre: "La Alianza", precio: 15000 },
    { nombre: "La Castra", precio: 12000 },
    { nombre: "La Concordia", precio: 10000 },
    { nombre: "La Ermita", precio: 8000 },
    { nombre: "La Guayana", precio: 10000 },
    { nombre: "La Playa", precio: 12000 },
    { nombre: "La Policlínica", precio: 12000 },
    { nombre: "La ULA", precio: 12000 },
    { nombre: "Lagunillas", precio: 15000 },
    { nombre: "Las Acacias", precio: 12000 },
    { nombre: "Las Lomas", precio: 7000 },
    { nombre: "Las Vegas de Táriba", precio: 10000 },
    { nombre: "Marco Tulio", precio: 15000 },
    { nombre: "Palo Gordo", precio: 15000 },
    { nombre: "Pan de Azúcar", precio: 15000 },
    { nombre: "Patiecitos, Palmira", precio: 12000 },
    { nombre: "Pirineos I", precio: 12000 },
    { nombre: "Pirineos II", precio: 15000 },
    { nombre: "Pueblo Nuevo", precio: 12000 },
    { nombre: "Puente Real", precio: 8000 },
    { nombre: "Riveras", precio: 7000 },
    { nombre: "Rómulo", precio: 12000 },
    { nombre: "San Rafael", precio: 20000 },
    { nombre: "Santa Cecilia", precio: 12000 },
    { nombre: "Santa Eduviges", precio: 12000 },
    { nombre: "Santa Elena", precio: 10000 },
    { nombre: "Santa Teresa", precio: 10000 },
    { nombre: "Táriba", precio: 7000 },
    { nombre: "Unidad Vecinal", precio: 12000 },
    { nombre: "Urb. Mérida", precio: 12000 },
    { nombre: "Zona Industrial Paramillo", precio: 12000 },
    { nombre: "Zorca Providencia", precio: 10000 },
    { nombre: "Zorca San Isidro", precio: 15000 },
    { nombre: "Otra zona", precio: null },
  ],
  // imagenes: fotos del producto (la primera es la portada)
  // personaliza: "corazon" = la clienta sube 1 foto en corazón (relicarios)
  //              "llavero" = la clienta sube 2 fotos rectangulares, una por cada lado
  productos: [
    { id: 1,  nombre: "Collar corazón",           categoria: "Collares",   precio: 35000, stock: 10, imagenes: [] },
    { id: 2,  nombre: "Collar con inicial",       categoria: "Collares",   precio: 40000, stock: 6,  imagenes: [] },
    { id: 3,  nombre: "Pulsera de eslabones",     categoria: "Pulseras",   precio: 30000, stock: 8,  imagenes: [] },
    { id: 4,  nombre: "Pulsera tejida",           categoria: "Pulseras",   precio: 25000, stock: 0,  imagenes: [] },
    { id: 5,  nombre: "Anillo liso",              categoria: "Anillos",    precio: 20000, stock: 12, imagenes: [] },
    { id: 6,  nombre: "Anillo con circón",        categoria: "Anillos",    precio: 28000, stock: 3,  imagenes: [] },
    { id: 7,  nombre: "Aretes de argolla",        categoria: "Aretes",     precio: 22000, stock: 15, imagenes: [] },
    { id: 8,  nombre: "Aretes estrella",          categoria: "Aretes",     precio: 18000, stock: 2,  imagenes: [] },
    { id: 9,  nombre: "Relicario corazón",        categoria: "Relicarios", precio: 55000, stock: 5,  imagenes: [], personaliza: "corazon" },
    { id: 10, nombre: "Relicario corazón grande", categoria: "Relicarios", precio: 65000, stock: 3,  imagenes: [], personaliza: "corazon" },
    { id: 11, nombre: "Llavero personalizado",    categoria: "Llaveros",   precio: 30000, stock: 10, imagenes: [], personaliza: "llavero" },
  ],
};

// ---------- Guardado (por ahora en este navegador; después se conecta a Firebase) ----------
const CLAVE = "louze-datos-v2";   // v2: zonas reales de entrega

function cargarDatos() {
  const base = JSON.parse(JSON.stringify(DATOS_INICIALES));
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE));
    if (guardado) {
      const d = { ...base, ...guardado, tienda: { ...base.tienda, ...guardado.tienda }, tasas: {
        usd: guardado.tasas?.usd ?? base.tasas.usd,
        bs: guardado.tasas?.bs ?? base.tasas.bs,
      } };
      delete d.tienda.pin;   // la clave vieja ya no se usa: ahora se entra con el código seguro
      if (!d.pagos.length || typeof d.pagos[0] === "string") d.pagos = base.pagos;   // formato anterior
      d.productos.forEach(p => {   // productos guardados con el formato anterior
        if (!Array.isArray(p.imagenes)) p.imagenes = p.img ? [p.img] : [];
        delete p.img;
        if (p.foto === true) p.personaliza = "corazon";
        delete p.foto;
      });
      if (!d.llaveroAgregado) {   // agrega el llavero una sola vez a una tienda ya guardada
        const llavero = base.productos.find(x => x.personaliza === "llavero");
        if (!d.productos.some(x => x.personaliza === "llavero"))
          d.productos.push({ ...llavero, id: Math.max(0, ...d.productos.map(x => x.id)) + 1 });
        d.llaveroAgregado = true;
      }
      d.pagos.forEach(m => {   // métodos guardados antes de tener datos de pago
        const igual = base.pagos.find(b => b.nombre === m.nombre && b.moneda === m.moneda);
        if (m.datos === undefined) m.datos = igual?.datos || "";
        if (m.referencia === undefined) m.referencia = igual?.referencia || "";
      });
      return d;
    }
  } catch (e) {}
  return base;
}

function guardarDatos() {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(datos));
    return true;
  } catch (e) {
    if (e.name === "QuotaExceededError") {
      aviso("No hay espacio para guardar. Usa fotos más livianas.");
      return false;
    }
    return true;   // vista previa sin guardado: los cambios se ven, pero se pierden al recargar
  }
}

// Envía un formulario aunque la página esté dentro de una vista previa que bloquea formularios
function alEnviar(form, accion) {
  form.addEventListener("submit", e => { e.preventDefault(); accion(); });
  form.querySelector("[type=submit]").addEventListener("click", e => {
    e.preventDefault();
    if (form.reportValidity()) accion();
  });
}

let datos = cargarDatos();

// ---------- Utilidades ----------
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const prod = id => datos.productos.find(p => p.id === id);
const pesos = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", minimumFractionDigits: 0, maximumFractionDigits: 0 });
const dinero = n => pesos.format(n);
const precioUsdDe = p => {
  const n = Number(p?.precioUsd);
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : 0;
};
function dineroUsd(n) {
  const v = Math.round((Number(n) || 0) * 100) / 100;
  const entero = Math.abs(v - Math.round(v)) < 1e-6;
  return "$" + (entero ? Math.round(v).toLocaleString("en-US") : v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
}
const usdCampo = n => {
  if (n == null || n === "") return "0";
  const v = Math.round((Number(n) || 0) * 100) / 100;
  return Number.isFinite(v) && v >= 0 ? String(v) : "0";
};
let carrito = [];        // { key, id, cant, fotos }

// Productos que llevan fotos de la clienta
const PERSONALIZA = {
  corazon:   { lados: 1, forma: "corazon",  etiqueta: "Con tu foto",  ayuda: "Sube una foto y acomódala dentro del corazón." },
  llavero:   { lados: 2, forma: "rect",     etiqueta: "Con 2 fotos",  ayuda: "Sube una foto para cada lado y acomódala dentro del rectángulo." },
  polaroid9: { lados: 9, forma: "polaroid", etiqueta: "Con 9 fotos",  ayuda: "Sube tus 9 fotos (del 1 al 9, puedes elegir varias a la vez) y acomoda cada una dentro de su Polaroid." },
};
const tipoDe = p => {
  if (PERSONALIZA[p.personaliza]) return PERSONALIZA[p.personaliza];
  if (/polaroid/i.test(p.nombre || "") && /9/.test(p.nombre || "")) return PERSONALIZA.polaroid9;
  return null;
};
let categoria = "Todos";
let siguienteKey = 1;

const enCarrito = id => carrito.filter(l => l.id === id).reduce((s, l) => s + l.cant, 0);
const disponible = id => prod(id).stock - enCarrito(id);

// ---------- Monedas ----------
const MONEDAS = { COP: "pesos", USD: "dólares", Bs: "bolívares" };
const dosDecimales = n => n.toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const numeroVE = n => n.toLocaleString("es-VE");                 // 2.9 → "2,9"
// Acepta "2,9", "2.9", "4000" o "4.000" (punto de miles)
// Pesos: no tienen decimales, así que se quitan puntos y comas ("35.000", "35,000" o "35000" = 35000)
function leerPesos(texto) {
  const digitos = String(texto).replace(/\D/g, "");
  return digitos ? parseInt(digitos, 10) : NaN;
}
const pesosCampo = n => n == null || n === "" ? "" : Number(n).toLocaleString("es-CO");   // 35000 → "35.000"

function leerNumero(texto) {
  let t = String(texto).trim();
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, "");
  return parseFloat(t.replace(",", "."));
}
const pagoElegido = () => datos.pagos[$("#pago").value] || { nombre: "A convenir", moneda: "COP" };

// Pasa un monto en pesos a la moneda del pago. Devuelve null si falta la tasa.
function convertir(cop, moneda) {
  if (moneda === "COP") return dinero(cop);
  if (moneda === "Bs") {
    if (!datos.tasas.bs) return null;
    return "Bs " + numeroVE(Math.round(cop / datos.tasas.bs));   // pesos ÷ tasa, redondeado
  }
  if (!datos.tasas.usd) return null;
  return "USD " + dosDecimales(Math.ceil(cop / datos.tasas.usd * 100) / 100);   // hacia arriba al céntimo
}

// Saca el enlace de un texto compartido desde Google Maps
const extraerEnlace = texto => (texto.match(/https?:\/\/\S+/) || [""])[0];

// Extrae coordenadas (lat, lng) o búsqueda de un enlace de Google Maps para mostrar la mini vista previa del mapa
function urlEmbedMapa(url, nombreLugar = "") {
  if (!url) return "";
  // 1. Buscar patrón !3dLAT!4dLNG (ubicación exacta del pin en enlaces de Google Maps)
  const mPin = url.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
  if (mPin) return `https://maps.google.com/maps?q=${mPin[1]},${mPin[2]}&z=17&output=embed`;
  // 2. Buscar patrón ?q=LAT,LNG o @LAT,LNG
  const mCoord = url.match(/[?@](-?\d+\.\d+),(-?\d+\.\d+)/);
  if (mCoord) return `https://maps.google.com/maps?q=${mCoord[1]},${mCoord[2]}&z=17&output=embed`;
  // 3. Respaldo por nombre del punto de encuentro
  const q = encodeURIComponent(nombreLugar || url);
  return `https://maps.google.com/maps?q=${q}&z=16&output=embed`;
}

// Convierte 0412-895.05.80 en 584128950580
function normalizarWsp(v) {
  v = v.replace(/\D/g, "");
  return v.startsWith("0") ? "58" + v.slice(1) : v;
}

function aviso(texto) {
  const t = $("#toast");
  t.textContent = texto;
  t.classList.add("on");
  clearTimeout(aviso.timer);
  aviso.timer = setTimeout(() => t.classList.remove("on"), 2200);
}

function reducirImagen(archivo, lado = 640) {
  return new Promise((ok, mal) => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, lado / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      ok(c.toDataURL("image/jpeg", 0.75));
    };
    img.onerror = mal;
    img.src = URL.createObjectURL(archivo);
  });
}

// ---------- Catálogo ----------
function renderChips() {
  const cats = ["Todos", ...new Set(datos.productos.map(p => p.categoria))];
  if (!cats.includes(categoria)) categoria = "Todos";
  $("#chips").innerHTML = cats.map(c =>
    `<button class="chip ${c === categoria ? "activo" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
}

function renderCatalogo() {
  const q = $("#buscar").value.trim().toLowerCase();
  const lista = datos.productos.filter(p =>
    (categoria === "Todos" || p.categoria === categoria) && p.nombre.toLowerCase().includes(q));

  $("#catalogo").innerHTML = lista.map(p => {
    let etiqueta = "", boton;
    if (p.stock <= 0) {
      etiqueta = `<span class="etiqueta agotado">Agotado</span>`;
      boton = `<button class="agregar" disabled>Agotado</button>`;
    } else {
      if (p.stock <= 3) etiqueta = `<span class="etiqueta poco">Quedan ${p.stock}</span>`;
      boton = disponible(p.id) <= 0
        ? `<button class="agregar" disabled>Ya tienes todas</button>`
        : `<button class="agregar" data-add="${p.id}">${tipoDe(p) ? "Personalizar" : "Agregar"}</button>`;
    }

    const personal = tipoDe(p) ? `<span class="etiqueta personal">${tipoDe(p).etiqueta}</span>` : "";
    return `<article class="card ${p.stock <= 0 ? "sin-stock" : ""}">
      <div class="foto" data-ver="${p.id}">${htmlGaleria(p)}${etiqueta}${personal}</div>
      <div class="info">
        <span class="nombre">${esc(p.nombre)}</span>
        <span class="precio">${dineroUsd(precioUsdDe(p))}</span>
        ${boton}
      </div>
    </article>`;
  }).join("") || `<p class="vacio">No hay productos con ese nombre. Prueba con otra palabra.</p>`;
}

// Fotos del producto que se deslizan, con puntitos si hay más de una
function htmlGaleria(p) {
  const imgs = p.imagenes || [];
  if (!imgs.length) return `<span class="cat">${esc(p.categoria)}</span>`;
  return `<div class="galeria">${imgs.map((src, k) =>
      `<img src="${esc(src)}" alt="${esc(p.nombre)}${imgs.length > 1 ? `, foto ${k + 1}` : ""}" loading="lazy">`).join("")}</div>` +
    (imgs.length > 1 ? `<div class="puntos">${imgs.map((_, k) => `<span class="${k ? "" : "on"}"></span>`).join("")}</div>` : "");
}

// Marca el puntito de la foto que se está viendo
document.addEventListener("scroll", e => {
  const gal = e.target;
  if (!gal.classList?.contains("galeria")) return;
  const i = Math.round(gal.scrollLeft / gal.clientWidth);
  gal.parentElement.querySelectorAll(".puntos span").forEach((s, k) => s.classList.toggle("on", k === i));
}, true);

// Vista grande del producto
let verId = null, varianteElegida = "";
function abrirVer(id) {
  const p = prod(id);
  verId = id;
  const vars = Array.isArray(p.variantes) ? p.variantes.filter(Boolean) : [];
  varianteElegida = vars[0] || "";
  $("#verFotos").innerHTML = htmlGaleria(p) + (p.imagenes.length > 1
    ? `<button type="button" class="flecha izq" data-mover="-1" aria-label="Foto anterior">‹</button>
       <button type="button" class="flecha der" data-mover="1" aria-label="Foto siguiente">›</button>` : "");
  $("#verNombre").textContent = p.nombre;
  if ($("#verDescripcion")) {
    $("#verDescripcion").textContent = p.descripcion || "";
    $("#verDescripcion").hidden = !p.descripcion;
  }
  if ($("#verVariantesBox") && $("#verVariantes")) {
    $("#verVariantesBox").hidden = !vars.length;
    $("#verVariantes").innerHTML = vars.map((v, k) =>
      `<button type="button" class="chip ${k === 0 ? "activo" : ""}" data-var="${esc(v)}">${esc(v)}</button>`
    ).join("");
  }
  $("#verPrecio").textContent = dineroUsd(precioUsdDe(p));
  $("#verStock").textContent = p.stock <= 0 ? "Agotado"
    : p.stock <= 3 ? `Quedan ${p.stock}` : "Disponible";
  const b = $("#verAgregar"), libre = disponible(id);
  b.disabled = p.stock <= 0 || libre <= 0;
  b.textContent = p.stock <= 0 ? "Agotado" : libre <= 0 ? "Ya tienes todas" : tipoDe(p) ? "Personalizar" : "Agregar al carrito";
  $("#modalVer").hidden = false;
}

$("#verVariantes")?.addEventListener("click", e => {
  const b = e.target.closest("[data-var]");
  if (!b) return;
  varianteElegida = b.dataset.var;
  document.querySelectorAll("#verVariantes .chip").forEach(c => c.classList.toggle("activo", c === b));
});

$("#verFotos").addEventListener("click", e => {
  const b = e.target.closest("[data-mover]");
  if (!b) return;
  const gal = $("#verFotos .galeria");
  gal.scrollBy({ left: +b.dataset.mover * gal.clientWidth, behavior: "smooth" });
});
$("#cerrarVer").onclick = () => $("#modalVer").hidden = true;
$("#modalVer").addEventListener("click", e => { if (e.target.id === "modalVer") $("#modalVer").hidden = true; });
$("#verAgregar").onclick = () => {
  $("#modalVer").hidden = true;
  tipoDe(prod(verId)) ? abrirEditor(verId, varianteElegida) : agregar(verId, null, varianteElegida);
};

// ---------- Carrito ----------
function agregar(id, fotos = null, variante = "") {
  if (disponible(id) <= 0) return aviso("No quedan más unidades");
  const varLimpia = String(variante || "").trim();
  const linea = !fotos && carrito.find(l => l.id === id && !l.fotos && (l.variante || "") === varLimpia);
  if (linea) linea.cant++;
  else carrito.push({ key: siguienteKey++, id, cant: 1, fotos, ...(varLimpia ? { variante: varLimpia } : {}) });
  actualizar();
  aviso("Agregado al carrito");
}

function zonaElegida() {
  const v = $("#zona").value;
  if (v === "r") return { nombre: "Punto de encuentro", precio: 0, retiro: true };
  return datos.zonas[v];   // undefined si aún no eligió
}

function totales() {
  const subtotal = carrito.reduce((s, l) => s + prod(l.id).precio * l.cant, 0);
  const subtotalUsd = Math.round(carrito.reduce((s, l) => s + precioUsdDe(prod(l.id)) * l.cant, 0) * 100) / 100;
  const zona = zonaElegida();
  const deliveryCop = zona?.precio || 0;
  const deliveryUsd = deliveryCop > 0 && datos.tasas?.usd > 0
    ? Math.ceil((deliveryCop / datos.tasas.usd) * 100) / 100
    : 0;
  return {
    subtotal,
    subtotalUsd,
    deliveryUsd,
    zona,
    total: subtotal + deliveryCop,
    totalUsd: Math.round((subtotalUsd + deliveryUsd) * 100) / 100,
  };
}

function renderOpcionesPedido() {
  const precioZona = z => {
    if (z.precio === null) return " (a convenir)";
    if (z.precio === 0) return " (gratis)";
    if (datos.tasas?.usd > 0) {
      const zUsd = Math.ceil((z.precio / datos.tasas.usd) * 100) / 100;
      return ` (${dineroUsd(zUsd)} / ${dinero(z.precio)} COP)`;
    }
    return ` (${dinero(z.precio)} COP)`;
  };
  // Zonas en orden alfabético; las que se acuerdan por WhatsApp van al final
  const orden = datos.zonas.map((z, i) => ({ z, i }))
    .sort((a, b) => (a.z.precio === null) - (b.z.precio === null) || a.z.nombre.localeCompare(b.z.nombre, "es"));
  $("#zona").innerHTML = `<option value="" disabled selected>Elige cómo recibirlo</option>` +
    (datos.tienda.retiro ? `<option value="r">Punto de encuentro (gratis)</option>` : "") +
    `<optgroup label="Delivery a domicilio">` +
    orden.map(({ z, i }) => `<option value="${i}">${esc(z.nombre)}${precioZona(z)}</option>`).join("") +
    `</optgroup>`;
  $("#pago").innerHTML = datos.pagos.length
    ? datos.pagos.map((m, i) => `<option value="${i}">${esc(m.nombre)} (${MONEDAS[m.moneda]})</option>`).join("")
    : `<option value="">A convenir</option>`;
  const idxUsd = datos.pagos.findIndex(m => m.moneda === "USD");
  if (idxUsd >= 0) $("#pago").value = String(idxUsd);
}

function renderCarrito() {
  $("#contador").textContent = carrito.reduce((s, l) => s + l.cant, 0);
  $("#formPedido").hidden = !carrito.length;
  const pago = pagoElegido();
  let f = 0;
  $("#items").innerHTML = carrito.length ? carrito.map(l => {
    const p = prod(l.id);
    const numeros = l.fotos ? l.fotos.map(() => ++f) : [];
    const mini = l.fotos ? `<img class="mini corazon" src="${l.fotos[0]}" alt="Tu foto">`
      : p.imagenes[0] ? `<img class="mini" src="${esc(p.imagenes[0])}" alt="">` : `<div class="mini"></div>`;
    const controles = l.fotos
      ? `<button class="quitar" data-quitar="${l.key}">Quitar</button>`
      : `<div class="cant">
           <button data-menos="${l.key}" aria-label="Quitar uno">−</button>
           <span>${l.cant}</span>
           <button data-mas="${l.key}" aria-label="Agregar uno" ${disponible(p.id) <= 0 ? "disabled" : ""}>+</button>
         </div>`;
    const precioLinea = `${dineroUsd(precioUsdDe(p) * l.cant)} · ref. ${dinero(p.precio * l.cant)} COP`;
    return `<div class="item">${mini}
      <div class="item-info">
        <div class="nombre">${esc(p.nombre)}${l.variante ? ` <small>(${esc(l.variante)})</small>` : ""}</div>
        <small>${precioLinea}${numeros.length ? ` (${numeros.length > 1 ? "fotos" : "foto"} ${numeros.map(n => "#" + n).join(" y ")})` : ""}</small>
      </div>${controles}</div>`;
  }).join("") : `<p class="vacio">Tu carrito está vacío. Agrega algo del catálogo.</p>`;

  const { subtotal, subtotalUsd, deliveryUsd, zona, total, totalUsd } = totales();
  $("#campoDir").hidden = !!zona?.retiro;
  $("#infoRetiro").hidden = !zona?.retiro;
  $("#etqFecha").textContent = zona?.retiro ? "Fecha de retiro" : "Fecha del delivery";
  $("#campoHora").hidden = !!zona?.retiro;   // en el punto de encuentro la hora es fija
  $("#textoRetiro").textContent = `Retiras tu pedido en ${datos.tienda.puntoRetiro}. Horario: ${datos.tienda.horarioRetiro}`;
  const linkMapa = (datos.tienda.mapaRetiro || "").trim();
  const cajaMapa = $("#cajaMapaRetiro");
  if (cajaMapa) {
    cajaMapa.hidden = !(zona?.retiro && linkMapa);
    if (zona?.retiro && linkMapa) {
      $("#linkMapaRetiro").href = linkMapa;
      const embedUrl = urlEmbedMapa(linkMapa, datos.tienda.puntoRetiro);
      const iframe = $("#iframeMapaRetiro");
      if (iframe && iframe.dataset.src !== embedUrl) {
        iframe.dataset.src = embedUrl;
        iframe.src = embedUrl;
      }
    }
  }
  $("#subtotal").textContent = dineroUsd(subtotalUsd);
  $("#costoDelivery").textContent = !zona ? "Elige la zona"
    : zona.precio === null ? "A convenir"
    : zona.precio === 0 ? "Gratis"
    : (deliveryUsd > 0 ? dineroUsd(deliveryUsd) : `${dinero(zona.precio)} COP`);
  const masDelivery = zona && zona.precio === null ? " + delivery" : "";
  $("#total").textContent = `${dineroUsd(totalUsd)} USD${masDelivery}`;
  if ($("#montoPesosRef")) {
    $("#montoPesosRef").textContent = `${dinero(total)} COP${masDelivery}`;
  }

  if (pago.moneda === "Bs") {
    $("#filaPagar").hidden = false;
    $("#etqPagar").textContent = `A pagar en ${MONEDAS[pago.moneda]}`;
    $("#montoPagar").textContent = (convertir(total, pago.moneda) || "Tasa por confirmar") + masDelivery;
  } else {
    $("#filaPagar").hidden = true;
  }
  renderDatosPago(pago);
  const efectivo = /efectivo/i.test(pago.nombre);
  $("#campoVuelto").hidden = !efectivo;
  $("#vuelto").placeholder = pago.moneda === "USD" ? "Ej: 20" : "Ej: 100.000";
  renderVuelto();
  $("#notaDolares").hidden = !(efectivo && pago.moneda === "USD");
}

// Vuelto: la clienta dice con cuánto paga en efectivo y se calcula lo que hay que devolverle
function calcularVuelto() {
  const { total, totalUsd, subtotalUsd, zona } = totales();
  const pago = pagoElegido();
  const texto = $("#vuelto").value.trim();
  if (!texto) return { estado: "exacto" };
  const paga = pago.moneda === "USD" ? leerNumero(texto) : leerPesos(texto);
  if (!(paga > 0)) return { estado: "invalido" };
  const usd = pago.moneda === "USD";
  const fmt = n => usd ? "USD " + dosDecimales(n) : `${Math.round(n).toLocaleString("es-CO")} COP`;
  if (!zona) return { estado: "sinZona", paga: fmt(paga) };
  if (zona.precio === null) return { estado: "pendiente", paga: fmt(paga), motivo: "falta el precio del delivery" };
  if (usd && subtotalUsd <= 0 && !datos.tasas.usd) return { estado: "pendiente", paga: fmt(paga), motivo: "falta la tasa del dólar" };
  const debe = usd
    ? (subtotalUsd > 0 ? totalUsd : Math.ceil(total / datos.tasas.usd * 100) / 100)
    : total;
  const dif = Math.round((paga - debe) * 100) / 100;
  if (dif < 0) return { estado: "falta", paga: fmt(paga), falta: fmt(-dif) };
  return { estado: dif === 0 ? "exacto" : "vuelto", paga: fmt(paga), vuelto: fmt(dif) };
}

function renderVuelto() {
  const v = calcularVuelto();
  const vacio = !$("#vuelto").value.trim();
  $("#calcVuelto").classList.toggle("destacado", ["vuelto", "falta"].includes(v.estado));
  $("#calcVuelto").textContent = {
    exacto: vacio ? "Déjalo vacío si vas a pagar exacto." : "Pago exacto, no necesitas vuelto.",
    invalido: "Escribe solo el número, por ejemplo 100.000",
    sinZona: "Elige la entrega para calcular tu vuelto.",
    pendiente: `Pagas con ${v.paga}. El vuelto se confirma por WhatsApp porque ${v.motivo}.`,
    falta: `Con ${v.paga} no alcanza: faltan ${v.falta}.`,
    vuelto: `Tu vuelto: ${v.vuelto}`,
  }[v.estado];
}

// Muestra a dónde pagar según el método elegido, con botón para copiar cada dato
function renderDatosPago(pago) {
  const lineas = (pago.datos || "").split("\n").map(l => l.trim()).filter(Boolean);
  $("#datosPago").hidden = !lineas.length;
  $("#datosPago").innerHTML = `<h4>Datos para pagar por ${esc(pago.nombre)}</h4>` + lineas.map(l => {
    const [etiqueta, ...resto] = l.split(":");
    const valor = resto.length ? resto.join(":").trim() : etiqueta.trim();
    return `<div class="dato">
      <div>${resto.length ? `<small>${esc(etiqueta.trim())}</small>` : ""}${esc(valor)}</div>
      <button type="button" class="copiar" data-copiar="${esc(valor)}">Copiar</button>
    </div>`;
  }).join("") + `<p class="sub">${pago.referencia
    ? `Al pagar, escribe el ${esc(pago.referencia.toLowerCase())} aquí abajo y envía la captura por WhatsApp.`
    : "Envía el comprobante de pago por WhatsApp."}</p>`;
  $("#campoRef").hidden = !pago.referencia;
  $("#etqRef").textContent = `${pago.referencia} (opcional si aún no pagas)`;
}

async function copiar(texto) {
  // números de cuenta, cédulas y teléfonos se copian solo con dígitos
  if (/^[\d\s.\-]+$/.test(texto)) texto = texto.replace(/\D/g, "");
  try {
    await navigator.clipboard.writeText(texto);
  } catch {
    const t = document.createElement("textarea");
    t.value = texto;
    document.body.appendChild(t);
    t.select();
    const ok = document.execCommand("copy");
    t.remove();
    if (!ok) return aviso("No se pudo copiar. Mantén presionado el dato para copiarlo.");
  }
  aviso("Copiado: " + texto);
}

$("#datosPago").addEventListener("click", e => {
  const b = e.target.closest("[data-copiar]");
  if (b) copiar(b.dataset.copiar);
});

function actualizar() {
  renderCatalogo();
  renderCarrito();
  if (typeof renderRielesInicio === "function") renderRielesInicio();
}

function renderTodo() {
  const t = datos.tienda;
  $("#marca").textContent = t.nombre;
  document.title = t.nombre;
  $("#pie").textContent = `${t.nombre}, accesorios de acero inoxidable`;
  $("#redes").innerHTML = [["Instagram", t.instagram], ["TikTok", t.tiktok]]
    .filter(([, url]) => url)
    .map(([red, url]) => `<a class="red" href="${esc(url)}" target="_blank" rel="noopener">${red}</a>`).join("");
  $("#btnWsp").href = `https://wa.me/${t.whatsapp}?text=${encodeURIComponent(`¡Hola ${t.nombre}! Quiero información sobre sus accesorios.`)}`;
  renderNotaLouze();
  renderChips();
  renderOpcionesPedido();
  if (typeof renderHeroCarrusel === "function") renderHeroCarrusel();
  actualizar();
  renderCatalogos();
  renderNosotros();
}

// Página Quiénes somos, armada con el texto que la dueña edita en el panel
function renderNosotros() {
  const n = datos.nosotros;
  const parrafos = (texto, clase) => (texto || "").split("\n").map(s => s.trim()).filter(Boolean)
    .map(s => `<p${clase ? ` class="${clase}"` : ""}>${esc(s)}</p>`).join("");
  const lista = (items, clase) => items.length
    ? `<ul class="${clase}">${items.map(x => `<li><strong>${esc(x.titulo)}</strong>${esc(x.texto)}</li>`).join("")}</ul>` : "";
  $("#nosLema").textContent = n.lema;
  $("#nosLema").hidden = !n.lema;
  $("#nosContenido").innerHTML =
    parrafos(n.intro) + parrafos(n.destacada, "destacada") +
    (n.valores.length ? `<h2>${esc(n.tituloValores)}</h2>${lista(n.valores, "valores")}` : "") +
    (n.introPerfiles || n.perfiles.length ? `<h2>${esc(n.tituloPerfiles)}</h2>${parrafos(n.introPerfiles)}${lista(n.perfiles, "perfiles")}` : "") +
    parrafos(n.cierre, "cierre");
}

// ---------- Catálogos de oro y plata ----------
// Los PDF se guardan en IndexedDB (aguanta archivos grandes). Si el navegador no lo permite,
// como en una vista previa, quedan en memoria mientras la página esté abierta.
const pdfs = (() => {
  const memoria = new Map();
  const listo = new Promise(ok => {
    try {
      const r = indexedDB.open("louze-catalogos", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("pdfs");
      r.onsuccess = () => ok(r.result);
      r.onerror = () => ok(null);
    } catch { ok(null); }
  });
  async function operar(modo, accion) {
    const db = await listo;
    if (!db) throw new Error("sin IndexedDB");
    return new Promise((ok, mal) => {
      const t = db.transaction("pdfs", modo);
      const req = accion(t.objectStore("pdfs"));
      t.oncomplete = () => ok(req.result);
      t.onerror = t.onabort = () => mal(t.error);
    });
  }
  return {
    async leer(id) {
      try { const b = await operar("readonly", s => s.get(id)); if (b) return b; } catch {}
      return memoria.get(id) || null;
    },
    async guardar(id, blob) {   // devuelve true si quedó guardado de forma permanente
      memoria.set(id, blob);
      try { await operar("readwrite", s => s.put(blob, id)); return true; } catch { return false; }
    },
    async borrar(id) {
      memoria.delete(id);
      try { await operar("readwrite", s => s.delete(id)); } catch {}
    },
  };
})();

const urlsPdf = {};
async function urlCatalogo(cat) {
  if (cat.archivo) return cat.archivo;
  const blob = await pdfs.leer(cat.id);
  if (blob) {
    if (!urlsPdf[cat.id] || urlsPdf[cat.id].blob !== blob) {
      if (urlsPdf[cat.id]) URL.revokeObjectURL(urlsPdf[cat.id].url);
      urlsPdf[cat.id] = { blob, url: URL.createObjectURL(blob) };
    }
    return urlsPdf[cat.id].url;
  }
  return "";
}

const tamanoTexto = b => b >= 1048576 ? `${(b / 1048576).toLocaleString("es-VE", { maximumFractionDigits: 1 })} MB` : `${Math.max(1, Math.round(b / 1024))} KB`;
const fechaCorta = iso => new Date(iso).toLocaleDateString("es-VE", { day: "numeric", month: "long" });

async function renderCatalogos() {
  const tarjetas = await Promise.all(datos.catalogos.map(async cat => {
    const url = await urlCatalogo(cat);
    const nombreArchivo = `Catálogo ${cat.nombre} Louze${cat.temporada ? " " + cat.temporada : ""}.pdf`;
    return `<article class="cat-card">
      <div class="metal ${esc(cat.id)}">${esc(cat.nombre)}</div>
      <div class="cat-body">
        <p class="sub">${cat.temporada ? `Temporada: ${esc(cat.temporada)}` : "Catálogo de la temporada"}</p>
        ${url ? "" : `<p>El catálogo de esta temporada estará disponible pronto.</p>`}
        <div class="acciones">
          ${url
            ? `<a class="btn" href="${esc(url)}" target="_blank" rel="noopener">Ver catálogo</a>
               <a class="btn-sec" href="${esc(url)}" download="${esc(nombreArchivo)}">Descargar</a>`
            : ""}
        </div>
        <button type="button" class="btn-sec" data-pedir-cat="${esc(cat.id)}">${url ? "Pedir por WhatsApp" : "Preguntar por WhatsApp"}</button>
      </div>
    </article>`;
  }));
  $("#listaCatalogos").innerHTML = tarjetas.join("");
  $("#notaEncargo").innerHTML = `<strong>Importante:</strong> ${esc(datos.notaCatalogos || "")}`;
  $("#notaEncargo").hidden = !datos.notaCatalogos;
}

$("#listaCatalogos").addEventListener("click", e => {
  const b = e.target.closest("[data-pedir-cat]");
  if (!b) return;
  const cat = datos.catalogos.find(c => c.id === b.dataset.pedirCat);
  const nombre = `catálogo de ${cat.nombre.toLowerCase()}${cat.temporada ? ` (temporada ${cat.temporada})` : ""}`;
  const texto = [
    `¡Hola ${datos.tienda.nombre}! Quiero pedir del *${nombre}*.`,
    "",
    "*Producto (nombre o código y página):* ",
    "",
    "Ya leí las condiciones del pedido por catálogo.",
  ].join("\n");
  window.open(`https://wa.me/${datos.tienda.whatsapp}?text=${encodeURIComponent(texto)}`, "_blank");
});

function abrirCarrito(on) {
  if (on && carrito.length) nube().catch(() => {});   // adelanta la carga para que el pedido se registre rápido
  $("#carrito").classList.toggle("on", on);
  $("#capa").classList.toggle("on", on);
  document.body.style.overflow = on ? "hidden" : "";
}


// ---------- Pedido por WhatsApp ----------
// Fecha y hora en palabras: "jueves, 13 de noviembre" y "3:00 p. m."
const fechaTexto = f => new Date(f + "T12:00").toLocaleDateString("es-VE", { weekday: "long", day: "numeric", month: "long" });
function horaTexto(h) {
  const [H, M] = h.split(":").map(Number);
  return `${H % 12 || 12}:${String(M).padStart(2, "0")} ${H < 12 ? "a. m." : "p. m."}`;
}

// "jueves, 13 de noviembre a las 5:30 p. m." (retiro) o "jueves, 13 de noviembre, 3:00 p. m." (delivery)
function textoCuando(zona) {
  const fecha = fechaTexto($("#fecha").value);
  if (!zona.retiro) return `${fecha}, ${horaTexto($("#hora").value)}`;
  const hora = (datos.tienda.horarioRetiro.match(/\d{1,2}(:\d{2})?\s*[ap]\.?\s?m\.?/i) || [""])[0];
  return fecha + (hora ? ` a las ${hora}` : "");
}

// extra.numero: número del pedido registrado; extra.fotosGuardadas: las fotos ya quedaron con el pedido
function mensajePedido(extra = {}) {
  const { subtotal, subtotalUsd, zona, total, totalUsd } = totales();
  const cop = n => `${n.toLocaleString("es-CO")} COP`;   // en el mensaje, montos en pesos con "COP" para que no se confundan con dólares
  const t = texto => `*${texto}*`;                        // negrita en WhatsApp
  const pago = pagoElegido();
  let f = 0;
  const lineas = carrito.map(l => {
    const p = prod(l.id);
    let detalle = l.variante ? ` (${l.variante})` : "";
    if (l.fotos?.length === 1) detalle += ` (con foto #${++f})`;
    else if (l.fotos) detalle += ` (${l.fotos.map((_, k) => `lado ${k + 1}: foto #${++f}`).join(", ")})`;
    const pUsd = precioUsdDe(p) * l.cant;
    const montoLinea = pUsd > 0 ? `${dineroUsd(pUsd)} USD (${cop(p.precio * l.cant)})` : cop(p.precio * l.cant);
    return `• ${l.cant} x ${p.nombre}${detalle}: ${montoLinea}`;
  });

  // Monto a cancelar
  const masDelivery = zona.precio === null ? " + delivery" : "";
  const desglose = zona.retiro ? "" : ` (productos ${cop(subtotal)} + delivery ${zona.precio === null ? "a convenir" : cop(zona.precio)})`;
  const montos = [];
  if (subtotalUsd > 0) {
    montos.push(`${t("Total en dólares:")} ${t(`${dineroUsd(totalUsd)} USD` + masDelivery)}`);
  }
  montos.push(`${t("Monto en pesos (COP):")} ${t(cop(total) + masDelivery)}${desglose}`);
  if (pago.moneda === "Bs") {
    const convertido = convertir(total, pago.moneda);
    const tasa = numeroVE(datos.tasas.bs || 0);
    montos.push(`${t(`En ${MONEDAS[pago.moneda]}:`)} ${convertido ? `${t(convertido + masDelivery)} (tasa ${tasa})` : "por confirmar"}`);
  } else if (pago.moneda === "USD" && subtotalUsd <= 0) {
    const convertido = convertir(total, pago.moneda);
    const tasa = `1 dólar = ${datos.tasas.usd?.toLocaleString("es-CO")} pesos`;
    montos.push(`${t(`En ${MONEDAS[pago.moneda]}:`)} ${convertido ? `${t(convertido + masDelivery)} (tasa ${tasa})` : "por confirmar"}`);
  }
  montos.push(`${t("Forma de pago:")} ${pago.nombre} (${MONEDAS[pago.moneda]})`);
  const ref = $("#referencia").value.trim();
  if (pago.referencia) {
    montos.push(`${t("Estado del pago:")} ${ref ? `${t("Ya pagué")}, ${pago.referencia.toLowerCase()}: ${t(ref)}` : "Aún no he pagado"}`);
  }

  // Delivery o punto de encuentro, dicho directo
  const referencia = $("#direccion").value.trim();
  const entrega = zona.retiro
    ? [`${t("Punto de encuentro:")} ${datos.tienda.puntoRetiro}`]
    : [`${t("Delivery:")} ${zona.nombre}, ${zona.precio === null
          ? `${t("precio a convenir")} (se cobra en pesos colombianos)`
          : `${t(cop(zona.precio))} (tarifa fija en pesos colombianos)`}`,
       `${t("Ubicación:")} ${$("#ubicacion").value.trim()}`,
       ...(referencia ? [`${t("Referencia:")} ${referencia}`] : [])];

  // Fecha y hora
  const cuando = `${t(zona.retiro ? "Fecha y hora de retiro:" : "Fecha y hora del delivery:")} ${t(textoCuando(zona))}`;

  const efectivo = /efectivo/i.test(pago.nombre);
  const v = calcularVuelto();
  const vuelto = !efectivo ? "No aplica"
    : v.estado === "vuelto" ? `Sí. Pago con ${t(v.paga)}, mi vuelto es ${t(v.vuelto)}`
    : v.estado === "pendiente" ? `Sí. Pago con ${t(v.paga)} (vuelto por confirmar, ${v.motivo})`
    : "No, pago exacto";

  return [
    `¡Hola ${datos.tienda.nombre}! Quiero hacer este pedido:`,
    ...(extra.numero ? ["", `${t("Pedido N°:")} ${t(extra.numero)}`] : []),
    "",
    `${t("Nombre:")} ${$("#nombre").value.trim()}`,
    `${t("Número de teléfono:")} ${$("#telefono").value.trim()}`,
    "",
    t("Mi pedido es:"),
    ...lineas,
    "",
    ...montos,
    "",
    ...entrega,
    cuando,
    `${t("¿Necesitas vuelto?:")} ${vuelto}`,
    ...(efectivo && pago.moneda === "USD" ? ["", `${t("Voy a pagar en dólares:")} te envío la foto del billete para que confirmes que está en buen estado.`] : []),
    ...(f ? ["", `${t(f > 1 ? `Fotos para personalizar (${f}):` : "Foto para personalizar:")} ${extra.fotosGuardadas
      ? `${f > 1 ? "quedaron guardadas" : "quedó guardada"} con el pedido N° ${extra.numero}.`
      : `te ${f > 1 ? "las" : "la"} envío en el siguiente mensaje.`}`] : []),
  ].join("\n");
}

// Convierte una foto guardada en el carrito en un archivo, sin esperas
function archivoDesdeDataURL(dataURL, nombre) {
  const [cabecera, base64] = dataURL.split(",");
  const tipo = cabecera.match(/:(.*?);/)[1];
  const bin = atob(base64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new File([bytes], nombre, { type: tipo });
}

// Convierte un DataURL JPEG (`data:image/jpeg;base64,...`) en un archivo PDF real listo para imprimir (sin librerías externas)
function jpegDataUrlAPdfBlob(dataURL) {
  return new Promise((ok, mal) => {
    const img = new Image();
    img.onload = () => {
      try {
        const base64 = dataURL.split(",")[1];
        const bin = atob(base64);
        const jpegBytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) jpegBytes[i] = bin.charCodeAt(i);

        const imgW = img.width || 1200;
        const imgH = img.height || 1200;
        // Página PDF proporcional (ancho Carta 612 pt o cuadrado según proporción de la imagen)
        const pageW = 595;
        const pageH = Math.round((imgH / imgW) * pageW);

        const enc = s => new TextEncoder().encode(s);
        const partes = [];
        const offsets = [];
        let longitud = 0;
        const agregarBytes = b => { partes.push(b); longitud += b.byteLength; };
        const agregarTexto = s => agregarBytes(enc(s));
        const marcarObj = () => offsets.push(longitud);

        agregarTexto("%PDF-1.4\n%\xFF\xFF\xFF\xFF\n");

        // 1: Catalog
        marcarObj();
        agregarTexto("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

        // 2: Pages
        marcarObj();
        agregarTexto("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");

        // 3: Page
        marcarObj();
        agregarTexto(`3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`);

        // 4: Image XObject (DCTDecode = JPEG nativo)
        marcarObj();
        agregarTexto(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgW} /Height ${imgH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.byteLength} >>\nstream\n`);
        agregarBytes(jpegBytes);
        agregarTexto("\nendstream\nendobj\n");

        // 5: Content stream
        const streamCmd = `q\n${pageW} 0 0 ${pageH} 0 0 cm\n/Im0 Do\nQ\n`;
        const streamBytes = enc(streamCmd);
        marcarObj();
        agregarTexto(`5 0 obj\n<< /Length ${streamBytes.byteLength} >>\nstream\n`);
        agregarBytes(streamBytes);
        agregarTexto("endstream\nendobj\n");

        // Tabla xref
        const xrefPos = longitud;
        let xref = `xref\n0 ${offsets.length + 1}\n0000000000 65535 f \n`;
        for (const off of offsets) {
          xref += String(off).padStart(10, "0") + " 00000 n \n";
        }
        xref += `trailer\n<< /Size ${offsets.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;
        agregarTexto(xref);

        ok(new Blob(partes, { type: "application/pdf" }));
      } catch (e) {
        mal(e);
      }
    };
    img.onerror = mal;
    img.src = dataURL;
  });
}

async function descargarFotoComoPdf(dataURL, nombreArchivo = "pedido-foto.pdf") {
  try {
    let url = dataURL;
    // Si no está en JPEG (ej. PNG/WebP), lo pasamos a JPEG primero para incrustarlo en el PDF
    if (!dataURL.startsWith("data:image/jpeg")) {
      url = await new Promise(ok => {
        const im = new Image();
        im.onload = () => {
          const c = document.createElement("canvas");
          c.width = im.width; c.height = im.height;
          const g = c.getContext("2d");
          g.fillStyle = "#ffffff";
          g.fillRect(0, 0, c.width, c.height);
          g.drawImage(im, 0, 0);
          ok(c.toDataURL("image/jpeg", 0.92));
        };
        im.src = dataURL;
      });
    }
    const blobPdf = await jpegDataUrlAPdfBlob(url);
    const nombrePdf = nombreArchivo.replace(/\.(jpg|jpeg|png|webp)$/i, "") + ".pdf";
    const objUrl = URL.createObjectURL(blobPdf);
    const a = document.createElement("a");
    a.href = objUrl;
    a.download = nombrePdf;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(objUrl), 15000);
    aviso("PDF descargado");
  } catch (e) {
    console.error("Error al generar PDF:", e);
    aviso("No se pudo generar el PDF");
  }
}

const puedeCompartir = archivos => !!(navigator.canShare && navigator.canShare({ files: archivos }));

// Abre el menú de compartir del teléfono (para elegir WhatsApp). Tiene que llamarse justo al tocar
// el botón, sin esperas antes: el iPhone bloquea el menú si pasa algo entre el toque y la llamada.
function compartirArchivos(archivos) {
  if (puedeCompartir(archivos)) {
    navigator.share({ files: archivos }).catch(e => {
      if (e.name !== "AbortError") descargarArchivos(archivos);
    });
    return;
  }
  descargarArchivos(archivos);
}

function descargarArchivos(archivos) {
  archivos.forEach(archivo => {
    const url = URL.createObjectURL(archivo);
    const a = document.createElement("a");
    a.href = url;
    a.download = archivo.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  });
  aviso(archivos.length > 1 ? "Fotos descargadas. Adjúntalas en el chat de WhatsApp." : "Foto descargada. Adjúntala en el chat de WhatsApp.");
}

// ---------- Editor de fotos (corazón, rectángulo o 9 Polaroids del 1 al 9) ----------
const lienzo = $("#lienzo"), ctx = lienzo.getContext("2d"), S = lienzo.width;
let editor = { id: null, forma: "corazon", lados: [], actual: 0, vistaPrevia: false };
let arrastre = null;
const ladoActual = () => editor.lados[editor.actual];

// Zona de la foto dentro del lienzo:
// - RECT: el rectángulo del llavero es vertical, como una placa
// - POLAROID_MARCO: marco exterior tipo Polaroid con margen blanco inferior más amplio
// - POLAROID_FOTO: ventana cuadrada interior donde va la foto del cliente (1 al 9)
const RECT = { x: S * 0.19, y: S * 0.04, w: S * 0.62, h: S * 0.92, r: S * 0.04 };
const POLAROID_MARCO = { x: S * 0.12, y: S * 0.04, w: S * 0.76, h: S * 0.92 };
const POLAROID_FOTO  = { x: S * 0.17, y: S * 0.09, w: S * 0.66, h: S * 0.66 };

// Dimensiones efectivas de una imagen considerando su rotación (0, 90, 180, 270 grados)
function dimsRotadas(img, rot = 0) {
  const cuarto = (Math.abs(rot) / 90) % 2 === 1;
  return {
    w: cuarto ? img.height : img.width,
    h: cuarto ? img.width : img.height
  };
}

// Dibuja una imagen aplicando zoom, desplazamiento (x, y) y rotación (0, 90, 180, 270) centrada en la caja (bx, by, bw, bh)
function pintarImagenConRotacion(c, lado, bx, by, bw, bh, escalaOffset = 1) {
  const { img, zoom = 1, x = 0, y = 0, rot = 0 } = lado;
  const d = dimsRotadas(img, rot);
  const k = Math.max(bw / d.w, bh / d.h) * zoom;
  const cx = bx + bw / 2 + x * escalaOffset;
  const cy = by + bh / 2 + y * escalaOffset;
  c.save();
  c.translate(cx, cy);
  if (rot) c.rotate((rot * Math.PI) / 180);
  c.drawImage(img, (-img.width * k) / 2, (-img.height * k) / 2, img.width * k, img.height * k);
  c.restore();
}

function trazarForma(c) {
  if (editor.forma === "polaroid") {
    const { x, y, w, h } = POLAROID_FOTO;
    c.beginPath();
    c.rect(x, y, w, h);
    c.closePath();
    return;
  }
  if (editor.forma === "rect") {
    const { x, y, w, h, r } = RECT;   // rectángulo con esquinas redondeadas (sirve también en teléfonos viejos)
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
    return;
  }
  const k = S * 0.92 / 110;
  c.save();
  c.translate(S / 2, S / 2); c.scale(k, k); c.translate(-75, -72.5);
  c.beginPath();
  c.moveTo(75, 40);
  c.bezierCurveTo(75, 37, 70, 25, 50, 25);
  c.bezierCurveTo(20, 25, 20, 62.5, 20, 62.5);
  c.bezierCurveTo(20, 80, 40, 102, 75, 120);
  c.bezierCurveTo(110, 102, 130, 80, 130, 62.5);
  c.bezierCurveTo(130, 62.5, 130, 25, 100, 25);
  c.bezierCurveTo(85, 25, 75, 37, 75, 40);
  c.closePath();
  c.restore();
}

// Dibuja en el lienzo la vista previa completa de la plantilla 3x3 (las 9 Polaroids del 1 al 9 tal como se enviarán)
function dibujarVistaPreviaPolaroid9(c) {
  c.clearRect(0, 0, S, S);
  const cols = 3, filas = 3;
  const gridW = S * 0.82, gridH = S * 0.96;
  const startX = (S - gridW) / 2, startY = (S - gridH) / 2;
  const cellW = gridW / cols, cellH = gridH / filas;

  c.fillStyle = "#ffffff";
  c.fillRect(startX - 6, startY - 6, gridW + 12, gridH + 12);

  const mX = cellW * 0.08, mY = cellW * 0.08;
  const fW = cellW - mX * 2, fH = fW;

  editor.lados.forEach((lado, idx) => {
    const col = idx % cols;
    const fila = Math.floor(idx / cols);
    const cx = startX + col * cellW;
    const cy = startY + fila * cellH;
    const fx = cx + mX;
    const fy = cy + mY;

    c.fillStyle = "#ffffff";
    c.fillRect(cx, cy, cellW, cellH);

    if (lado.img) {
      c.save();
      c.beginPath();
      c.rect(fx, fy, fW, fH);
      c.clip();
      pintarImagenConRotacion(c, lado, fx, fy, fW, fH, fW / POLAROID_FOTO.w);
      c.restore();
    } else {
      c.fillStyle = "#f5f0eb";
      c.fillRect(fx, fy, fW, fH);
      c.fillStyle = "#111111";
      c.font = "700 32px Manrope, sans-serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(String(idx + 1), fx + fW / 2, fy + fH / 2);
      c.textBaseline = "alphabetic";
    }

    // Número pequeño en la parte inferior de cada Polaroid en la vista previa
    c.fillStyle = "#888888";
    c.font = "600 12px Manrope, sans-serif";
    c.textAlign = "center";
    c.fillText(`#${idx + 1}`, cx + cellW / 2, cy + cellH - 10);

    // Línea punteada exterior de corte (gris clarito, sin borde interno)
    c.save();
    c.setLineDash([5, 4]);
    c.lineWidth = 1.4;
    c.strokeStyle = "#cccccc";
    c.strokeRect(cx, cy, cellW, cellH);
    c.restore();
  });
}

function dibujar(c, guia, lado = ladoActual()) {
  if (editor.forma === "polaroid" && editor.vistaPrevia && guia) {
    dibujarVistaPreviaPolaroid9(c);
    return;
  }
  const { img } = lado;
  c.clearRect(0, 0, S, S);

  if (editor.forma === "polaroid") {
    const m = POLAROID_MARCO, f = POLAROID_FOTO;
    // Papel blanco del Polaroid
    c.fillStyle = "#ffffff";
    c.fillRect(m.x, m.y, m.w, m.h);
    if (guia) {
      c.save();
      c.setLineDash([8, 6]);
      c.lineWidth = 2;
      c.strokeStyle = "#cccccc";
      c.strokeRect(m.x, m.y, m.w, m.h);
      c.restore();
    }
    if (!img) {
      c.fillStyle = "#f5f0eb";
      c.fillRect(f.x, f.y, f.w, f.h);
      c.fillStyle = "#444444";
      c.font = "700 84px Manrope, sans-serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(String(editor.actual + 1), f.x + f.w / 2, f.y + f.h / 2);
      c.textBaseline = "alphabetic";
      c.fillStyle = "#560c18";
      c.font = "600 22px Manrope, sans-serif";
      c.fillText(`Sube la foto #${editor.actual + 1}`, m.x + m.w / 2, m.y + m.h - 40);
      return;
    }
    c.save();
    trazarForma(c);
    c.clip();
    pintarImagenConRotacion(c, lado, f.x, f.y, f.w, f.h, 1);
    c.restore();
    if (guia) {
      c.fillStyle = "#560c18";
      c.font = "700 22px Manrope, sans-serif";
      c.textAlign = "center";
      c.fillText(`Foto #${editor.actual + 1} de 9`, m.x + m.w / 2, m.y + m.h - 40);
    }
    return;
  }

  if (!img) {
    trazarForma(c); c.fillStyle = "#560c18"; c.fill();
    c.fillStyle = "#e3c996"; c.font = "600 28px Manrope, sans-serif"; c.textAlign = "center";
    c.fillText(editor.lados.length > 1 ? `Foto del lado ${editor.actual + 1}` : "Tu foto aquí", S / 2, S / 2);
    return;
  }
  if (guia) {
    c.globalAlpha = 0.2;
    pintarImagenConRotacion(c, lado, 0, 0, S, S, 1);
    c.globalAlpha = 1;
  }
  c.save();
  trazarForma(c);
  c.clip();
  pintarImagenConRotacion(c, lado, 0, 0, S, S, 1);
  c.restore();
  if (guia) { trazarForma(c); c.lineWidth = 3; c.strokeStyle = "rgba(227,201,150,.85)"; c.stroke(); }
}

function limitar() {
  const l = ladoActual();
  if (!l.img) return;
  const baseW = editor.forma === "polaroid" ? POLAROID_FOTO.w : S;
  const baseH = editor.forma === "polaroid" ? POLAROID_FOTO.h : S;
  const d = dimsRotadas(l.img, l.rot || 0);
  const k = Math.max(baseW / d.w, baseH / d.h) * l.zoom;
  const mx = (d.w * k - baseW) / 2, my = (d.h * k - baseH) / 2;
  l.x = Math.max(-mx, Math.min(mx, l.x));
  l.y = Math.max(-my, Math.min(my, l.y));
}

// Botones de lado / número de foto (1..9), rotación, vista previa 3x3, zoom y botón principal según lo que falta
function refrescarEditor() {
  const l = ladoActual();
  const esPol = editor.forma === "polaroid";
  const enPrevia = esPol && editor.vistaPrevia;
  const etq = n => esPol ? `Foto ${n}` : `Lado ${n}`;
  const faltan = editor.lados.map((x, k) => x.img ? null : k).filter(k => k !== null);

  $("#lados").hidden = editor.lados.length < 2;
  $("#lados").innerHTML = editor.lados.map((x, k) =>
    `<button type="button" class="chip ${!enPrevia && k === editor.actual ? "activo" : ""}" data-lado="${k}">${esPol ? `#${k + 1}` : `Lado ${k + 1}`}${x.img ? " ✓" : ""}</button>`).join("") +
    (esPol ? `<button type="button" class="chip ${enPrevia ? "activo" : ""}" data-previa="1">👁️ Plantilla 1-9</button>` : "");

  $("#zoom").value = l.zoom;
  $("#zoom").disabled = !l.img || enPrevia;
  $("#inputFoto").value = "";
  $("#inputFoto").multiple = esPol;

  const btnRotar = $("#rotarFoto");
  const btnPrevia = $("#btnVistaPrevia9");
  const btnElegir = $("#elegirFoto");

  if (btnRotar) {
    btnRotar.disabled = !l.img || enPrevia;
    btnRotar.style.gridColumn = esPol ? "auto" : "1 / -1";
  }
  if (btnPrevia) {
    btnPrevia.hidden = !esPol;
    btnPrevia.textContent = enPrevia ? `✏️ Editar foto #${editor.actual + 1}` : "👁️ Vista previa (1-9)";
  }
  if (btnElegir) {
    btnElegir.hidden = enPrevia;
    btnElegir.textContent = l.img
      ? `Cambiar ${etq(editor.actual + 1).toLowerCase()}`
      : esPol
        ? (faltan.length > 1 ? `Elegir foto #${editor.actual + 1} (o selecciona las ${faltan.length} juntas)` : `Elegir foto #${editor.actual + 1}`)
        : editor.lados.length > 1 ? `Elegir foto del lado ${editor.actual + 1}` : "Elegir foto";
  }
  if ($("#notaArrastreEditor")) {
    $("#notaArrastreEditor").textContent = enPrevia
      ? "Vista previa de tus 9 Polaroids. Toca cualquier foto de la cuadrícula o su número arriba para ajustarla."
      : "Arrastra la foto para moverla o toca 'Rotar 90°' para girarla.";
  }

  const b = $("#confirmarFoto");
  if (!faltan.length) {
    b.disabled = false;
    b.textContent = esPol && !enPrevia ? "Ver vista previa (1-9)" : "Agregar al carrito";
    delete b.dataset.ir;
    b.dataset.irPrevia = esPol && !enPrevia ? "1" : "";
  } else if (l.img) {
    b.disabled = false;
    b.textContent = `Seguir con ${etq(faltan[0] + 1).toLowerCase()}`;
    b.dataset.ir = faltan[0];
    b.dataset.irPrevia = "";
  } else {
    b.disabled = true;
    b.textContent = "Agregar al carrito";
    b.dataset.irPrevia = "";
  }
  dibujar(ctx, true);
}

function abrirEditor(id, variante = "") {
  const p = prod(id), tipo = tipoDe(p);
  const vars = Array.isArray(p.variantes) ? p.variantes.filter(Boolean) : [];
  editor = { id, forma: tipo.forma, actual: 0, vistaPrevia: false,
             variante: String(variante || vars[0] || "").trim(),
             lados: Array.from({ length: tipo.lados }, () => ({ img: null, zoom: 1, x: 0, y: 0, rot: 0 })) };
  $("#tituloEditor").textContent = p.nombre;
  $("#ayudaEditor").textContent = tipo.ayuda;
  refrescarEditor();
  $("#modalFoto").hidden = false;
}

$("#lados").addEventListener("click", e => {
  const bp = e.target.closest("[data-previa]");
  if (bp) {
    editor.vistaPrevia = !editor.vistaPrevia;
    refrescarEditor();
    return;
  }
  const b = e.target.closest("[data-lado]");
  if (!b) return;
  const idx = +b.dataset.lado;
  const yaEstaba = !editor.vistaPrevia && editor.actual === idx;
  editor.vistaPrevia = false;
  editor.actual = idx;
  refrescarEditor();
  // Si la casilla aún no tiene foto (o si vuelve a tocar el mismo número), abre directo el selector de imágenes
  if (!editor.lados[idx].img || yaEstaba) {
    $("#inputFoto").click();
  }
});

$("#rotarFoto")?.addEventListener("click", () => {
  const l = ladoActual();
  if (!l?.img) return;
  l.rot = ((l.rot || 0) + 90) % 360;
  l.x = 0;
  l.y = 0;
  limitar();
  dibujar(ctx, true);
});

$("#btnVistaPrevia9")?.addEventListener("click", () => {
  editor.vistaPrevia = !editor.vistaPrevia;
  refrescarEditor();
});

function cargarImagenArchivo(archivo) {
  return new Promise((ok, mal) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = mal;
    img.src = URL.createObjectURL(archivo);
  });
}

$("#inputFoto").addEventListener("change", async e => {
  const archivos = [...e.target.files];
  if (!archivos.length) return;
  editor.vistaPrevia = false;

  // Si es Polaroids (9 fotos) y la clienta seleccionó varias fotos a la vez, las llena en orden del 1 al 9
  if (editor.forma === "polaroid" && archivos.length > 1) {
    const indicesDestino = [
      editor.actual,
      ...editor.lados.map((x, k) => k !== editor.actual && !x.img ? k : null).filter(k => k !== null),
      ...editor.lados.map((x, k) => k !== editor.actual && x.img ? k : null).filter(k => k !== null),
    ].slice(0, archivos.length);

    let cargadas = 0;
    for (let i = 0; i < indicesDestino.length; i++) {
      try {
        const img = await cargarImagenArchivo(archivos[i]);
        Object.assign(editor.lados[indicesDestino[i]], { img, zoom: 1, x: 0, y: 0, rot: 0 });
        cargadas++;
      } catch {}
    }
    if (cargadas) {
      aviso(`${cargadas} ${cargadas === 1 ? "foto cargada" : "fotos cargadas en orden"}`);
      refrescarEditor();
    } else {
      aviso("No se pudieron abrir esas imágenes.");
    }
    return;
  }

  try {
    const img = await cargarImagenArchivo(archivos[0]);
    Object.assign(ladoActual(), { img, zoom: 1, x: 0, y: 0, rot: 0 });
    refrescarEditor();
  } catch {
    aviso("No se pudo abrir esa imagen. Prueba con otra foto.");
  }
});

$("#zoom").addEventListener("input", e => { ladoActual().zoom = +e.target.value; limitar(); dibujar(ctx, true); });

lienzo.addEventListener("pointerdown", e => {
  // Si está en la vista previa 3x3 y toca una de las 9 casillas, abre esa casilla (y si está vacía abre para subir foto)
  if (editor.forma === "polaroid" && editor.vistaPrevia) {
    const rect = lienzo.getBoundingClientRect();
    const px = (e.clientX - rect.left) * (S / rect.width);
    const py = (e.clientY - rect.top) * (S / rect.height);
    const gridW = S * 0.82, gridH = S * 0.96;
    const startX = (S - gridW) / 2, startY = (S - gridH) / 2;
    if (px >= startX && px <= startX + gridW && py >= startY && py <= startY + gridH) {
      const col = Math.min(2, Math.floor(((px - startX) / gridW) * 3));
      const fila = Math.min(2, Math.floor(((py - startY) / gridH) * 3));
      const idx = fila * 3 + col;
      editor.actual = idx;
      editor.vistaPrevia = false;
      refrescarEditor();
      if (!editor.lados[idx].img) $("#inputFoto").click();
    }
    return;
  }
  // Si toca el cuadro del lienzo (donde está el número grande 1..9) y aún no hay foto cargada, abre directo para subir las imágenes
  if (!ladoActual().img) {
    $("#inputFoto").click();
    return;
  }
  arrastre = { x: e.clientX, y: e.clientY };
  lienzo.setPointerCapture(e.pointerId);
});
lienzo.addEventListener("pointermove", e => {
  if (!arrastre) return;
  const f = S / lienzo.getBoundingClientRect().width;
  ladoActual().x += (e.clientX - arrastre.x) * f;
  ladoActual().y += (e.clientY - arrastre.y) * f;
  arrastre = { x: e.clientX, y: e.clientY };
  limitar(); dibujar(ctx, true);
});
lienzo.addEventListener("pointerup", () => arrastre = null);
lienzo.addEventListener("pointercancel", () => arrastre = null);

// Genera 1 sola lámina 3x3 con las 9 fotos en orden del 1 al 9 con el formato Polaroid y líneas punteadas de corte
function exportarPlantillaPolaroid9(lados) {
  const cols = 3, filas = 3;
  const cellW = 420, cellH = 510;   // proporción Polaroid exacta de la plantilla
  const padOut = 24;
  const hoja = document.createElement("canvas");
  hoja.width = cols * cellW + padOut * 2;
  hoja.height = filas * cellH + padOut * 2;
  const c = hoja.getContext("2d");

  c.fillStyle = "#ffffff";
  c.fillRect(0, 0, hoja.width, hoja.height);

  // Proporción de la ventana cuadrada interior respecto al marco Polaroid
  const mX = 34, mY = 34, fW = cellW - mX * 2, fH = fW;

  lados.forEach((lado, idx) => {
    const col = idx % cols;
    const fila = Math.floor(idx / cols);
    const cx = padOut + col * cellW;
    const cy = padOut + fila * cellH;
    const fx = cx + mX;
    const fy = cy + mY;

    // Fondo blanco de la celda Polaroid
    c.fillStyle = "#ffffff";
    c.fillRect(cx, cy, cellW, cellH);

    // Dibujar la foto encuadrada con el zoom, desplazamiento y rotación que eligió el cliente en el editor (sin borde interno)
    if (lado.img) {
      c.save();
      c.beginPath();
      c.rect(fx, fy, fW, fH);
      c.clip();
      pintarImagenConRotacion(c, lado, fx, fy, fW, fH, fW / POLAROID_FOTO.w);
      c.restore();
    }

    // Marco exterior punteado de corte de cada Polaroid (1..9) en gris clarito
    c.save();
    c.setLineDash([8, 6]);
    c.lineWidth = 2;
    c.strokeStyle = "#cccccc";
    c.strokeRect(cx, cy, cellW, cellH);
    c.restore();
  });

  return hoja.toDataURL("image/jpeg", 0.88);
}

// Recorta cada lado: el corazón sale cuadrado con fondo transparente, el rectángulo sale con su tamaño exacto
function exportarLado(lado) {
  const completo = document.createElement("canvas");
  completo.width = completo.height = S;
  const c = completo.getContext("2d");
  dibujar(c, false, lado);
  c.globalCompositeOperation = "destination-over";   // fondo blanco: WhatsApp pone negro lo transparente
  c.fillStyle = "#ffffff";
  c.fillRect(0, 0, S, S);
  if (editor.forma !== "rect") return completo.toDataURL("image/jpeg", 0.92);
  const recorte = document.createElement("canvas");
  recorte.width = RECT.w; recorte.height = RECT.h;
  recorte.getContext("2d").drawImage(completo, -RECT.x, -RECT.y);
  return recorte.toDataURL("image/jpeg", 0.92);
}

$("#cancelarFoto").onclick = () => $("#modalFoto").hidden = true;
$("#confirmarFoto").onclick = () => {
  const faltan = editor.lados.some(l => !l.img);
  if (faltan) {
    editor.vistaPrevia = false;
    editor.actual = +$("#confirmarFoto").dataset.ir;
    return refrescarEditor();
  }
  if ($("#confirmarFoto").dataset.irPrevia === "1") {
    editor.vistaPrevia = true;
    return refrescarEditor();
  }
  const fotosExportadas = editor.forma === "polaroid"
    ? [exportarPlantillaPolaroid9(editor.lados)]
    : editor.lados.map(exportarLado);
  agregar(editor.id, fotosExportadas, editor.variante || "");
  $("#modalFoto").hidden = true;
};

// ---------- Eventos de la tienda ----------
$("#catalogo").addEventListener("click", e => {
  const ver = e.target.closest("[data-ver]");
  if (ver) return abrirVer(+ver.dataset.ver);
  const b = e.target.closest("[data-add]");
  if (!b) return;
  const p = prod(+b.dataset.add);
  if (Array.isArray(p.variantes) && p.variantes.length) return abrirVer(p.id);
  if (tipoDe(p)) return abrirEditor(p.id);
  agregar(p.id);
});

$("#chips").addEventListener("click", e => {
  const b = e.target.closest("[data-cat]");
  if (!b) return;
  categoria = b.dataset.cat;
  renderChips();
  renderCatalogo();
  if (typeof renderRielesInicio === "function") renderRielesInicio();
});

$("#buscar").addEventListener("input", () => {
  renderCatalogo();
  if (typeof renderRielesInicio === "function") renderRielesInicio();
});

$("#items").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  const l = carrito.find(x => x.key === +(b.dataset.mas || b.dataset.menos || b.dataset.quitar));
  if (!l) return;
  if (b.dataset.mas && disponible(l.id) > 0) l.cant++;
  if (b.dataset.menos) l.cant--;
  if (b.dataset.quitar) l.cant = 0;
  carrito = carrito.filter(x => x.cant > 0);
  actualizar();
});

$("#abrirCarrito").onclick = () => abrirCarrito(true);
$("#cerrarCarrito").onclick = () => abrirCarrito(false);
$("#capa").onclick = () => abrirCarrito(false);
$("#zona").addEventListener("change", renderCarrito);
$("#vuelto").addEventListener("input", renderVuelto);
$("#pago").addEventListener("change", () => {
  $("#referencia").value = "";   // cada método tiene su propio comprobante
  $("#vuelto").value = "";
  renderCarrito();
});

// Ubicación de entrega
function mostrarMapa() {
  const enlace = $("#ubicacion").value.trim();
  $("#verMapa").hidden = !enlace;
  $("#verMapa").href = enlace || "#";
}

$("#ubicacion").addEventListener("change", e => {
  const texto = e.target.value.trim();
  const enlace = extraerEnlace(texto);
  if (texto && !enlace) aviso("Eso no parece un enlace. Cópialo desde Google Maps.");
  e.target.value = enlace;
  mostrarMapa();
});

$("#miUbicacion").onclick = () => {
  const boton = $("#miUbicacion");
  if (!navigator.geolocation) return aviso("Tu navegador no permite compartir ubicación. Pega el enlace de Google Maps.");
  boton.textContent = "Buscando tu ubicación…";
  navigator.geolocation.getCurrentPosition(pos => {
    const { latitude, longitude } = pos.coords;
    $("#ubicacion").value = `https://www.google.com/maps?q=${latitude.toFixed(6)},${longitude.toFixed(6)}`;
    boton.textContent = "Usar mi ubicación actual";
    mostrarMapa();
    aviso("Ubicación agregada");
  }, () => {
    boton.textContent = "Usar mi ubicación actual";
    aviso("No se pudo obtener tu ubicación. Pega el enlace de Google Maps.");
  }, { enableHighAccuracy: true, timeout: 15000 });
};
$("#vaciar").onclick = () => { carrito = []; actualizar(); };

let enviandoPedido = false;
alEnviar($("#formPedido"), async () => {
  const { zona } = totales();
  if (/efectivo/i.test(pagoElegido().nombre) && ["falta", "invalido"].includes(calcularVuelto().estado)) {
    $("#vuelto").focus();
    return aviso(calcularVuelto().estado === "falta" ? "Con ese monto no alcanza para el total" : "Escribe solo el número con el que vas a pagar");
  }
  if (!zona.retiro && !$("#hora").value) {
    $("#hora").focus();
    return aviso("Elige la hora del delivery");
  }
  const dia = new Date($("#fecha").value + "T12:00").getDay();
  if (zona.retiro && /lunes a viernes/i.test(datos.tienda.horarioRetiro) && (dia === 0 || dia === 6)) {
    $("#fecha").focus();
    return aviso("El punto de encuentro es de lunes a viernes. Elige otro día.");
  }
  if (!zona.retiro && !$("#ubicacion").value.trim()) {
    $("#ubicacion").focus();
    return aviso("Comparte tu ubicación o pega el enlace de Google Maps");
  }
  if (enviandoPedido) return;
  enviandoPedido = true;
  const boton = $("#formPedido [type=submit]");
  boton.disabled = true;
  boton.textContent = "Registrando tu pedido…";
  // Todas las fotos de la clienta, numeradas igual que en el mensaje
  const fotos = carrito.filter(l => l.fotos).flatMap(l =>
    l.fotos.map((src, k) => ({ src, texto: prod(l.id).nombre + (l.fotos.length > 1 ? `, lado ${k + 1}` : "") })));
  let registro = null;
  try {
    registro = await registrarPedido();
  } catch (e) {
    console.warn("No se pudo registrar el pedido:", e);   // igual se puede enviar por WhatsApp
  }
  const mensaje = registro ? registro.mensaje : mensajePedido();
  boton.disabled = false;
  boton.textContent = "Enviar pedido por WhatsApp";
  enviandoPedido = false;
  if (registro) {   // ya quedó guardado: se vacía el carrito
    carrito = [];
    actualizar();
    abrirCarrito(false);
  }
  mostrarEnvio(`https://wa.me/${datos.tienda.whatsapp}?text=${encodeURIComponent(mensaje)}`, fotos, registro);
});

// Después de tocar "Enviar": número del pedido, botón de WhatsApp y, si hace falta, las fotos.
// WhatsApp se abre con un toque nuevo porque el teléfono bloquea abrirlo después de esperar.
function mostrarEnvio(url, fotos, registro) {
  const varias = fotos.length > 1;
  const pasos = fotos.length > 0 && !registro?.fotosGuardadas;   // las fotos tienen que ir por WhatsApp
  $("#tituloEnvio").textContent = registro ? "¡Pedido registrado!" : "Envía tu pedido por WhatsApp";
  $("#numeroEnvio").hidden = !registro;
  $("#numeroEnvio").textContent = registro ? `N° ${registro.numero}` : "";
  $("#textoEnvio").textContent = (registro
    ? `Ahora envíalo por WhatsApp para que ${datos.tienda.nombre} lo confirme.` +
      (registro.fotosGuardadas ? (varias ? " Tus fotos ya quedaron guardadas con el pedido." : " Tu foto ya quedó guardada con el pedido.") : "") +
      " Puedes ver cómo va en Mis pedidos."
    : "No pudimos guardarlo en Mis pedidos (revisa tu conexión), pero puedes enviarlo por WhatsApp igual.") +
    (pasos ? " WhatsApp no deja adjuntar fotos desde un enlace, por eso son dos pasos." : "");
  $("#irWhatsapp").textContent = pasos ? "1. Enviar pedido por WhatsApp" : "Enviar pedido por WhatsApp";
  $("#irWhatsapp").onclick = () => window.open(url, "_blank");
  if ($("#verFacturaEnvio")) {
    $("#verFacturaEnvio").hidden = !registro?.pedido;
    $("#verFacturaEnvio").onclick = () => {
      if (registro?.pedido && typeof abrirModalFactura === "function") abrirModalFactura(registro.pedido);
    };
  }
  $("#verMisPedidos").hidden = !registro;
  $("#pasoFotos").hidden = !fotos.length;
  if (fotos.length) {
    // Los archivos se preparan desde ya para que al tocar el botón se abra el menú de compartir al instante
    const archivos = fotos.map((ft, i) => archivoDesdeDataURL(ft.src, `foto-${i + 1}.jpg`));
    const compartir = puedeCompartir(archivos);
    const cuales = varias ? `las ${archivos.length} fotos` : "la foto";
    $("#enviarFotos").className = pasos ? "btn" : "btn-sec";
    $("#enviarFotos").textContent = pasos
      ? (compartir ? `2. Enviar ${cuales}` : `2. Descargar ${varias ? "las fotos" : "la foto"}`)
      : `También enviar ${cuales} por WhatsApp (opcional)`;
    $("#ayudaFotos").hidden = !pasos;
    $("#ayudaFotos").textContent = compartir
      ? `Después de enviar el pedido, vuelve aquí y toca el paso 2. Elige WhatsApp y luego el chat de ${datos.tienda.nombre}.`
      : `Después de enviar el pedido, descarga ${varias ? "las fotos y adjúntalas" : "la foto y adjúntala"} en el chat de ${datos.tienda.nombre}.`;
    $("#enviarFotos").onclick = () => compartirArchivos(archivos);
    $("#listaFotos").hidden = !pasos;
    $("#listaFotos").innerHTML = fotos.map((ft, i) => `
      <div class="paso">
        <img src="${ft.src}" alt="">
        <div class="item-info"><small class="sub" style="display:block">Foto #${i + 1}: ${esc(ft.texto)}</small>
          ${varias ? `<button class="quitar" data-foto="${i}">Enviar solo esta</button>` : ""}
        </div>
      </div>`).join("");
    $("#listaFotos").onclick = ev => {
      const b = ev.target.closest("[data-foto]");
      if (b) compartirArchivos([archivos[+b.dataset.foto]]);
    };
  }
  $("#modalEnvio").hidden = false;
}
$("#cerrarEnvio").onclick = () => $("#modalEnvio").hidden = true;
$("#verMisPedidos").onclick = () => $("#modalEnvio").hidden = true;



// Productos e inventario
function renderAdminProductos() {
  const q = ($("#buscarAdminProd")?.value || "").trim().toLowerCase();
  const filtrados = datos.productos.filter(p =>
    !q || (p.nombre || "").toLowerCase().includes(q) || (p.categoria || "").toLowerCase().includes(q));
  $("#listaAdmin").innerHTML = filtrados.map(p => `
    <div class="fila-admin">
      ${p.imagenes[0] ? `<img class="mini" src="${esc(p.imagenes[0])}" alt="">` : `<div class="mini"></div>`}
      <div class="item-info">
        <div class="nombre">${esc(p.nombre)}</div>
        <small><strong>${dineroUsd(precioUsdDe(p))} USD</strong> · ${dinero(p.precio)} COP · ${esc(p.categoria)} · ${p.imagenes.length} ${p.imagenes.length === 1 ? "foto" : "fotos"}</small>
      </div>
      <div class="cant">
        <button data-stock="-1" data-id="${p.id}" aria-label="Restar stock">−</button>
        <span>${p.stock}</span>
        <button data-stock="1" data-id="${p.id}" aria-label="Sumar stock">+</button>
      </div>
      <button class="quitar" data-editar="${p.id}">Editar</button>
    </div>`).join("") || `<p class="vacio">${q ? "No hay productos que coincidan con tu búsqueda." : "Aún no hay productos. Crea el primero."}</p>`;
}

$("#buscarAdminProd")?.addEventListener("input", renderAdminProductos);

$("#listaAdmin").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.editar) return editarProducto(+b.dataset.editar);
  const p = prod(+b.dataset.id);
  p.stock = Math.max(0, p.stock + +b.dataset.stock);
  guardarDatos();
  renderAdminProductos();
  guardarProductosNube(datos.productos).catch(() => {});
});

const MAX_FOTOS = 6;
let editando = null, imgsEdit = [];

function renderMiniaturas() {
  $("#pFotos").innerHTML = imgsEdit.map((src, k) => `
    <div class="mini-foto">
      <img src="${esc(src)}" alt="Foto ${k + 1}">
      ${k === 0 ? `<span class="portada">Portada</span>`
        : `<button type="button" data-portada="${k}" aria-label="Usar de portada">★</button>`}
      <button type="button" class="quitar-foto" data-quitar-foto="${k}" aria-label="Quitar foto">×</button>
    </div>`).join("");
  $("#pFotosAyuda").hidden = imgsEdit.length < 2;
}

function editarProducto(id) {
  const p = id ? prod(id) : null;
  editando = id;
  imgsEdit = [...(p?.imagenes || [])];
  renderMiniaturas();
  $("#tituloProducto").textContent = p ? "Editar producto" : "Nuevo producto";
  $("#pNombre").value = p?.nombre || "";
  $("#pCategoria").value = p?.categoria || "";
  if ($("#pPrecioUsd")) $("#pPrecioUsd").value = usdCampo(precioUsdDe(p));
  $("#pPrecio").value = pesosCampo(p?.precio);
  $("#pStock").value = p?.stock ?? "";
  if ($("#pCosto")) $("#pCosto").value = p?.costo ? pesosCampo(p.costo) : "";
  if ($("#pDescripcion")) $("#pDescripcion").value = p?.descripcion || "";
  if ($("#pVariantes")) $("#pVariantes").value = Array.isArray(p?.variantes) ? p.variantes.join(", ") : "";
  $("#pPersonaliza").value = p?.personaliza || "";
  $("#pImg").value = "";
  $("#eliminarProducto").hidden = !p;
  $("#listaCategorias").innerHTML = [...new Set(datos.productos.map(x => x.categoria))]
    .map(c => `<option value="${esc(c)}">`).join("");
  $("#modalProducto").hidden = false;
}

$("#nuevoProducto").onclick = () => editarProducto(null);
$("#cancelarProducto").onclick = () => $("#modalProducto").hidden = true;

$("#pImg").addEventListener("change", async e => {
  const elegidas = [...e.target.files];
  const caben = elegidas.slice(0, MAX_FOTOS - imgsEdit.length);
  if (elegidas.length > caben.length) aviso(`Máximo ${MAX_FOTOS} fotos por producto`);
  for (const archivo of caben) {
    try { imgsEdit.push(await reducirImagen(archivo)); }
    catch { aviso("No se pudo abrir una de las fotos. Prueba con otra."); }
  }
  e.target.value = "";
  renderMiniaturas();
});

$("#pFotos").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.portada) imgsEdit.unshift(...imgsEdit.splice(+b.dataset.portada, 1));
  if (b.dataset.quitarFoto) imgsEdit.splice(+b.dataset.quitarFoto, 1);
  renderMiniaturas();
});

function limpiarInputUsd(el) {
  let v = el.value.replace(/[^0-9.,]/g, "");
  const sep = v.search(/[.,]/);
  if (sep !== -1) {
    const entero = v.slice(0, sep);
    const dec = v.slice(sep + 1).replace(/[.,]/g, "").slice(0, 2);
    v = `${entero}${v[sep]}${dec}`;
  }
  if (el.value !== v) el.value = v;
}
$("#pPrecioUsd")?.addEventListener("input", e => limpiarInputUsd(e.target));
$("#pPrecioUsd")?.addEventListener("focus", e => {
  if (e.target.value.trim() === "0") e.target.select();
});
["#pPrecio", "#pCosto"].forEach(sel => {
  $(sel)?.addEventListener("input", e => {
    const limpio = e.target.value.replace(/[^0-9.]/g, "");
    if (e.target.value !== limpio) e.target.value = limpio;
  });
});

alEnviar($("#formProducto"), async () => {
  const rawCop = ($("#pPrecio").value || "").trim();
  if (!/^\d+(\.\d+)*$/.test(rawCop) || isNaN(leerPesos(rawCop))) {
    $("#pPrecio").focus();
    return aviso("Escribe solo números en el precio en pesos (COP), por ejemplo 35.000");
  }
  const rawUsd = ($("#pPrecioUsd")?.value || "").trim();
  if (rawUsd !== "" && !/^\d+([.,]\d{1,2})?$/.test(rawUsd)) {
    $("#pPrecioUsd")?.focus();
    return aviso("Escribe solo números en el precio en dólares, por ejemplo 0, 12 o 12.50");
  }
  const precioUsdVal = rawUsd === "" ? 0 : leerNumero(rawUsd);
  if (!Number.isFinite(precioUsdVal) || precioUsdVal < 0) {
    $("#pPrecioUsd")?.focus();
    return aviso("Escribe un precio en dólares válido, por ejemplo 0, 12 o 12.50");
  }

  const botonGuardar = $("#formProducto [type=submit]");
  const textoOriginal = botonGuardar.textContent;
  botonGuardar.disabled = true;
  botonGuardar.textContent = "Guardando en la nube…";

  try {
    const idProd = editando || Math.max(Date.now(), ...datos.productos.map(p => (Number(p.id) || 0) + 1));
    const fotosFinales = [];

    // Subir a Firebase Storage cualquier foto nueva (que esté en Base64)
    const hayNuevas = imgsEdit.some(src => src.startsWith("data:"));
    if (hayNuevas) aviso("Subiendo fotos a Firebase Storage…");

    for (let k = 0; k < imgsEdit.length; k++) {
      const src = imgsEdit[k];
      if (src.startsWith("data:")) {
        const nombreArchivo = `prod_${idProd}_${Date.now()}_${k + 1}.jpg`;
        try {
          const urlNube = await subirFotoProductoStorage(src, nombreArchivo);
          fotosFinales.push(urlNube);
        } catch (errFoto) {
          console.warn("Fallo al subir a Storage, guardando copia comprimida:", errFoto);
          fotosFinales.push(src);
        }
      } else {
        fotosFinales.push(src);
      }
    }

    const costoVal = $("#pCosto")?.value.trim() ? leerPesos($("#pCosto").value) : 0;
    const variantesArr = ($("#pVariantes")?.value || "")
      .split(",")
      .map(s => s.trim())
      .filter(Boolean);
    const valores = {
      nombre: $("#pNombre").value.trim(),
      categoria: $("#pCategoria").value.trim(),
      precio: leerPesos($("#pPrecio").value),
      precioUsd: Math.round(precioUsdVal * 100) / 100,
      stock: Math.max(0, Math.floor(+$("#pStock").value)),
      costo: Number.isFinite(costoVal) && costoVal > 0 ? costoVal : 0,
      descripcion: ($("#pDescripcion")?.value || "").trim(),
      variantes: variantesArr,
      personaliza: $("#pPersonaliza").value,
      imagenes: fotosFinales,
    };

    if (editando) Object.assign(prod(editando), valores);
    else datos.productos.push({ id: idProd, ...valores });

    // Guardar en respaldo local
    guardarDatos();

    // Guardar en Firestore (1 solo documento para todo el catálogo!)
    aviso("Guardando catálogo en Firebase…");
    try {
      await guardarProductosNube(datos.productos);
      aviso("Producto guardado y sincronizado en la nube");
    } catch (errCloud) {
      console.warn("Error al guardar en Firestore:", errCloud);
      aviso("Guardado localmente. Revisa la conexión con Firebase.");
    }

    $("#modalProducto").hidden = true;
    renderAdminProductos();
    renderCatalogo();
    renderChips();
  } catch (err) {
    console.error("Error al procesar producto:", err);
    aviso("Error al guardar: " + (err.message || "inténtalo de nuevo"));
  } finally {
    botonGuardar.disabled = false;
    botonGuardar.textContent = textoOriginal;
  }
});

$("#eliminarProducto").onclick = async () => {
  if (!confirm("¿Eliminar este producto de la tienda?")) return;
  datos.productos = datos.productos.filter(p => p.id !== editando);
  guardarDatos();
  $("#modalProducto").hidden = true;
  renderAdminProductos();
  renderCatalogo();
  renderChips();
  aviso("Eliminando de la nube…");
  try {
    await guardarProductosNube(datos.productos);
    aviso("Producto eliminado de la nube");
  } catch (e) {
    aviso("Eliminado localmente");
  }
};

// Zonas de delivery
function renderAdminZonas() {
  $("#listaZonas").innerHTML = datos.zonas.map((z, i) => `
    <div class="fila-admin">
      <input data-zona="${i}" data-campo="nombre" value="${esc(z.nombre)}" aria-label="Nombre de la zona" style="flex:2">
      <input data-zona="${i}" data-campo="precio" inputmode="numeric" autocomplete="off" value="${pesosCampo(z.precio)}" placeholder="A convenir" aria-label="Precio del delivery" style="flex:1">
      <button class="quitar peligro" data-borrar="${i}">Borrar</button>
    </div>`).join("") || `<p class="vacio">No hay zonas. Agrega la primera.</p>`;
}

$("#listaZonas").addEventListener("change", e => {
  const i = e.target.dataset.zona;
  if (i === undefined) return;
  const z = datos.zonas[i];
  if (e.target.dataset.campo === "nombre") z.nombre = e.target.value.trim() || "Zona sin nombre";
  else {
    const v = leerPesos(e.target.value);
    if (e.target.value.trim() && isNaN(v)) return aviso("Escribe solo el monto, por ejemplo 8.000");
    z.precio = isNaN(v) ? null : v;
    e.target.value = pesosCampo(z.precio);
  }
  if (guardarDatos()) {
    aviso("Zona guardada");
    if (typeof guardarZonasNube === "function") guardarZonasNube(datos.zonas).catch(() => {});
  }
});

$("#listaZonas").addEventListener("click", e => {
  const b = e.target.closest("[data-borrar]");
  if (!b) return;
  datos.zonas.splice(+b.dataset.borrar, 1);
  guardarDatos();
  renderAdminZonas();
  if (typeof guardarZonasNube === "function") guardarZonasNube(datos.zonas).catch(() => {});
});

$("#nuevaZona").onclick = () => {
  datos.zonas.push({ nombre: "Nueva zona", precio: null });
  guardarDatos();
  renderAdminZonas();
  if (typeof guardarZonasNube === "function") guardarZonasNube(datos.zonas).catch(() => {});
  $("#listaZonas").lastElementChild.querySelector("input").select();
};

// Pagos y tasas
function renderAdminPagos() {
  $("#tasaUsd").value = datos.tasas.usd ? numeroVE(datos.tasas.usd) : "";
  $("#tasaBs").value = datos.tasas.bs ? numeroVE(datos.tasas.bs) : "";
  $("#listaPagos").innerHTML = datos.pagos.map((m, i) => `
    <div class="fila-admin pago-admin">
      <div class="fila">
        <input data-pago="${i}" data-campo="nombre" value="${esc(m.nombre)}" aria-label="Método de pago" style="flex:1">
        <select data-pago="${i}" data-campo="moneda" aria-label="Moneda" style="flex:none">
          ${Object.entries(MONEDAS).map(([cod, txt]) => `<option value="${cod}" ${m.moneda === cod ? "selected" : ""}>${txt}</option>`).join("")}
        </select>
        <button class="quitar peligro" data-borrar="${i}">Borrar</button>
      </div>
      <small class="sub">Comprobante que se le pide a la clienta (vacío si no aplica)</small>
      <input data-pago="${i}" data-campo="referencia" value="${esc(m.referencia || "")}" aria-label="Comprobante que se pide"
        placeholder="Ej: Número de referencia">
      <small class="sub">Datos para pagar, uno por línea</small>
      <textarea data-pago="${i}" data-campo="datos" rows="3" aria-label="Datos para pagar"
        placeholder="Ej: Cuenta: 123-456">${esc(m.datos || "")}</textarea>
    </div>`).join("") || `<p class="vacio">No hay métodos de pago. Agrega el primero.</p>`;
}

["tasaUsd", "tasaBs"].forEach(id => $("#" + id).addEventListener("change", e => {
  const texto = e.target.value.trim();
  const v = leerNumero(texto);
  if (texto && !(v > 0)) return aviso("Escribe solo el número de la tasa, por ejemplo 2,9");
  datos.tasas[id === "tasaUsd" ? "usd" : "bs"] = texto ? v : null;
  if (guardarDatos()) {
    aviso("Tasa guardada");
    if (typeof guardarTasasNube === "function") guardarTasasNube(datos.tasas).catch(() => {});
  }
  renderAdminPagos();
}));

$("#listaPagos").addEventListener("change", e => {
  const i = e.target.dataset.pago;
  if (i === undefined) return;
  const m = datos.pagos[i];
  const campo = e.target.dataset.campo;
  if (campo === "nombre") m.nombre = e.target.value.trim() || "Método sin nombre";
  else if (campo === "moneda") m.moneda = e.target.value;
  else if (campo === "referencia") m.referencia = e.target.value.trim();
  else m.datos = e.target.value.trim();
  if (guardarDatos()) {
    aviso("Método guardado");
    if (typeof guardarTiendaNube === "function") guardarTiendaNube(datos.tienda).catch(() => {});
  }
});

$("#listaPagos").addEventListener("click", e => {
  const b = e.target.closest("[data-borrar]");
  if (!b) return;
  datos.pagos.splice(+b.dataset.borrar, 1);
  guardarDatos();
  renderAdminPagos();
  if (typeof guardarTiendaNube === "function") guardarTiendaNube(datos.tienda).catch(() => {});
});

$("#nuevoPago").onclick = () => {
  datos.pagos.push({ nombre: "Nuevo método", moneda: "COP" });
  guardarDatos();
  renderAdminPagos();
  if (typeof guardarTiendaNube === "function") guardarTiendaNube(datos.tienda).catch(() => {});
  $("#listaPagos").lastElementChild.querySelector("input").select();
};

// Quiénes somos: textos, valores y perfiles
function renderAdminNosotros() {
  const n = datos.nosotros;
  document.querySelectorAll("#tabNosotros [data-nos]").forEach(el => el.value = n[el.dataset.nos] || "");
  const filas = (lista, nombre) => n[lista].map((x, i) => `
    <div class="fila-admin pago-admin">
      <div class="fila">
        <input data-lista="${lista}" data-i="${i}" data-campo="titulo" value="${esc(x.titulo)}" aria-label="Título del ${nombre}" style="flex:1">
        <button type="button" class="quitar peligro" data-borrar-nos="${lista}" data-i="${i}">Borrar</button>
      </div>
      <textarea data-lista="${lista}" data-i="${i}" data-campo="texto" rows="3" aria-label="Texto del ${nombre}">${esc(x.texto)}</textarea>
    </div>`).join("") || `<p class="vacio">No hay ningún ${nombre}. Agrega uno o deja la sección vacía para ocultarla.</p>`;
  $("#nosValores").innerHTML = filas("valores", "valor");
  $("#nosPerfiles").innerHTML = filas("perfiles", "perfil");
}

$("#tabNosotros").addEventListener("change", e => {
  const el = e.target, n = datos.nosotros;
  if (el.dataset.nos) n[el.dataset.nos] = el.value.trim();
  else if (el.dataset.lista) n[el.dataset.lista][+el.dataset.i][el.dataset.campo] = el.value.trim();
  else return;
  if (guardarDatos()) {
    aviso("Guardado");
    if (typeof guardarTiendaNube === "function") guardarTiendaNube(datos.tienda).catch(() => {});
  }
});

$("#tabNosotros").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  const n = datos.nosotros;
  if (b.dataset.agregar) {
    n[b.dataset.agregar].push({ titulo: b.dataset.agregar === "valores" ? "Nuevo valor" : "Nuevo perfil", texto: "" });
    guardarDatos();
    renderAdminNosotros();
    if (typeof guardarTiendaNube === "function") guardarTiendaNube(datos.tienda).catch(() => {});
    const nuevas = document.querySelectorAll(`[data-lista="${b.dataset.agregar}"][data-campo="titulo"]`);
    nuevas[nuevas.length - 1].select();
  }
  if (b.dataset.borrarNos) {
    n[b.dataset.borrarNos].splice(+b.dataset.i, 1);
    guardarDatos();
    renderAdminNosotros();
    aviso("Borrado");
    if (typeof guardarTiendaNube === "function") guardarTiendaNube(datos.tienda).catch(() => {});
  }
  if (b.id === "verNosotros") {
    $("#salirAdmin").click();
    location.hash = "nosotros";
  }
});

// Catálogos: subir, cambiar o quitar el PDF de cada temporada
async function renderAdminCatalogos() {
  $("#cfgNotaCat").value = datos.notaCatalogos || "";
  const filas = await Promise.all(datos.catalogos.map(async cat => {
    const hayLocal = !!(await pdfs.leer(cat.id));
    const hayNube = !!cat.archivo;
    const hay = hayNube || hayLocal;
    const infoDetalles = `${esc(cat.pdfNombre || "catálogo.pdf")}${cat.pdfTamano ? ` (${tamanoTexto(cat.pdfTamano)})` : ""}${cat.pdfFecha ? `, subido el ${fechaCorta(cat.pdfFecha)}` : ""}`;
    const estado = hayNube
      ? `☁️ PDF en la nube: ${cat.pdfNombre ? infoDetalles : esc(cat.archivo)}`
      : hayLocal
        ? `📱 PDF local (toca Sincronizar): ${infoDetalles}`
        : "Todavía no hay PDF.";
    return `<div class="fila-admin cat-admin">
      <h4>Catálogo de ${esc(cat.nombre.toLowerCase())}</h4>
      <div class="form" style="margin:0">
        <label>Temporada (opcional)
          <input data-cat="${esc(cat.id)}" data-campo="temporada" value="${esc(cat.temporada)}" placeholder="Ej: Navidad 2026">
        </label>
      </div>
      <p class="estado-pdf">${estado}</p>
      <div class="acciones">
        <label class="btn" style="font-size:.88rem">${hay ? "Cambiar PDF" : "Subir PDF"}
          <input type="file" accept="application/pdf,.pdf" data-subir="${esc(cat.id)}" hidden>
        </label>
        <button type="button" class="btn-sec" data-ver-pdf="${esc(cat.id)}" ${hay ? "" : "disabled"}>Ver</button>
        <button type="button" class="btn-sec peligro" data-quitar-pdf="${esc(cat.id)}" ${hay ? "" : "disabled"}>Quitar</button>
      </div>
    </div>`;
  }));
  $("#adminCatalogos").innerHTML = filas.join("");
}

$("#adminCatalogos").addEventListener("change", async e => {
  const el = e.target;
  if (el.dataset.campo === "temporada") {
    datos.catalogos.find(c => c.id === el.dataset.cat).temporada = el.value.trim();
    if (guardarDatos()) {
      aviso("Temporada guardada");
      renderCatalogos();
      if (typeof guardarCatalogosNube === "function") {
        guardarCatalogosNube(datos.catalogos, datos.notaCatalogos).catch(() => {});
      }
    }
    return;
  }
  if (!el.dataset.subir) return;
  const archivo = el.files[0];
  if (!archivo) return;
  if (!(archivo.type === "application/pdf" || /\.pdf$/i.test(archivo.name))) return aviso("El archivo tiene que ser un PDF");
  if (archivo.size > 50 * 1048576) return aviso("El PDF pesa más de 50 MB. Comprímelo e inténtalo de nuevo.");

  const idCat = el.dataset.subir;
  const cat = datos.catalogos.find(c => c.id === idCat);
  const labelBtn = el.closest("label");
  const textoOrig = labelBtn ? labelBtn.childNodes[0].textContent : "Subir PDF";
  if (labelBtn) labelBtn.childNodes[0].textContent = "Subiendo…";
  el.disabled = true;

  aviso("Subiendo PDF a la nube…");
  await pdfs.guardar(idCat, archivo);

  let urlNube = "";
  let errorSubidaMsg = "";
  if (typeof subirPdfCatalogoStorage === "function") {
    try {
      urlNube = await subirPdfCatalogoStorage(archivo, idCat);
    } catch (errSubida) {
      errorSubidaMsg = errSubida.message || String(errSubida);
      console.warn("No se pudo subir el PDF a la nube, quedó en local:", errSubida);
    }
  }

  Object.assign(cat, {
    archivo: urlNube || cat.archivo || "",
    pdfNombre: archivo.name,
    pdfTamano: archivo.size,
    pdfFecha: new Date().toISOString()
  });
  guardarDatos();

  if (typeof guardarCatalogosNube === "function") {
    try {
      await guardarCatalogosNube(datos.catalogos, datos.notaCatalogos);
      aviso(urlNube ? "☁️ ¡PDF subido a la nube y guardado en Firebase!" : `Falló subida del PDF: ${errorSubidaMsg}`);
    } catch (errDb) {
      console.warn("Error al guardar en colección OroyPlata:", errDb);
      aviso("Catálogo guardado localmente. Revisa tu conexión con Firebase.");
    }
  } else {
    aviso("Catálogo guardado");
  }

  el.disabled = false;
  el.value = "";
  if (labelBtn) labelBtn.childNodes[0].textContent = textoOrig;
  renderAdminCatalogos();
  renderCatalogos();
});

$("#adminCatalogos").addEventListener("click", async e => {
  const b = e.target.closest("button");
  if (!b || b.disabled) return;
  if (b.dataset.verPdf) {
    const url = await urlCatalogo(datos.catalogos.find(c => c.id === b.dataset.verPdf));
    if (url) window.open(url, "_blank");
  }
  if (b.dataset.quitarPdf) {
    const idCat = b.dataset.quitarPdf;
    await pdfs.borrar(idCat);
    Object.assign(datos.catalogos.find(c => c.id === idCat), { archivo: "", pdfNombre: "", pdfTamano: 0, pdfFecha: "" });
    guardarDatos();
    renderAdminCatalogos();
    renderCatalogos();
    if (typeof guardarCatalogosNube === "function") {
      try {
        await guardarCatalogosNube(datos.catalogos, datos.notaCatalogos);
        aviso("PDF quitado de la tienda y de Firebase");
      } catch {
        aviso("PDF quitado localmente");
      }
    } else {
      aviso("PDF quitado");
    }
  }
});

$("#cfgNotaCat").addEventListener("change", e => {
  datos.notaCatalogos = e.target.value.trim();
  if (guardarDatos()) {
    aviso("Observación guardada");
    renderCatalogos();
    if (typeof guardarCatalogosNube === "function") {
      guardarCatalogosNube(datos.catalogos, datos.notaCatalogos).catch(() => {});
    }
  }
});

function renderNotaLouze() {
  const caja = $("#notaLouze");
  if (!caja) return;
  const t = datos?.tienda || {};
  const texto = (t.notaTexto || "").trim();
  const mostrar = !!t.notaActiva && !!texto;
  caja.hidden = !mostrar;
  if (!mostrar) return;
  if ($("#notaLouzeEtiqueta")) {
    $("#notaLouzeEtiqueta").textContent = (t.notaEtiqueta || "").trim() || "Nota de Louze";
  }
  if ($("#notaLouzeTexto")) {
    $("#notaLouzeTexto").textContent = texto;
  }
}

// Datos de la tienda
function llenarConfig() {
  const t = datos.tienda;
  if ($("#cfgNotaActiva")) $("#cfgNotaActiva").checked = !!t.notaActiva;
  if ($("#cfgNotaEtiqueta")) $("#cfgNotaEtiqueta").value = t.notaEtiqueta || "Nota de Louze";
  if ($("#cfgNotaTexto")) $("#cfgNotaTexto").value = t.notaTexto || "";
  $("#cfgNombre").value = t.nombre;
  $("#cfgWsp").value = t.whatsapp;
  $("#cfgIg").value = t.instagram || "";
  $("#cfgTk").value = t.tiktok || "";
  $("#cfgRetiro").checked = t.retiro;
  $("#cfgPunto").value = t.puntoRetiro || "";
  if ($("#cfgMapaRetiro")) $("#cfgMapaRetiro").value = t.mapaRetiro || "";
  $("#cfgHorario").value = t.horarioRetiro || "";
}

alEnviar($("#tabNota"), async () => {
  const boton = $("#tabNota [type=submit]");
  const textoOrig = boton ? boton.textContent : "Guardar nota";
  if (boton) {
    boton.disabled = true;
    boton.textContent = "Guardando en la nube…";
  }
  const t = datos.tienda;
  t.notaActiva = !!$("#cfgNotaActiva")?.checked;
  t.notaEtiqueta = ($("#cfgNotaEtiqueta")?.value || "").trim() || "Nota de Louze";
  t.notaTexto = ($("#cfgNotaTexto")?.value || "").trim();
  guardarDatos();
  llenarConfig();
  renderNotaLouze();
  if (typeof guardarTiendaNube === "function") {
    try {
      await guardarTiendaNube(t);
      aviso(t.notaActiva && t.notaTexto ? "¡Nota de Louze publicada en la tienda!" : "Nota de Louze guardada y actualizada");
    } catch (e) {
      console.warn("Error al guardar Nota de Louze en Firebase:", e);
      aviso("Guardado localmente. Revisa las reglas de 'empresa' en Firebase.");
    }
  } else {
    aviso("Nota guardada");
  }
  if (boton) {
    boton.disabled = false;
    boton.textContent = textoOrig;
  }
});

alEnviar($("#tabTienda"), async () => {
  const boton = $("#tabTienda [type=submit]");
  const textoOrig = boton ? boton.textContent : "Guardar cambios";
  if (boton) {
    boton.disabled = true;
    boton.textContent = "Guardando en la nube…";
  }
  const t = datos.tienda;
  t.nombre = $("#cfgNombre").value.trim();
  t.whatsapp = normalizarWsp($("#cfgWsp").value);
  t.instagram = $("#cfgIg").value.trim();
  t.tiktok = $("#cfgTk").value.trim();
  t.retiro = $("#cfgRetiro").checked;
  t.puntoRetiro = $("#cfgPunto").value.trim();
  if ($("#cfgMapaRetiro")) t.mapaRetiro = extraerEnlace($("#cfgMapaRetiro").value.trim()) || $("#cfgMapaRetiro").value.trim();
  t.horarioRetiro = $("#cfgHorario").value.trim();
  guardarDatos();
  llenarConfig();
  renderTodo();
  if (typeof guardarTiendaNube === "function") {
    try {
      await guardarTiendaNube(t);
      aviso("¡Cambios de la tienda guardados y sincronizados en Firebase!");
    } catch (e) {
      console.warn("Error al guardar datos de empresa en Firebase:", e);
      aviso("Guardado localmente. Revisa las reglas de 'empresa' en Firebase.");
    }
  } else {
    aviso("Cambios guardados");
  }
  if (boton) {
    boton.disabled = false;
    boton.textContent = textoOrig;
  }
});


// ---------- Inicio ----------
{
  const hoy = new Date();
  $("#fecha").min = new Date(hoy.getTime() - hoy.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
document.querySelectorAll(".logo").forEach(img => img.src = LOGO);
$("#favicon").href = LOGO;
renderTodo();

// Vistas: la tienda, Quiénes somos (#nosotros) y Mis pedidos (#mispedidos)
let vistaActual = null;
function mostrarVista() {
  const destino = location.hash.slice(1);
  const vista = ["nosotros", "mispedidos"].includes(destino) ? destino : "tienda";
  const cambio = vista !== vistaActual;
  vistaActual = vista;
  $("#tienda").hidden = vista !== "tienda";
  $("#vistaNosotros").hidden = vista !== "nosotros";
  $("#vistaPedidos").hidden = vista !== "mispedidos";
  document.querySelectorAll(".nav a").forEach(a => {
    a.hash === "#" + vista ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  });
  if (cambio) {
    if (vista === "mispedidos") {
      if (typeof abrirMisPedidos === "function") abrirMisPedidos();
    } else {
      if (typeof cerrarMisPedidos === "function") cerrarMisPedidos();
    }
  }
  const objetivo = vista === "tienda" && destino && document.getElementById(destino);
  if (objetivo) objetivo.scrollIntoView({ behavior: cambio ? "instant" : "smooth" });
  else if (cambio) window.scrollTo({ top: 0, behavior: "instant" });
  if (destino === "admin" && typeof pedirClave === "function") pedirClave();
}
function esDispositivoMovil() {
  const chMobile = navigator.userAgentData && typeof navigator.userAgentData.mobile === "boolean"
    ? navigator.userAgentData.mobile
    : null;
  if (chMobile !== null) return chMobile;
  const uaMovil = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(navigator.userAgent || "");
  const tactilChico = window.matchMedia && window.matchMedia("(pointer: coarse)").matches && window.innerWidth <= 900;
  return uaMovil || tactilChico;
}

function textoDispositivo() {
  return esDispositivoMovil()
    ? { este: "este teléfono", otro: "otro teléfono", cualquiera: "cualquier teléfono o computadora" }
    : { este: "esta computadora", otro: "otra computadora o teléfono", cualquiera: "cualquier computadora o teléfono" };
}

function aplicarTextosDispositivo() {
  const d = textoDispositivo();
  const intro = $("#txtMisPedidosIntro");
  if (intro) intro.textContent = `Los pedidos que hiciste desde ${d.este} y cómo va cada uno. No necesitas cuenta ni correo.`;
  const nota = $("#txtMisPedidosNota");
  if (nota) nota.textContent = `Si haces un pedido desde ${d.otro} o borras los datos del navegador, ese pedido no aparece aquí. Escríbenos por WhatsApp y te ayudamos.`;
  const claveNota = $("#txtClaveNota");
  if (claveNota) claveNota.textContent = `Con este código entras al panel desde ${d.cualquiera}. Usa al menos 8 caracteres, mezclando letras y números.`;
  const btnCerrar = $("#cerrarSesion");
  if (btnCerrar) btnCerrar.textContent = `Cerrar sesión en ${d.este}`;
}

function inicializarMenuMovil() {
  const btn = $("#btnMenuMovil");
  const nav = $("#navPrincipal");
  if (!btn || !nav) return;
  let fondo = $(".nav-fondo");
  if (!fondo) {
    fondo = document.createElement("div");
    fondo.className = "nav-fondo";
    fondo.setAttribute("aria-hidden", "true");
    document.body.appendChild(fondo);
  }
  const cerrar = () => {
    nav.classList.remove("abierto");
    fondo.classList.remove("abierto");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "Abrir menú");
  };
  btn.addEventListener("click", e => {
    e.stopPropagation();
    const abierto = nav.classList.toggle("abierto");
    fondo.classList.toggle("abierto", abierto);
    btn.setAttribute("aria-expanded", abierto ? "true" : "false");
    btn.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
  });
  fondo.addEventListener("click", cerrar);
  nav.addEventListener("click", e => {
    if (e.target.closest("a")) cerrar();
  });
  document.addEventListener("click", e => {
    if (nav.classList.contains("abierto") && !e.target.closest(".top")) cerrar();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.classList.contains("abierto")) cerrar();
  });
  window.addEventListener("hashchange", cerrar);
}

function inicializarGuiaBienvenida() {
  const caja = $("#modalGuia");
  if (!caja) return;
  const CLAVE = "louze-guia-vista";
  let focoActual = null;
  let idx = 0;

  const limpiarFoco = () => {
    if (focoActual) {
      focoActual.classList.remove("guia-foco");
      focoActual = null;
    }
  };

  const enfocar = el => {
    limpiarFoco();
    if (!el) return;
    focoActual = el;
    el.classList.add("guia-foco");
    try { el.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) {}
  };

  const primerProductoCard = () => document.querySelector("#catalogo .card:not(.sin-stock)") || document.querySelector("#catalogo .card");

  const pasos = [
    {
      ico: "✦",
      titulo: "Busca o filtra tu pieza",
      texto: "Aquí puedes escribir lo que buscas o elegir una categoría del catálogo.",
      btnSig: "Ver un producto →",
      activar: () => {
        if (typeof abrirCarrito === "function") abrirCarrito(false);
        if ($("#modalVer")) $("#modalVer").hidden = true;
        enfocar($(".centro-catalogo .filtros") || $("#buscar"));
      },
    },
    {
      ico: "◆",
      titulo: "Toca cualquier producto",
      texto: "Al tocar la foto ves sus detalles, precio y opciones. Pulsa «Probar ficha» para verlo en acción.",
      btnSig: "Probar ficha →",
      activar: () => {
        if (typeof abrirCarrito === "function") abrirCarrito(false);
        if ($("#modalVer")) $("#modalVer").hidden = true;
        enfocar(primerProductoCard());
      },
    },
    {
      ico: "★",
      titulo: "Así ves los detalles",
      texto: "Aquí revisas fotos, especificaciones y variantes. Cuando te guste una pieza, tocas «Agregar al carrito».",
      btnSig: "Ver el carrito →",
      activar: () => {
        limpiarFoco();
        const card = primerProductoCard();
        const id = card?.querySelector("[data-ver]")?.dataset.ver;
        if (id && typeof abrirVer === "function") {
          abrirVer(id);
        } else if (card) {
          enfocar(card.querySelector(".agregar") || card);
        }
      },
    },
    {
      ico: "✓",
      titulo: "Tu carrito y envío por WhatsApp",
      texto: "Aquí eliges punto de encuentro o delivery, tu método de pago y confirmas directo por WhatsApp con tu Recibo de pago PDF.",
      btnSig: "¡Listo, empezar!",
      activar: () => {
        limpiarFoco();
        if ($("#modalVer")) $("#modalVer").hidden = true;
        if (typeof abrirCarrito === "function") abrirCarrito(true);
        else enfocar($("#abrirCarrito"));
      },
    },
  ];

  const pintarPaso = () => {
    const p = pasos[idx];
    $("#guiaPasoBadge").textContent = `Paso ${idx + 1} de ${pasos.length}`;
    $("#guiaIco").textContent = p.ico;
    $("#guiaTitulo").textContent = p.titulo;
    $("#guiaTexto").textContent = p.texto;
    $("#guiaPuntos").innerHTML = pasos.map((_, i) => `<span class="${i === idx ? "on" : ""}"></span>`).join("");
    $("#guiaAtras").hidden = idx === 0;
    $("#guiaSiguiente").textContent = p.btnSig || "Siguiente";
    p.activar();
  };

  const marcarVistaYCerrar = () => {
    limpiarFoco();
    if ($("#modalVer")) $("#modalVer").hidden = true;
    if (typeof abrirCarrito === "function") abrirCarrito(false);
    caja.hidden = true;
    try { localStorage.setItem(CLAVE, "1"); } catch (e) {}
  };

  const abrirGuia = () => {
    if (location.hash && location.hash !== "#tienda") location.hash = "#tienda";
    idx = 0;
    caja.hidden = false;
    setTimeout(pintarPaso, 80);
  };

  $("#guiaSiguiente").addEventListener("click", () => {
    if (idx < pasos.length - 1) {
      idx++;
      pintarPaso();
    } else {
      marcarVistaYCerrar();
    }
  });
  $("#guiaAtras").addEventListener("click", () => {
    if (idx > 0) {
      idx--;
      pintarPaso();
    }
  });
  $("#guiaSaltar").addEventListener("click", marcarVistaYCerrar);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !caja.hidden) marcarVistaYCerrar();
  });
  const btnReabrir = $("#abrirGuiaBtn");
  if (btnReabrir) btnReabrir.addEventListener("click", abrirGuia);

  let yaVista = false;
  try { yaVista = localStorage.getItem(CLAVE) === "1"; } catch (e) {}
  const esAdminHash = location.hash.slice(1).toLowerCase() === "admin";
  if (!yaVista && !esAdminHash) {
    setTimeout(() => {
      if ($("#panelAdmin")?.hidden !== false && $("#modalPin")?.hidden !== false) abrirGuia();
    }, 900);
  }
}

const FESTIVIDADES = [
  {
    id: "navidad",
    nombre: "Navidad",
    fecha: "Diciembre · Auto: 1–28 Dic",
    cinta: "❄ Feliz Navidad · Regala brillo eterno con Louze ❄",
    desc: "Vinotinto Louze con gorro navideño en el logo, luces en gota a los lados, cinta y copos de nieve.",
    colores: ["oro", "rojo", "crema", "verde"],
    muestra: ["#f5d37e", "#e83b4e", "#fff2d6", "#35bd74"],
    cable1: "rgba(227,201,150,.48)",
    cable2: "rgba(62,196,124,.34)",
    estrella: "✦",
    colorEstrella: "#f6df9d",
    particulas: ["❄", "❅", "✦", "•"],
    coloresParticulas: ["#fff8ef", "#f6df9d"],
    logoSvg: `<svg class="gorro-navidad" viewBox="0 0 40 34"><path d="M5 24 C8 9, 22 3, 33 11 C28 13, 25 18, 25 24 Z" fill="#c81e30"/><path d="M31 10 C35 12, 36 17, 34 20" stroke="#c81e30" stroke-width="5" stroke-linecap="round" fill="none"/><rect x="3" y="21" width="24" height="7" rx="3.5" fill="#fff7ec"/><circle cx="34" cy="20" r="4.2" fill="#fff7ec"/></svg>`,
  },
  {
    id: "anio_nuevo",
    nombre: "Año Nuevo",
    fecha: "31 Dic – 1 Ene · Auto: 29 Dic–2 Ene",
    cinta: "✧ ¡Feliz Año Nuevo! · Empieza el año brillando con Louze ✧",
    desc: "Vinotinto Louze con destellos champán y plata, cinta de fiesta, estrellas laterales y confeti dorado.",
    colores: ["oro", "plata", "crema", "ambar"],
    muestra: ["#f5d37e", "#dce6f5", "#fff2d6", "#f59f00"],
    cable1: "rgba(246,223,157,.58)",
    cable2: "rgba(220,230,245,.4)",
    estrella: "✧",
    colorEstrella: "#fff2c2",
    particulas: ["✦", "✧", "★", "•"],
    coloresParticulas: ["#f6df9d", "#dce6f5", "#fff8ef", "#f5b841"],
    logoSvg: `<svg viewBox="0 0 36 32"><path d="M18 2 L21 11 L30 14 L21 17 L18 26 L15 17 L6 14 L15 11 Z" fill="#f6df9d"/><circle cx="29" cy="6" r="2.6" fill="#dce6f5"/><circle cx="7" cy="24" r="2" fill="#fff7ec"/></svg>`,
  },
  {
    id: "reyes_magos",
    nombre: "Día de los Reyes Magos",
    fecha: "6 de Enero · Auto: 3–7 Ene",
    cinta: "★ Feliz Día de los Reyes Magos · Regalos reales con Louze ★",
    desc: "Vinotinto Louze con corona con gemas en el logo, coronas y Estrellas de Belén a los lados.",
    colores: ["oro", "lila", "turquesa", "rojo"],
    muestra: ["#f5d37e", "#b197fc", "#2ec4b6", "#e83b4e"],
    cable1: "rgba(245,211,126,.58)",
    cable2: "rgba(177,151,252,.42)",
    estrella: "★",
    colorEstrella: "#f5d37e",
    particulas: ["★", "✦", "✧", "◆"],
    coloresParticulas: ["#f5d37e", "#fff2c2", "#d0bfff", "#74e3d9"],
    logoSvg: `<svg viewBox="0 0 38 30"><path d="M4 23 L7 9 L14 16 L19 5 L24 16 L31 9 L34 23 Z" fill="#f5d37e" stroke="#b88424" stroke-width="1.2" stroke-linejoin="round"/><rect x="4" y="23" width="30" height="4" rx="2" fill="#e0ad42"/><circle cx="19" cy="17" r="2.3" fill="#e83b4e"/><circle cx="11.5" cy="18.5" r="1.8" fill="#2ec4b6"/><circle cx="26.5" cy="18.5" r="1.8" fill="#4c8bf5"/></svg>`,
  },
  {
    id: "san_valentin",
    nombre: "San Valentín",
    fecha: "14 de Febrero · Auto: 10–15 Feb",
    cinta: "♥ Especial San Valentín · Detalles con historia hechos con amor ♥",
    desc: "Vinotinto Louze con corazón en el logo, guirnaldas de corazones laterales, cinta y lluvia romántica.",
    colores: ["rojo", "rosa", "fucsia", "crema"],
    muestra: ["#e83b4e", "#f78fb3", "#e84393", "#fff2d6"],
    cable1: "rgba(247,143,179,.5)",
    cable2: "rgba(232,59,78,.36)",
    estrella: "♥",
    colorEstrella: "#ff9ebb",
    particulas: ["♥", "♡", "✦", "•"],
    coloresParticulas: ["#ff7b9c", "#f78fb3", "#fff0f5", "#e83b4e"],
    logoSvg: `<svg viewBox="0 0 36 32"><path d="M18 28 C18 28 5 20 5 11.5 C5 7.2 8.4 4 12.4 4 C15 4 17 5.4 18 7.4 C19 5.4 21 4 23.6 4 C27.6 4 31 7.2 31 11.5 C31 20 18 28 18 28 Z" fill="#e83b4e"/><path d="M10.5 10.5 C10.5 8.8 11.8 7.6 13.5 7.6" stroke="#ffd6e0" stroke-width="2" stroke-linecap="round" fill="none"/></svg>`,
  },
  {
    id: "flores_marzo",
    nombre: "Flores Amarillas (Marzo)",
    fecha: "21 de Marzo · Auto: 19–22 Mar",
    cinta: "✿ 21 de Marzo · Regala Flores Amarillas que brillan para siempre ✿",
    desc: "Vinotinto Louze con flor amarilla en el logo, guirnaldas de flores con hojas, cinta y pétalos dorados.",
    colores: ["amarillo", "oro", "ambar", "verde"],
    muestra: ["#ffd43b", "#f5d37e", "#f59f00", "#35bd74"],
    cable1: "rgba(255,212,59,.55)",
    cable2: "rgba(62,196,124,.38)",
    estrella: "✿",
    colorEstrella: "#ffd43b",
    particulas: ["✿", "❀", "✦", "•"],
    coloresParticulas: ["#ffd43b", "#ffe066", "#fff3bf", "#f5b841"],
    logoSvg: `<svg viewBox="0 0 36 36"><g fill="#ffd43b"><circle cx="18" cy="8" r="5"/><circle cx="27" cy="14" r="5"/><circle cx="24" cy="24" r="5"/><circle cx="12" cy="24" r="5"/><circle cx="9" cy="14" r="5"/></g><circle cx="18" cy="17" r="5" fill="#b86b00"/></svg>`,
  },
  {
    id: "flores_septiembre",
    nombre: "Flores Amarillas (Septiembre)",
    fecha: "21 de Septiembre · Auto: 19–22 Sep",
    cinta: "❀ 21 de Septiembre · Flores Amarillas y detalles dorados ❀",
    desc: "Vinotinto Louze con girasol en el logo, guirnaldas de girasoles laterales, cinta y pétalos amarillos.",
    colores: ["amarillo", "ambar", "crema", "oro"],
    muestra: ["#ffd43b", "#f59f00", "#fff2d6", "#f5d37e"],
    cable1: "rgba(245,184,65,.58)",
    cable2: "rgba(255,212,59,.35)",
    estrella: "❀",
    colorEstrella: "#ffe066",
    particulas: ["❀", "✿", "✧", "•"],
    coloresParticulas: ["#ffd43b", "#f59f00", "#fff3bf", "#f6df9d"],
    logoSvg: `<svg viewBox="0 0 36 36"><g fill="#ffcf33"><ellipse cx="18" cy="7" rx="3.5" ry="6"/><ellipse cx="18" cy="29" rx="3.5" ry="6"/><ellipse cx="7" cy="18" rx="6" ry="3.5"/><ellipse cx="29" cy="18" rx="6" ry="3.5"/><ellipse cx="10.2" cy="10.2" rx="3.5" ry="5.5" transform="rotate(-45 10.2 10.2)"/><ellipse cx="25.8" cy="25.8" rx="3.5" ry="5.5" transform="rotate(-45 25.8 25.8)"/><ellipse cx="25.8" cy="10.2" rx="3.5" ry="5.5" transform="rotate(45 25.8 10.2)"/><ellipse cx="10.2" cy="25.8" rx="3.5" ry="5.5" transform="rotate(45 10.2 25.8)"/></g><circle cx="18" cy="18" r="6" fill="#7c3f00"/></svg>`,
  },
  {
    id: "dia_madre",
    nombre: "Día de la Madre",
    fecha: "2.º domingo de Mayo · Auto: 5 días antes",
    cinta: "❀ Especial Día de la Madre · Joyas que celebran su amor ❀",
    desc: "Vinotinto Louze con rosa perlada en el logo, guirnaldas de rosas laterales, cinta y pétalos suaves.",
    colores: ["rosa", "fucsia", "crema", "oro"],
    muestra: ["#f78fb3", "#e84393", "#fff2d6", "#f5d37e"],
    cable1: "rgba(247,143,179,.54)",
    cable2: "rgba(227,201,150,.4)",
    estrella: "❀",
    colorEstrella: "#ffc2d9",
    particulas: ["❀", "✿", "♥", "✦"],
    coloresParticulas: ["#ffb3cf", "#f78fb3", "#fff2f7", "#f6df9d"],
    logoSvg: `<svg viewBox="0 0 36 36"><path d="M18 30 C13 24 8 20 8 14 C8 9 12 6 16 9 C17 6 19 6 20 9 C24 6 28 9 28 14 C28 20 23 24 18 30 Z" fill="#f78fb3"/><circle cx="18" cy="14" r="4" fill="#fff2f7"/></svg>`,
  },
  {
    id: "dia_padre",
    nombre: "Día del Padre",
    fecha: "3.er domingo de Junio · Auto: 5 días antes",
    cinta: "★ Especial Día del Padre · Detalles clásicos en acero inoxidable ★",
    desc: "Vinotinto Louze con corbatín en el logo, detalles clásicos dorados a los lados, cinta y estrellas.",
    colores: ["azul", "oro", "bronce", "plata"],
    muestra: ["#4c8bf5", "#f5d37e", "#cd7f32", "#dce6f5"],
    cable1: "rgba(227,201,150,.5)",
    cable2: "rgba(76,139,245,.38)",
    estrella: "★",
    colorEstrella: "#f6df9d",
    particulas: ["★", "✦", "◆", "•"],
    coloresParticulas: ["#f6df9d", "#9ec5ff", "#dce6f5", "#e0a96d"],
    logoSvg: `<svg viewBox="0 0 38 28"><path d="M4 6 L17 13 L4 22 Z" fill="#4c8bf5"/><path d="M34 6 L21 13 L34 22 Z" fill="#4c8bf5"/><rect x="16" y="10" width="6" height="8" rx="2.5" fill="#f6df9d"/></svg>`,
  },
  {
    id: "dia_nino",
    nombre: "Día del Niño",
    fecha: "3.er domingo de Julio · Auto: 5 días antes",
    cinta: "★ Feliz Día del Niño · Detalles llenos de color y alegría ★",
    desc: "Vinotinto Louze con estrella alegre en el logo, globos y estrellas multicolor a los lados y confeti.",
    colores: ["turquesa", "coral", "amarillo", "lila", "lima"],
    muestra: ["#2ec4b6", "#ff6b6b", "#ffd43b", "#b197fc", "#94d82d"],
    cable1: "rgba(255,212,59,.5)",
    cable2: "rgba(46,196,182,.42)",
    estrella: "★",
    colorEstrella: "#ffd43b",
    particulas: ["★", "✦", "●", "✿"],
    coloresParticulas: ["#2ec4b6", "#ff6b6b", "#ffd43b", "#b197fc", "#94d82d"],
    logoSvg: `<svg viewBox="0 0 36 36"><path d="M18 3 L22 13 L33 14 L24.5 21 L27 32 L18 26 L9 32 L11.5 21 L3 14 L14 13 Z" fill="#ffd43b" stroke="#ff6b6b" stroke-width="1.5"/></svg>`,
  },
];

function fechaVenezuelaHoy() {
  const ahora = new Date(Date.now() - 4 * 3600000);
  return { anio: ahora.getUTCFullYear(), mes: ahora.getUTCMonth() + 1, dia: ahora.getUTCDate() };
}

function diaEnesimoDomingo(anio, mes, n) {
  const primero = new Date(Date.UTC(anio, mes - 1, 1)).getUTCDay();
  return 1 + ((7 - primero) % 7) + (n - 1) * 7;
}

function festividadPorCalendario(fecha = fechaVenezuelaHoy()) {
  const { anio, mes, dia } = fecha;
  if (mes === 12 && dia <= 28) return "navidad";
  if ((mes === 12 && dia >= 29) || (mes === 1 && dia <= 2)) return "anio_nuevo";
  if (mes === 1 && dia >= 3 && dia <= 7) return "reyes_magos";
  if (mes === 2 && dia >= 10 && dia <= 15) return "san_valentin";
  if (mes === 3 && dia >= 19 && dia <= 22) return "flores_marzo";
  const diaMadre = diaEnesimoDomingo(anio, 5, 2);
  if (mes === 5 && dia >= diaMadre - 5 && dia <= diaMadre) return "dia_madre";
  const diaPadre = diaEnesimoDomingo(anio, 6, 3);
  if (mes === 6 && dia >= diaPadre - 5 && dia <= diaPadre) return "dia_padre";
  const diaNino = diaEnesimoDomingo(anio, 7, 3);
  if (mes === 7 && dia >= diaNino - 5 && dia <= diaNino) return "dia_nino";
  if (mes === 9 && dia >= 19 && dia <= 22) return "flores_septiembre";
  return "ninguna";
}

function modoFestividad() {
  const clave = datos?.tienda?.festividad;
  if (clave === "ninguna" || clave === "") return "ninguna";
  if (clave === "auto" || clave === undefined || clave === null) return "auto";
  return FESTIVIDADES.some(f => f.id === clave) ? clave : "auto";
}

function festividadActiva() {
  const modo = modoFestividad();
  if (modo === "ninguna") return "ninguna";
  if (modo === "auto") return festividadPorCalendario();
  return modo;
}

function svgAdornoLateral(idTema, colorHex, idx) {
  if (idTema === "anio_nuevo") {
    return idx % 2 === 0
      ? `<svg viewBox="0 0 28 28"><path d="M14 1 L16.8 10.2 L26 13 L16.8 15.8 L14 25 L11.2 15.8 L2 13 L11.2 10.2 Z" fill="${colorHex}"/><circle cx="14" cy="13" r="2.4" fill="#fffdf5"/></svg>`
      : `<svg viewBox="0 0 28 28"><path d="M14 3 L16 11 L24 13 L16 15 L14 23 L12 15 L4 13 L12 11 Z" fill="${colorHex}"/><path d="M6 6 L22 20 M22 6 L6 20" stroke="${colorHex}" stroke-width="1.3" opacity=".7"/></svg>`;
  }
  if (idTema === "reyes_magos") {
    return idx % 2 === 0
      ? `<svg viewBox="0 0 30 24"><path d="M3 19 L5.5 7 L11 13 L15 4 L19 13 L24.5 7 L27 19 Z" fill="#f5d37e"/><rect x="3" y="19" width="24" height="3.2" rx="1.5" fill="#d9a036"/><circle cx="15" cy="14" r="2" fill="${colorHex}"/></svg>`
      : `<svg viewBox="0 0 28 28"><path d="M14 1 L16.5 10.5 L26 13 L16.5 15.5 L14 25 L11.5 15.5 L2 13 L11.5 10.5 Z" fill="#f5d37e"/><path d="M7 6 L14 13 L21 6 M7 20 L14 13 L21 20" stroke="${colorHex}" stroke-width="1.4" fill="none" opacity=".8"/><circle cx="14" cy="13" r="2.2" fill="#fff9e0"/></svg>`;
  }
  if (idTema === "san_valentin") {
    return `<svg viewBox="0 0 28 28"><path d="M14 24 C14 24 3 16.8 3 9.8 C3 6.2 5.8 3.6 9.1 3.6 C11.3 3.6 13 4.8 14 6.5 C15 4.8 16.7 3.6 18.9 3.6 C22.2 3.6 25 6.2 25 9.8 C25 16.8 14 24 14 24 Z" fill="${colorHex}"/><path d="M7.5 9.4 C7.5 7.9 8.7 6.8 10.2 6.8" stroke="rgba(255,255,255,.7)" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg>`;
  }
  if (idTema === "flores_marzo") {
    return `<svg viewBox="0 0 30 30"><ellipse cx="22" cy="23" rx="4.5" ry="2.2" transform="rotate(-30 22 23)" fill="#35bd74"/><g fill="${colorHex}"><circle cx="15" cy="7" r="4.3"/><circle cx="22.5" cy="12.5" r="4.3"/><circle cx="19.8" cy="21" r="4.3"/><circle cx="10.2" cy="21" r="4.3"/><circle cx="7.5" cy="12.5" r="4.3"/></g><circle cx="15" cy="14.8" r="4.2" fill="#b86b00"/><circle cx="13.8" cy="13.6" r="1.2" fill="#fff5cc"/></svg>`;
  }
  if (idTema === "flores_septiembre") {
    return `<svg viewBox="0 0 30 30"><g fill="${colorHex}"><ellipse cx="15" cy="5.5" rx="2.7" ry="4.8"/><ellipse cx="15" cy="24.5" rx="2.7" ry="4.8"/><ellipse cx="5.5" cy="15" rx="4.8" ry="2.7"/><ellipse cx="24.5" cy="15" rx="4.8" ry="2.7"/><ellipse cx="8.3" cy="8.3" rx="2.6" ry="4.5" transform="rotate(-45 8.3 8.3)"/><ellipse cx="21.7" cy="21.7" rx="2.6" ry="4.5" transform="rotate(-45 21.7 21.7)"/><ellipse cx="21.7" cy="8.3" rx="2.6" ry="4.5" transform="rotate(45 21.7 8.3)"/><ellipse cx="8.3" cy="21.7" rx="2.6" ry="4.5" transform="rotate(45 8.3 21.7)"/></g><circle cx="15" cy="15" r="5" fill="#7c3f00"/><circle cx="13.8" cy="13.8" r="1.3" fill="#ffd86b"/></svg>`;
  }
  if (idTema === "dia_madre") {
    return `<svg viewBox="0 0 30 30"><ellipse cx="8" cy="22" rx="4.2" ry="2" transform="rotate(28 8 22)" fill="#4aa96c"/><path d="M15 25 C10 20 6 16.5 6 11.5 C6 7.5 9.3 5 12.6 7.5 C13.6 5.2 16.4 5.2 17.4 7.5 C20.7 5 24 7.5 24 11.5 C24 16.5 20 20 15 25 Z" fill="${colorHex}"/><circle cx="15" cy="12" r="3.6" fill="#fff2f7"/></svg>`;
  }
  if (idTema === "dia_padre") {
    return idx % 2 === 0
      ? `<svg viewBox="0 0 30 24"><path d="M3 5 L13.5 11.5 L3 18.5 Z" fill="${colorHex}"/><path d="M27 5 L16.5 11.5 L27 18.5 Z" fill="${colorHex}"/><rect x="12.5" y="8.5" width="5" height="6.5" rx="2" fill="#f6df9d"/></svg>`
      : `<svg viewBox="0 0 28 28"><path d="M14 2 L17.3 9.8 L25.8 10.6 L19.4 16.2 L21.3 24.5 L14 20.1 L6.7 24.5 L8.6 16.2 L2.2 10.6 L10.7 9.8 Z" fill="${colorHex}"/></svg>`;
  }
  if (idTema === "dia_nino") {
    return idx % 3 === 2
      ? `<svg viewBox="0 0 28 28"><path d="M14 2 L17.4 9.8 L25.8 10.6 L19.4 16.2 L21.3 24.5 L14 20.1 L6.7 24.5 L8.6 16.2 L2.2 10.6 L10.7 9.8 Z" fill="${colorHex}"/></svg>`
      : `<svg viewBox="0 0 26 32"><ellipse cx="13" cy="11.5" rx="8.5" ry="10.2" fill="${colorHex}"/><ellipse cx="10" cy="8.2" rx="2.1" ry="3.2" fill="rgba(255,255,255,.45)" transform="rotate(-18 10 8.2)"/><path d="M11.5 21.8 L14.5 21.8 L13 23.8 Z" fill="${colorHex}"/><path d="M13 23.8 Q15.5 27 12.5 30.5" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.3"/></svg>`;
  }
  return "";
}

function aplicarFestividad(clave = festividadActiva()) {
  document.querySelectorAll(".luces-navidad").forEach(el => el.remove());
  const capaPrev = document.getElementById("nieveNavidad");
  if (capaPrev) capaPrev.remove();
  const cintaPrev = document.getElementById("cintaFestividad");
  if (cintaPrev) cintaPrev.remove();
  const adorno = document.getElementById("logoAdorno");
  if (adorno) adorno.innerHTML = "";

  const tema = FESTIVIDADES.find(f => f.id === clave);
  if (!tema) {
    delete document.documentElement.dataset.festividad;
    return;
  }

  document.documentElement.dataset.festividad = tema.id;
  if (adorno && tema.logoSvg) adorno.innerHTML = tema.logoSvg;

  // Cinta temática debajo del encabezado
  const headerTop = document.querySelector("header.top");
  if (headerTop && tema.cinta) {
    const cinta = document.createElement("div");
    cinta.id = "cintaFestividad";
    cinta.className = "cinta-festividad";
    cinta.textContent = tema.cinta;
    headerTop.insertAdjacentElement("afterend", cinta);
  }

  // Guirnaldas laterales exclusivas por festividad (luces en Navidad; corazones, flores, rosas, estrellas o globos en las demás)
  const esMovil = window.innerWidth < 640;
  ["izq", "der"].forEach((lado, lIdx) => {
    const tira = document.createElement("div");
    tira.className = `luces-navidad ${lado}`;
    tira.setAttribute("aria-hidden", "true");
    tira.style.setProperty("--color-estrella", tema.colorEstrella);
    const espejo = lado === "der" ? ' transform="scale(-1,1) translate(-44,0)"' : "";
    tira.innerHTML = `<svg class="guirnalda-cable" viewBox="0 0 44 600" preserveAspectRatio="none">
      <g${espejo}>
        <path d="M18 0 Q34 50 18 100 T18 200 T18 300 T18 400 T18 500 T18 600" fill="none" stroke="${tema.cable1}" stroke-width="1.6"/>
        <path d="M22 0 Q10 50 22 100 T22 200 T22 300 T22 400 T22 500 T22 600" fill="none" stroke="${tema.cable2}" stroke-width="1.3" stroke-dasharray="6 5"/>
      </g>
    </svg>`;
    const total = esMovil ? 7 : 10;
    for (let i = 0; i < total; i++) {
      const item = document.createElement("div");
      item.className = "luz-nav-item";
      const onda = i % 2 === 0 ? 1 : -1;
      const dir = lado === "izq" ? 1 : -1;
      item.style.setProperty("--desp", `${(esMovil ? 2 : 5) * onda * dir}px`);
      item.style.setProperty("--ang", `${(esMovil ? 8 : 14) * onda * dir}deg`);

      if (tema.id === "navidad") {
        const casquillo = document.createElement("span");
        casquillo.className = "luz-casquillo";
        const foco = document.createElement("span");
        foco.className = `luz-nav ${tema.colores[(i + lIdx * 2) % tema.colores.length]}`;
        foco.style.animationDelay = `${((i * 0.42 + lIdx * 0.95) % 2.6).toFixed(2)}s`;
        item.appendChild(casquillo);
        item.appendChild(foco);
      } else {
        const colorHex = tema.muestra[(i + lIdx) % tema.muestra.length];
        const ad = document.createElement("span");
        ad.className = "adorno-lat";
        ad.style.setProperty("--brillo-lat", colorHex);
        ad.style.animationDelay = `${((i * 0.48 + lIdx * 0.85) % 3.2).toFixed(2)}s`;
        ad.innerHTML = svgAdornoLateral(tema.id, colorHex, i);
        item.appendChild(ad);
      }

      if (i % 3 === 1) {
        const est = document.createElement("span");
        est.className = "estrella-nav";
        est.textContent = tema.estrella;
        est.style.animationDelay = `${((i * 0.55) % 3).toFixed(2)}s`;
        item.appendChild(est);
      }
      tira.appendChild(item);
    }
    document.body.appendChild(tira);
  });

  // Partículas suaves cayendo (sin interferir con clics ni scroll)
  const capa = document.createElement("div");
  capa.id = "nieveNavidad";
  capa.className = "nieve-capa";
  capa.setAttribute("aria-hidden", "true");
  const cantidad = esMovil ? 18 : 28;
  for (let i = 0; i < cantidad; i++) {
    const copo = document.createElement("span");
    copo.className = "copo-nieve";
    copo.textContent = tema.particulas[i % tema.particulas.length];
    copo.style.color = tema.coloresParticulas[i % tema.coloresParticulas.length];
    const tam = 11 + Math.random() * 11;
    const dur = 8 + Math.random() * 9;
    const delay = -Math.random() * dur;
    const vaiven = (Math.random() > 0.5 ? 1 : -1) * (10 + Math.random() * 24);
    copo.style.left = `${(Math.random() * 100).toFixed(1)}%`;
    copo.style.fontSize = `${tam.toFixed(1)}px`;
    copo.style.opacity = (0.42 + Math.random() * 0.48).toFixed(2);
    copo.style.animationDuration = `${dur.toFixed(1)}s`;
    copo.style.animationDelay = `${delay.toFixed(1)}s`;
    copo.style.setProperty("--vaiven", `${vaiven.toFixed(0)}px`);
    capa.appendChild(copo);
  }
  document.body.appendChild(capa);
}

const FEST_PREVIEW_ACENTO = {
  navidad:           { a1: "rgba(53,189,116,.24)",  a2: "rgba(232,59,78,.28)",  linea: "rgba(242,212,146,.55)", texto: "#f5d896" },
  anio_nuevo:        { a1: "rgba(246,223,157,.28)", a2: "rgba(220,230,245,.2)", linea: "rgba(246,223,157,.6)",  texto: "#f7e4a8" },
  reyes_magos:       { a1: "rgba(245,211,126,.28)", a2: "rgba(177,151,252,.22)", linea: "rgba(245,211,126,.55)", texto: "#f5d37e" },
  san_valentin:      { a1: "rgba(247,143,179,.28)", a2: "rgba(232,59,78,.26)",  linea: "rgba(247,143,179,.55)", texto: "#ffd3e2" },
  flores_marzo:      { a1: "rgba(255,212,59,.26)",  a2: "rgba(62,196,124,.2)",  linea: "rgba(255,216,77,.55)",  texto: "#ffe066" },
  flores_septiembre: { a1: "rgba(255,207,64,.28)",  a2: "rgba(245,159,0,.22)",  linea: "rgba(255,207,64,.55)",  texto: "#ffd966" },
  dia_madre:         { a1: "rgba(247,143,179,.26)", a2: "rgba(227,201,150,.24)", linea: "rgba(249,200,223,.55)", texto: "#fad0e4" },
  dia_padre:         { a1: "rgba(227,201,150,.26)", a2: "rgba(158,197,255,.2)", linea: "rgba(227,201,150,.58)", texto: "#f0d7a0" },
  dia_nino:          { a1: "rgba(255,224,102,.26)", a2: "rgba(46,196,182,.22)", linea: "rgba(255,224,102,.55)", texto: "#ffe37a" },
};

function renderPreviewFestividad(f) {
  const ac = FEST_PREVIEW_ACENTO[f.id] || { a1: "transparent", a2: "transparent", linea: "#7a2433", texto: "#e3c996" };
  const latHtml = [0, 1, 2].map(i => {
    const col = f.muestra[i % f.muestra.length];
    return f.id === "navidad"
      ? `<span class="fest-pv-bombillo" style="background:${col};box-shadow:0 0 6px ${col};"></span>`
      : svgAdornoLateral(f.id, col, i);
  }).join("");
  return `<div class="fest-preview" aria-hidden="true" style="--pv-acento:${ac.a1};--pv-acento2:${ac.a2};--pv-linea:${ac.linea};--pv-texto:${ac.texto};">
    <div class="fest-pv-top">
      <span class="fest-pv-marca"><span class="fest-pv-ico">${f.logoSvg}</span>Louze</span>
      <span class="fest-pv-pill"></span>
    </div>
    <div class="fest-pv-cinta">${esc(f.cinta || f.nombre)}</div>
    <div class="fest-pv-cuerpo">
      <div class="fest-pv-lat izq">${latHtml}</div>
      <div class="fest-pv-hero">
        <div class="fest-pv-lineas"><span></span><span></span></div>
        <div class="fest-pv-foto"></div>
      </div>
      <div class="fest-pv-lat der">${latHtml}</div>
    </div>
  </div>`;
}

function renderAdminFestividades() {
  const cont = $("#listaFestividades");
  if (!cont) return;
  const modo = modoFestividad();
  const actual = festividadActiva();
  const temaActual = FESTIVIDADES.find(f => f.id === actual);
  const txt = $("#festEstadoTexto");
  if (txt) {
    if (modo === "auto") {
      txt.textContent = temaActual
        ? `Modo automático por calendario activo · Hoy corresponde: ${temaActual.nombre}. Puedes desactivarlo o elegir otra temática manualmente cuando quieras.`
        : "Modo automático por calendario activo · Hoy no hay festividad en el calendario, así que la tienda se muestra en modo normal.";
    } else if (temaActual) {
      txt.textContent = `Temática fija manual: ${temaActual.nombre}. Puedes volver al modo automático o desactivarla cuando quieras.`;
    } else {
      txt.textContent = "Festividades desactivadas (Modo normal). Puedes activar el modo automático por calendario o elegir una temática abajo.";
    }
  }
  const btnAuto = $("#btnAutoFestividad");
  if (btnAuto) {
    btnAuto.disabled = modo === "auto";
    btnAuto.textContent = modo === "auto" ? "✓ Modo automático activo" : "Activar modo automático";
  }
  const btnOff = $("#btnDesactivarFestividad");
  if (btnOff) btnOff.disabled = modo === "ninguna";

  cont.innerHTML = FESTIVIDADES.map(f => {
    const on = f.id === actual;
    const etiquetaBadge = on ? (modo === "auto" ? "Activa (Auto)" : "Activa") : "";
    return `<article class="fest-card ${on ? "activa" : ""}">
      <div style="display:grid;gap:8px;">
        ${renderPreviewFestividad(f)}
        <div class="fest-card-top">
          <div>
            <h4>${esc(f.nombre)}</h4>
            <span class="fest-fecha">${esc(f.fecha)}</span>
          </div>
          ${etiquetaBadge ? `<span class="fest-badge">${etiquetaBadge}</span>` : ""}
        </div>
        <p class="fest-desc">${esc(f.desc)}</p>
      </div>
      <div style="display:grid;gap:10px;">
        <div class="fest-swatches">${f.muestra.map(c => `<span style="background:${c};"></span>`).join("")}</div>
        <button type="button" class="${on ? "btn-sec" : "btn"}" data-festividad="${on ? "ninguna" : f.id}">
          ${on ? "Desactivar" : "Activar manualmente"}
        </button>
      </div>
    </article>`;
  }).join("");
}

async function seleccionarFestividad(nuevaClave) {
  datos.tienda.festividad = nuevaClave;
  guardarDatos();
  aplicarFestividad(festividadActiva());
  renderAdminFestividades();
  const tema = FESTIVIDADES.find(f => f.id === festividadActiva());
  try {
    if (typeof guardarTiendaNube === "function") await guardarTiendaNube(datos.tienda);
    if (nuevaClave === "auto") {
      aviso(tema ? `Modo automático activado (hoy: ${tema.nombre})` : "Modo automático por calendario activado");
    } else {
      aviso(tema ? `Temática "${tema.nombre}" activada en la tienda` : "Festividad desactivada (Modo normal)");
    }
  } catch {
    aviso("Guardado en este dispositivo. Revisa tu conexión para subirlo a la nube.");
  }
}

$("#listaFestividades")?.addEventListener("click", e => {
  const b = e.target.closest("[data-festividad]");
  if (b) seleccionarFestividad(b.dataset.festividad);
});

$("#btnAutoFestividad")?.addEventListener("click", () => seleccionarFestividad("auto"));
$("#btnDesactivarFestividad")?.addEventListener("click", () => seleccionarFestividad("ninguna"));

function aplicarDisenoPersonalizado(dis = datos?.diseno) {
  const root = document.documentElement;
  const vars = ["fondo", "superficie", "hundido", "borde", "oro", "crema", "texto2"];
  vars.forEach(v => root.style.removeProperty(`--${v}`));
  root.style.removeProperty("--sin-foto");
  const prevStyle = document.getElementById("louzeDisenoExtra");
  if (prevStyle) prevStyle.remove();

  if (!dis || typeof dis !== "object") return;
  const esHex = v => typeof v === "string" && /^#[0-9a-f]{3,8}$/i.test(v.trim());
  vars.forEach(v => {
    if (esHex(dis[v])) root.style.setProperty(`--${v}`, dis[v].trim());
  });
  if (esHex(dis.superficie) && esHex(dis.hundido)) {
    root.style.setProperty("--sin-foto", `radial-gradient(circle at 50% 35%, ${dis.superficie.trim()} 0%, ${dis.hundido.trim()} 80%)`);
  }
  const rad = Number(dis.radioTarjetas);
  if (Number.isFinite(rad) && rad >= 4 && rad <= 32) {
    const st = document.createElement("style");
    st.id = "louzeDisenoExtra";
    st.textContent = `.card, .lateral-bloque, .hero-track, .caja { border-radius: ${Math.round(rad)}px; }`;
    document.head.appendChild(st);
  }
}

window.addEventListener("hashchange", mostrarVista);
inicializarMenuMovil();
aplicarTextosDispositivo();
mostrarVista();
inicializarGuiaBienvenida();
aplicarFestividad();
aplicarDisenoPersonalizado();

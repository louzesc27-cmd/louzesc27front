// ==========================================================================
// LOUZE - SERVICIOS EN LA NUBE (Firebase Auth, Firestore, Storage)
// ==========================================================================

// ---------- Pedidos guardados en la nube (Firebase) ----------
// Cada pedido queda guardado: la clienta lo ve en "Mis pedidos" (sin cuenta ni correo) y Louze en su panel.
// Esta configuración no es secreta; lo que protege los pedidos son las reglas publicadas en Firebase.
const FIREBASE = {
  apiKey: "AIzaSyCLYxmqSK4q3Y_cgdH5YYPKTKf4iWUbTp0",
  authDomain: "louze-433f1.firebaseapp.com",
  projectId: "louze-433f1",
  storageBucket: "louze-433f1.firebasestorage.app",
  messagingSenderId: "1040523037361",
  appId: "1:1040523037361:web:c7768400b0f791d1e27090",
};
const CORREO_DUENA = "louzesc27@gmail.com";   // el panel solo pide el código; el correo va fijo
const SDK_FIREBASE = "https://www.gstatic.com/firebasejs/13.1.0/";

const ESTADOS = {
  nuevo:      { nombre: "Recibido",   nota: "Recibimos tu pedido. Te confirmamos por WhatsApp." },
  confirmado: { nombre: "Confirmado", nota: "Tu pedido está confirmado." },
  pagado:     { nombre: "Pagado",     nota: "Recibimos tu pago." },
  camino:     { nombre: "En camino",  nota: "Tu pedido va en camino.",
                retiro: "Listo para retirar", notaRetiro: "Tu pedido te espera en el punto de encuentro." },
  entregado:  { nombre: "Entregado",  nota: "Entregado. ¡Gracias por tu compra!" },
  cancelado:  { nombre: "Cancelado",  nota: "Este pedido fue cancelado." },
};
const claveEstado = p => ESTADOS[p.estado] ? p.estado : "nuevo";
const esRetiro = p => p.entrega?.tipo === "retiro";
function nombreEstado(p, clave = claveEstado(p)) {
  const e = ESTADOS[clave];
  return esRetiro(p) && e.retiro ? e.retiro : e.nombre;
}

const conTiempo = (promesa, ms) => Promise.race([promesa, new Promise((_, mal) =>
  setTimeout(() => mal(Object.assign(new Error("Sin respuesta"), { code: "tiempo" })), ms))]);

// Carga Firebase solo cuando hace falta. Si no hay internet, la tienda sigue funcionando por WhatsApp.
let nubeCargando = null;
function nube() {
  if (!nubeCargando) {
    nubeCargando = Promise.all(["app", "auth", "firestore", "storage"].map(m => import(`${SDK_FIREBASE}firebase-${m}.js`)))
      .then(async ([A, Au, F, S]) => {
        const app = A.getApps()[0] || A.initializeApp(FIREBASE);
        const auth = Au.getAuth(app);
        await auth.authStateReady();   // recupera la sesión guardada en este teléfono
        return { A, Au, F, S, auth, db: F.getFirestore(app), storage: S.getStorage(app), app };
      });
    nubeCargando.catch(() => { nubeCargando = null; });   // se reintenta la próxima vez
  }
  return conTiempo(nubeCargando, 20000);
}
const esDuena = u => !!u && u.email === CORREO_DUENA;

// Fotos de la clienta dentro del pedido: si pesan mucho se achican; si aun así no caben, van solo por WhatsApp
const MAX_PESO_FOTOS = 700000;   // caracteres; cada pedido en Firebase admite hasta 1 MB
function recomprimir(src, lado, calidad) {
  return new Promise(ok => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, lado / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      const g = c.getContext("2d");
      g.fillStyle = "#fff";
      g.fillRect(0, 0, c.width, c.height);
      g.drawImage(img, 0, 0, c.width, c.height);
      ok(c.toDataURL("image/jpeg", calidad));
    };
    img.onerror = () => ok(src);
    img.src = src;
  });
}
async function fotosQueCaben(grupos) {   // una lista de fotos por cada producto con fotos
  const peso = gs => gs.flat().reduce((s, f) => s + f.length, 0);
  if (peso(grupos) <= MAX_PESO_FOTOS) return grupos;
  for (const [lado, calidad] of [[1100, 0.82], [900, 0.78], [720, 0.72], [540, 0.65]]) {
    const menores = await Promise.all(grupos.map(g => Promise.all(g.map(f => recomprimir(f, lado, calidad)))));
    if (peso(menores) <= MAX_PESO_FOTOS) return menores;
  }
  return null;
}

// Obtiene el siguiente número correlativo de factura en Firestore (FAC-0001, FAC-0002…)
async function obtenerSiguienteFactura(F, db) {
  try {
    const refCorr = F.doc(db, "contabilidad", "correlativo");
    const siguiente = await conTiempo(F.runTransaction(db, async tx => {
      const snap = await tx.get(refCorr);
      const actual = snap.exists() && Number.isFinite(+snap.data().ultimo) ? +snap.data().ultimo : 0;
      const nuevo = actual + 1;
      tx.set(refCorr, { ultimo: nuevo, actualizado: F.serverTimestamp() }, { merge: true });
      return nuevo;
    }), 12000);
    return siguiente;
  } catch (e) {
    if (String(e?.code || "").includes("permission") && typeof contabilidadPermisoFaltante !== "undefined") {
      contabilidadPermisoFaltante = true;
    }
    return null;
  }
}

// Ajusta el stock de los productos de un pedido en transacción atómica sobre catalogo/productos
// (signo = -1 para descontar, +1 para devolver). Devuelve { ok, ajustes } con las unidades realmente descontadas/repuestas.
async function ajustarStockPorItems(items, signo = -1) {
  if (!Array.isArray(items) || !items.length) return { ok: false, ajustes: [] };
  const norm = s => String(s || "").toLowerCase().trim();
  const buscarEnLista = (lista, it) => {
    const nomIt = norm(it.nombre);
    if (it.id != null) {
      const porId = lista.find(x => String(x.id) === String(it.id));
      if (porId && (!nomIt || norm(porId.nombre) === nomIt)) return porId;
    }
    return nomIt ? lista.find(x => norm(x.nombre) === nomIt) : null;
  };

  try {
    const { F, db } = await nube();
    const docRef = F.doc(db, "catalogo", "productos");
    let listaFinal = null;
    const ajustes = [];

    const aplicado = await conTiempo(F.runTransaction(db, async tx => {
      const snap = await tx.get(docRef);
      if (!snap.exists() || !Array.isArray(snap.data()?.lista)) return false;
      const lista = snap.data().lista.map(p => ({ ...p }));
      let cambio = false;
      ajustes.length = 0;

      items.forEach(it => {
        const p = buscarEnLista(lista, it);
        if (!p) return;
        const cant = Math.max(0, Math.floor(Number(it.cant) || 0));
        if (cant <= 0) return;
        const actual = Math.max(0, Number(p.stock) || 0);
        if (signo < 0) {
          const descontado = Math.min(actual, cant);
          if (descontado <= 0) return;
          p.stock = actual - descontado;
          ajustes.push({ id: p.id, nombre: p.nombre, cant: descontado });
          cambio = true;
        } else {
          p.stock = actual + cant;
          ajustes.push({ id: p.id, nombre: p.nombre, cant });
          cambio = true;
        }
      });

      if (!cambio) return false;
      tx.set(docRef, { lista, actualizado: F.serverTimestamp() }, { merge: true });
      listaFinal = lista;
      return true;
    }), 20000);

    if (aplicado && Array.isArray(listaFinal)) {
      const costosPrevios = new Map((datos.productos || []).map(p => [String(p.id), p.costo]));
      datos.productos = listaFinal.map(p => (costosPrevios.get(String(p.id)) > 0 ? { ...p, costo: costosPrevios.get(String(p.id)) } : p));
      localStorage.setItem(CLAVE_CACHE_TIEMPO, String(Date.now()));
      guardarDatos();
      if (typeof renderCatalogo === "function") renderCatalogo();
      if (typeof renderHero === "function") renderHero();
      if (typeof renderRielesInicio === "function") renderRielesInicio();
      if (typeof renderAdminProductos === "function" && $("#panelAdmin") && !$("#panelAdmin").hidden) {
        renderAdminProductos();
      }
      return { ok: true, ajustes };
    }
    return { ok: false, ajustes: [] };
  } catch {
    return { ok: false, ajustes: [] };
  }
}

// Aplica reservas pendientes de clientes sobre una lista de productos sin mutar el arreglo original
function aplicarReservasStock(listaBase, reservas) {
  if (!Array.isArray(listaBase)) return [];
  if (!Array.isArray(reservas) || !reservas.length) return listaBase.map(p => ({ ...p }));
  const norm = s => String(s || "").toLowerCase().trim();
  const resultado = listaBase.map(p => ({ ...p }));
  reservas.forEach(r => {
    const items = Array.isArray(r?.items) ? r.items : [];
    items.forEach(it => {
      const cant = Math.max(0, Math.floor(Number(it?.cant) || 0));
      if (cant <= 0) return;
      const nomIt = norm(it?.nombre);
      let prodObj = null;
      if (it?.id != null) {
        const porId = resultado.find(x => String(x.id) === String(it.id));
        if (porId && (!nomIt || norm(porId.nombre) === nomIt)) prodObj = porId;
      }
      if (!prodObj && nomIt) prodObj = resultado.find(x => norm(x.nombre) === nomIt);
      if (prodObj) prodObj.stock = Math.max(0, (Number(prodObj.stock) || 0) - cant);
    });
  });
  return resultado;
}

// Lee reservas temporales de stock hechas por clientas (0 si no hay o si faltan reglas)
async function leerReservasStock(F, db) {
  try {
    const snap = await conTiempo(F.getDocs(F.collection(db, "reservas_stock")), 10000);
    return snap.docs.map(d => ({ id: d.id, ...(d.data() || {}) }));
  } catch {
    return [];
  }
}

// Descuenta stock localmente de inmediato en la vista actual tras comprar (aunque las reglas bloqueen catalogo/productos)
function descontarStockLocal(items) {
  if (!Array.isArray(items) || !items.length || !Array.isArray(datos.productos)) return;
  datos.productos = aplicarReservasStock(datos.productos, [{ items }]);
  guardarDatos();
  if (typeof renderCatalogo === "function") renderCatalogo();
  if (typeof renderHero === "function") renderHero();
  if (typeof renderRielesInicio === "function") renderRielesInicio();
}

// Cuando la dueña abre el panel, consolida reservas y pedidos nuevos pendientes en catalogo/productos
let reconciliandoStock = false;
async function reconciliarStockPendiente(pedidos) {
  if (reconciliandoStock || !Array.isArray(pedidos)) return;
  reconciliandoStock = true;
  try {
    const { F, auth, db } = await nube();
    if (!esDuena(auth.currentUser)) return;
    const reservas = await leerReservasStock(F, db);
    const reservasPorId = new Map(reservas.map(r => [r.id, r]));
    const pedidosPorId = new Map(pedidos.map(p => [p.id, p]));

    // 1. Pedidos no cancelados que aún tienen stockDescontado === false o una reserva activa
    const pendientes = pedidos.filter(p =>
      claveEstado(p) !== "cancelado" && !p.stockDescontado && (reservasPorId.has(p.id) || p.stockDescontado === false)
    );
    for (const p of pendientes) {
      const items = itemsDe(p);
      if (items.length) {
        const res = await ajustarStockPorItems(items, -1);
        try {
          await conTiempo(F.updateDoc(F.doc(db, "pedidos", p.id), {
            stockDescontado: true,
            stockDescontadoDetalle: res.ajustes || [],
            actualizado: F.serverTimestamp(),
          }), 15000);
        } catch {}
      }
      if (reservasPorId.has(p.id)) {
        try { await F.deleteDoc(F.doc(db, "reservas_stock", p.id)); } catch {}
        reservasPorId.delete(p.id);
      }
    }

    // 2. Limpiar reservas huérfanas (de pedidos ya descontados, cancelados o borrados)
    for (const [idReserva] of reservasPorId) {
      const ped = pedidosPorId.get(idReserva);
      if (!ped || ped.stockDescontado || claveEstado(ped) === "cancelado") {
        try { await F.deleteDoc(F.doc(db, "reservas_stock", idReserva)); } catch {}
      }
    }
  } catch {
    // Silencioso: se reintenta en la siguiente actualización de pedidos
  } finally {
    reconciliandoStock = false;
  }
}

// Guarda el pedido del carrito y arma el mensaje de WhatsApp ya con su número y factura correlativa
async function registrarPedido() {
  const { Au, F, auth, db } = await nube();
  if (!auth.currentUser) await conTiempo(Au.signInAnonymously(auth), 20000);   // la clienta no necesita cuenta
  const ref = F.doc(F.collection(db, "pedidos"));
  const facturaNumero = await obtenerSiguienteFactura(F, db);
  const factura = facturaNumero && typeof formatearNumeroFactura === "function"
    ? formatearNumeroFactura(facturaNumero)
    : null;
  const numero = factura || ref.id.slice(0, 6).toUpperCase();
  const conFotos = carrito.filter(l => l.fotos);
  const fotos = conFotos.length ? await fotosQueCaben(conFotos.map(l => l.fotos)) : [];
  const fotosGuardadas = conFotos.length > 0 && !!fotos;
  const { subtotal, subtotalUsd, zona, total, totalUsd } = totales();
  const pago = pagoElegido();
  const tasaAplicada = pago.moneda === "USD" ? (datos.tasas?.usd || 0) : pago.moneda === "Bs" ? (datos.tasas?.bs || 0) : 1;
  const montoConvertido = pago.moneda === "COP"
    ? total
    : tasaAplicada > 0 ? +(total / tasaAplicada).toFixed(2) : 0;
  const montoConvertidoTexto = pago.moneda !== "COP" && typeof convertir === "function" ? (convertir(total, pago.moneda) || "") : "";
  const tasaTexto = pago.moneda === "USD" && tasaAplicada > 0
    ? `1 USD = ${tasaAplicada.toLocaleString("es-CO")} COP`
    : pago.moneda === "Bs" && tasaAplicada > 0
      ? `${tasaAplicada} COP/Bs`
      : "";

  let k = 0;
  const itemsPedido = carrito.map(l => {
    const p = prod(l.id);
    return {
      id: p.id,
      nombre: p.nombre,
      ...(l.variante ? { variante: l.variante } : {}),
      cant: l.cant,
      precio: p.precio,
      precioUsd: typeof precioUsdDe === "function" ? precioUsdDe(p) : Number(p.precioUsd || 0),
      fotos: l.fotos && fotosGuardadas ? fotos[k++] : [],
    };
  });

  const pedido = {
    numero,
    ...(facturaNumero ? { facturaNumero, factura } : {}),
    uid: auth.currentUser.uid,
    estado: "nuevo",
    creado: F.serverTimestamp(),
    cliente: { nombre: $("#nombre").value.trim(), telefono: $("#telefono").value.trim() },
    items: itemsPedido,
    subtotal,
    subtotalUsd,
    total,
    totalUsd,
    envioAconvenir: zona.precio === null,
    entrega: zona.retiro
      ? { tipo: "retiro", lugar: datos.tienda.puntoRetiro }
      : { tipo: "delivery", zona: zona.nombre, precio: zona.precio,
          ubicacion: $("#ubicacion").value.trim(), referencia: $("#direccion").value.trim() },
    cuando: textoCuando(zona),
    pago: {
      metodo: pago.nombre,
      moneda: pago.moneda,
      referencia: $("#referencia").value.trim(),
      ...(pago.moneda !== "COP" ? { tasaAplicada, tasaTexto, montoConvertido, montoConvertidoTexto } : {}),
    },
    stockDescontado: false,
    fotosPendientes: conFotos.length > 0 && !fotosGuardadas,
    mensaje: mensajePedido({ numero, fotosGuardadas }),
  };
  await conTiempo(F.setDoc(ref, pedido), 25000);

  // Intentar descontar stock automáticamente en catalogo/productos (si es la dueña)
  // Si es una clienta, registra la reserva en reservas_stock para que todas las visitas vean el stock descontado al instante
  const stockSync = await ajustarStockPorItems(itemsPedido, -1);
  if (stockSync.ok && stockSync.ajustes.length) {
    pedido.stockDescontado = true;
    pedido.stockDescontadoDetalle = stockSync.ajustes;
    try { await F.updateDoc(ref, { stockDescontado: true, stockDescontadoDetalle: stockSync.ajustes }); } catch {}
  } else {
    const itemsReserva = itemsPedido.map(i => ({ id: i.id, nombre: i.nombre, cant: i.cant }));
    try {
      await conTiempo(F.setDoc(F.doc(db, "reservas_stock", ref.id), {
        pedidoId: ref.id,
        items: itemsReserva,
        creado: F.serverTimestamp(),
      }), 10000);
    } catch {}
    descontarStockLocal(itemsReserva);
  }

  return { numero, factura: factura || numero, fotosGuardadas, mensaje: pedido.mensaje, pedido: { id: ref.id, creadoMs: Date.now(), ...pedido } };
}

// Lo que viene de la nube se muestra con cuidado: lo escribió una clienta
const txt = v => esc(v == null ? "" : v);
const num = v => Number.isFinite(+v) ? +v : 0;
const fotoValida = f => typeof f === "string" && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(f);
const enlaceSeguro = u => typeof u === "string" && /^https:\/\/[^\s"'<>]+$/i.test(u) ? u : "";
const itemsDe = p => Array.isArray(p.items) ? p.items.filter(i => i && typeof i === "object") : [];
const numeroDe = p => String(p.numero || p.id.slice(0, 6)).replace(/[^a-z0-9]/gi, "").toUpperCase();
const msDe = p => typeof p.creado?.toMillis === "function" ? p.creado.toMillis() : Date.now();
const fechaPedido = p => new Date(msDe(p)).toLocaleString("es-VE",
  { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
const docsDe = snap => snap.docs.map(d => ({ id: d.id, ...d.data({ serverTimestamps: "estimate" }) }));

// Número de la clienta para abrir su chat (Venezuela 0414…, Colombia 310…)
function telefonoWsp(t) {
  const d = String(t || "").replace(/\D/g, "");
  if (/^0\d{10}$/.test(d)) return "58" + d.slice(1);
  if (/^4\d{9}$/.test(d)) return "58" + d;
  if (/^3\d{9}$/.test(d)) return "57" + d;
  return d.length >= 11 ? d : "";
}

// ---------- Mis pedidos (la clienta) ----------
let cortarMisPedidos = null, turnoMisPedidos = 0;
function cerrarMisPedidos() {
  turnoMisPedidos++;
  if (cortarMisPedidos) cortarMisPedidos();
  cortarMisPedidos = null;
}
async function abrirMisPedidos() {
  cerrarMisPedidos();
  const turno = turnoMisPedidos;
  $("#listaMisPedidos").innerHTML = `<p class="vacio">Cargando tus pedidos…</p>`;
  try {
    const { F, auth, db } = await nube();
    if (turno !== turnoMisPedidos) return;
    const u = auth.currentUser;
    if (!u) return pintarMisPedidos([]);   // nunca ha pedido desde este teléfono
    cortarMisPedidos = F.onSnapshot(F.query(F.collection(db, "pedidos"), F.where("uid", "==", u.uid)),
      snap => pintarMisPedidos(docsDe(snap)), errorMisPedidos);
  } catch (e) {
    if (turno === turnoMisPedidos) errorMisPedidos();
  }
}
function errorMisPedidos() {
  $("#listaMisPedidos").innerHTML = `<p class="vacio">No se pudieron cargar tus pedidos. Revisa tu conexión.</p>
    <button class="btn-sec" id="reintentarMisPedidos">Intentar de nuevo</button>`;
}
let misPedidosCache = [];
function pintarMisPedidos(lista) {
  lista.sort((a, b) => msDe(b) - msDe(a));
  misPedidosCache = lista;
  $("#listaMisPedidos").innerHTML = lista.map(p => {
    const e = ESTADOS[claveEstado(p)];
    const cod = typeof facturaDe === "function" ? facturaDe(p) : `N° ${numeroDe(p)}`;
    const consulta = `¡Hola ${datos.tienda.nombre}! Te escribo por mi pedido ${cod}.`;
    return `<article class="pedido">
      <div class="pedido-top"><strong>${esc(cod)}</strong><span class="estado ${claveEstado(p)}">${esc(nombreEstado(p))}</span></div>
      <small>Pedido el ${esc(fechaPedido(p))}</small>
      <p class="nota-estado">${esc(esRetiro(p) && e.notaRetiro ? e.notaRetiro : e.nota)}</p>
      <ul>${itemsDe(p).map(i => `<li>${num(i.cant)} × ${txt(i.nombre)}${i.variante ? ` (${txt(i.variante)})` : ""}</li>`).join("")}</ul>
      <p class="total-pedido">Total: ${dinero(num(p.total))}${p.envioAconvenir ? " + delivery" : ""}</p>
      <p class="detalle">${esRetiro(p) ? "Punto de encuentro" : `Delivery a ${txt(p.entrega?.zona)}`}: ${txt(p.cuando)}</p>
      <div class="acciones" style="margin-top:6px">
        <button type="button" class="btn-sec" data-mi-factura="${esc(p.id)}">Recibo de pago</button>
        <a class="btn-sec" href="https://wa.me/${datos.tienda.whatsapp}?text=${encodeURIComponent(consulta)}" target="_blank" rel="noopener">WhatsApp</a>
      </div>
    </article>`;
  }).join("") || `<p class="vacio">Aún no has hecho pedidos desde ${typeof textoDispositivo === "function" ? textoDispositivo().este : "este dispositivo"}.</p>
    <a class="btn" href="#tienda">Ir a la tienda</a>`;
}
$("#listaMisPedidos").addEventListener("click", e => {
  if (e.target.id === "reintentarMisPedidos") return abrirMisPedidos();
  const btnFac = e.target.closest("[data-mi-factura]");
  if (btnFac && typeof abrirModalFactura === "function") {
    const p = misPedidosCache.find(x => x.id === btnFac.dataset.miFactura);
    if (p) abrirModalFactura(p);
  }
});



// ---------- Catálogo y Productos en la Nube (1 sola lectura en Firestore con Caché Local) ----------

// Tiempo de caché local del catálogo (1 minuto para que el stock y agotados se reflejen rápido)
const CACHE_CATALOGO_MS = 60 * 1000;
const CLAVE_CACHE_TIEMPO = "louze-catalogo-sync-time";

// 1 Sola lectura por visitante (más reservas activas para reflejar agotados al instante):
async function cargarProductosNube(forzar = false) {
  try {
    const ahora = Date.now();
    const ultimaLectura = +(localStorage.getItem(CLAVE_CACHE_TIEMPO) || 0);

    // Ahorro de lecturas: si los datos tienen menos de 1 minuto y no se fuerza, usa caché
    if (!forzar && datos.productos && datos.productos.length > 0 && (ahora - ultimaLectura < CACHE_CATALOGO_MS)) {
      return datos.productos;
    }

    const { F, auth, db } = await nube();
    const docRef = F.doc(db, "catalogo", "productos");
    const snap = await F.getDoc(docRef);
    if (snap.exists()) {
      const data = snap.data();
      if (Array.isArray(data.lista) && data.lista.length > 0) {
        let listaFinal = data.lista;
        if (!esDuena(auth.currentUser)) {
          const reservas = await leerReservasStock(F, db);
          if (reservas.length) listaFinal = aplicarReservasStock(data.lista, reservas);
        }
        datos.productos = listaFinal;
        localStorage.setItem(CLAVE_CACHE_TIEMPO, String(ahora));
        guardarDatos(); // Guardar en caché local
        if (typeof renderCatalogo === "function") renderCatalogo();
        if (typeof renderChips === "function") renderChips();
        if (typeof renderHero === "function") renderHero();
        if (typeof renderRielesInicio === "function") renderRielesInicio();
        if ($("#panelAdmin") && !$("#panelAdmin").hidden && typeof renderAdminProductos === "function") {
          renderAdminProductos();
        }
        return listaFinal;
      }
    }
  } catch (e) {
    console.warn("Aviso: Usando productos locales (Firebase aún no conectado o sin conexión):", e);
  }
  return null;
}

// Guarda la lista completa de productos en el documento maestro 'catalogo/productos' (sin exponer costos internos)
// Los costos internos se guardan por separado en 'contabilidad/costos' (solo accesible para la dueña).
async function guardarProductosNube(lista = datos.productos) {
  const { F, auth, db } = await nube();
  const docRef = F.doc(db, "catalogo", "productos");
  const listaPublica = (lista || []).map(({ costo, ...pub }) => pub);
  await conTiempo(F.setDoc(docRef, {
    lista: listaPublica,
    actualizado: F.serverTimestamp()
  }), 25000);
  localStorage.setItem(CLAVE_CACHE_TIEMPO, String(Date.now()));

  if (auth.currentUser?.email === CORREO_DUENA) {
    const mapa = {};
    (lista || []).forEach(p => {
      if (Number(p.costo) > 0) mapa[String(p.id)] = Number(p.costo);
    });
    try {
      await conTiempo(F.setDoc(F.doc(db, "contabilidad", "costos"), {
        mapa,
        actualizado: F.serverTimestamp()
      }, { merge: true }), 15000);
    } catch (e) {
      if (String(e?.code || "").includes("permission") && typeof contabilidadPermisoFaltante !== "undefined") {
        contabilidadPermisoFaltante = true;
      }
    }
  }
  return true;
}

// Carga los costos internos de productos desde 'contabilidad/costos' (solo en sesión de la dueña)
async function cargarCostosNube() {
  try {
    const { F, auth, db } = await nube();
    if (auth.currentUser?.email !== CORREO_DUENA) return null;
    const snap = await conTiempo(F.getDoc(F.doc(db, "contabilidad", "costos")), 12000);
    if (snap.exists()) {
      const d = snap.data() || {};
      if (d.mapa) {
        (datos.productos || []).forEach(p => {
          const c = Number(d.mapa[String(p.id)]);
          if (Number.isFinite(c) && c > 0) p.costo = c;
        });
        guardarDatos();
      }
      if (Array.isArray(d.gastos) && typeof establecerGastosOperativos === "function") {
        establecerGastosOperativos(d.gastos, false);
      }
      if (typeof renderAdminProductos === "function" && $("#panelAdmin") && !$("#panelAdmin").hidden) {
        renderAdminProductos();
      }
      if (typeof renderEstadisticas === "function") renderEstadisticas();
      return d.mapa || {};
    }
  } catch (e) {
    if (String(e?.code || "").includes("permission") && typeof contabilidadPermisoFaltante !== "undefined") {
      contabilidadPermisoFaltante = true;
    }
  }
  return null;
}

// ---------- Zonas de Delivery en la Nube (1 sola lectura en Firestore con Caché Local) ----------
const CLAVE_CACHE_ZONAS_TIEMPO = "louze-zonas-sync-time";

// 1 Sola lectura por visitante (o 0 si está en caché local de 15 min):
async function cargarZonasNube(forzar = false) {
  try {
    const ahora = Date.now();
    const ultimaLectura = +(localStorage.getItem(CLAVE_CACHE_ZONAS_TIEMPO) || 0);

    if (!forzar && datos.zonas && datos.zonas.length > 0 && (ahora - ultimaLectura < CACHE_CATALOGO_MS)) {
      return datos.zonas;
    }

    const { F, db } = await nube();
    const docRef = F.doc(db, "delivery", "zonas");
    const snap = await F.getDoc(docRef);
    if (snap.exists()) {
      const data = snap.data();
      if (Array.isArray(data.lista) && data.lista.length > 0) {
        datos.zonas = data.lista;
        localStorage.setItem(CLAVE_CACHE_ZONAS_TIEMPO, String(ahora));
        guardarDatos();
        if (typeof renderOpcionesPedido === "function") renderOpcionesPedido();
        if ($("#panelAdmin") && !$("#panelAdmin").hidden && typeof renderAdminZonas === "function") {
          renderAdminZonas();
        }
        return data.lista;
      }
    }
  } catch (e) {
    console.warn("Aviso: Usando zonas locales (Firebase aún no conectado o sin conexión):", e);
  }
  return null;
}

// Guarda la lista de zonas en Firestore en 'delivery/zonas'
async function guardarZonasNube(lista = datos.zonas) {
  try {
    const { F, db } = await nube();
    const docRef = F.doc(db, "delivery", "zonas");
    await conTiempo(F.setDoc(docRef, {
      lista: lista,
      actualizado: F.serverTimestamp()
    }), 25000);
    localStorage.setItem(CLAVE_CACHE_ZONAS_TIEMPO, String(Date.now()));
    return true;
  } catch (e) {
    console.error("Error al guardar zonas en Firebase:", e);
    return false;
  }
}

// ---------- Tasas de Cambio en la Nube (1 sola lectura en Firestore con Caché Local) ----------
const CLAVE_CACHE_TASAS_TIEMPO = "louze-tasas-sync-time";

// 1 Sola lectura por visitante (o 0 si está en caché local de 15 min):
async function cargarTasasNube(forzar = false) {
  try {
    const ahora = Date.now();
    const ultimaLectura = +(localStorage.getItem(CLAVE_CACHE_TASAS_TIEMPO) || 0);

    if (!forzar && datos.tasas && (ahora - ultimaLectura < CACHE_CATALOGO_MS)) {
      return datos.tasas;
    }

    const { F, db } = await nube();
    const docRef = F.doc(db, "tasacambio", "tasas");
    const snap = await F.getDoc(docRef);
    if (snap.exists()) {
      const data = snap.data();
      if (data) {
        datos.tasas = {
          usd: data.usd !== undefined ? data.usd : datos.tasas.usd,
          bs: data.bs !== undefined ? data.bs : datos.tasas.bs,
        };
        localStorage.setItem(CLAVE_CACHE_TASAS_TIEMPO, String(ahora));
        guardarDatos();
        if (typeof renderTodo === "function") renderTodo();
        if ($("#panelAdmin") && !$("#panelAdmin").hidden && typeof renderAdminPagos === "function") {
          renderAdminPagos();
        }
        return datos.tasas;
      }
    }
  } catch (e) {
    console.warn("Aviso: Usando tasas locales (Firebase aún no conectado o sin conexión):", e);
  }
  return null;
}

// Guarda las tasas de cambio en Firestore en 'tasacambio/tasas' (y 'Tasacambio/Tasas')
async function guardarTasasNube(tasas = datos.tasas) {
  try {
    const { F, db } = await nube();
    const docData = {
      usd: tasas.usd,
      bs: tasas.bs,
      actualizado: F.serverTimestamp()
    };
    await conTiempo(F.setDoc(F.doc(db, "tasacambio", "tasas"), docData), 25000);
    localStorage.setItem(CLAVE_CACHE_TASAS_TIEMPO, String(Date.now()));
    return true;
  } catch (e) {
    console.error("Error al guardar tasas en Firebase:", e);
    return false;
  }
}

// ---------- Catálogos de Oro y Plata en la Nube (Colección OroyPlata en Firestore con Caché Local) ----------
const CLAVE_CACHE_OROYPLATA_TIEMPO = "louze-oroyplata-sync-time";

// 1 Sola lectura por visitante (o 0 si está en caché local de 15 min):
async function cargarCatalogosNube(forzar = false) {
  try {
    const ahora = Date.now();
    const ultimaLectura = +(localStorage.getItem(CLAVE_CACHE_OROYPLATA_TIEMPO) || 0);

    if (!forzar && datos.catalogos && datos.catalogos.length > 0 && (ahora - ultimaLectura < CACHE_CATALOGO_MS)) {
      return datos.catalogos;
    }

    const { F, db } = await nube();
    const docRef = F.doc(db, "OroyPlata", "catalogos");
    const snap = await F.getDoc(docRef);
    if (snap.exists()) {
      const data = snap.data();
      if (data) {
        if (Array.isArray(data.lista) && data.lista.length > 0) {
          datos.catalogos = data.lista;
        }
        if (typeof data.notaCatalogos === "string") {
          datos.notaCatalogos = data.notaCatalogos;
        }
        localStorage.setItem(CLAVE_CACHE_OROYPLATA_TIEMPO, String(ahora));
        guardarDatos();
        if (typeof renderCatalogos === "function") renderCatalogos();
        if ($("#panelAdmin") && !$("#panelAdmin").hidden && typeof renderAdminCatalogos === "function") {
          renderAdminCatalogos();
        }
        return datos.catalogos;
      }
    }
  } catch (e) {
    console.warn("Aviso: Usando catálogos de Oro y Plata locales (Firebase aún no conectado o sin conexión):", e);
  }
  return null;
}

// Guarda los catálogos de Oro y Plata y su nota en Firestore en 'OroyPlata/catalogos'
async function guardarCatalogosNube(lista = datos.catalogos, notaCatalogos = datos.notaCatalogos) {
  const { F, db } = await nube();
  const docData = {
    lista: lista,
    notaCatalogos: notaCatalogos || "",
    actualizado: F.serverTimestamp()
  };
  await conTiempo(F.setDoc(F.doc(db, "OroyPlata", "catalogos"), docData), 25000);
  localStorage.setItem(CLAVE_CACHE_OROYPLATA_TIEMPO, String(Date.now()));
  return true;
}

// ---------- Datos de la Empresa / Tienda en la Nube (1 solo documento en Firestore con Caché Local) ----------
// Guarda en un solo documento ('empresa/datos') todos los datos editables de la tienda:
// nombre, whatsapp, instagram, tiktok, retiro, puntoRetiro, horarioRetiro (y también nosotros y pagos)
const CLAVE_CACHE_TIENDA_TIEMPO = "louze-tienda-sync-time";

// 1 Sola lectura por visitante (o 0 si está en caché local de 15 min):
async function cargarTiendaNube(forzar = false) {
  try {
    const ahora = Date.now();
    const ultimaLectura = +(localStorage.getItem(CLAVE_CACHE_TIENDA_TIEMPO) || 0);

    if (!forzar && datos.tienda && (ahora - ultimaLectura < CACHE_CATALOGO_MS)) {
      return datos.tienda;
    }

    const { F, db } = await nube();
    const docRef = F.doc(db, "empresa", "datos");
    const snap = await F.getDoc(docRef);
    if (snap.exists()) {
      const data = snap.data();
      if (data) {
        if (data.tienda && typeof data.tienda === "object") {
          datos.tienda = { ...datos.tienda, ...data.tienda };
        } else {
          // Compatibilidad si los campos están en la raíz del documento
          ["nombre", "whatsapp", "instagram", "tiktok", "retiro", "puntoRetiro", "mapaRetiro", "horarioRetiro", "festividad", "notaActiva", "notaEtiqueta", "notaTexto"].forEach(k => {
            if (data[k] !== undefined) datos.tienda[k] = data[k];
          });
        }
        if (data.festividad !== undefined && datos.tienda.festividad === undefined) {
          datos.tienda.festividad = data.festividad;
        }
        if (data.mapaRetiro && !datos.tienda.mapaRetiro) {
          datos.tienda.mapaRetiro = data.mapaRetiro;
        }
        if (Array.isArray(data.pagos) && data.pagos.length > 0) {
          datos.pagos = data.pagos;
        }
        if (data.nosotros && typeof data.nosotros === "object") {
          datos.nosotros = { ...datos.nosotros, ...data.nosotros };
        }
        if (Array.isArray(data.heroSlides) && data.heroSlides.length > 0) {
          datos.heroSlides = data.heroSlides;
        }
        if (data.estadisticasPublicas && typeof data.estadisticasPublicas === "object") {
          datos.estadisticasPublicas = data.estadisticasPublicas;
        }
        if (data.diseno !== undefined) {
          datos.diseno = data.diseno && typeof data.diseno === "object" ? data.diseno : null;
        }
        localStorage.setItem(CLAVE_CACHE_TIENDA_TIEMPO, String(ahora));
        guardarDatos();
        if (typeof renderTodo === "function") renderTodo();
        if (typeof aplicarFestividad === "function") aplicarFestividad();
        if (typeof aplicarDisenoPersonalizado === "function") aplicarDisenoPersonalizado();
        if ($("#panelAdmin") && !$("#panelAdmin").hidden) {
          if (typeof llenarConfig === "function") llenarConfig();
          if (typeof renderAdminPagos === "function") renderAdminPagos();
          if (typeof renderAdminNosotros === "function") renderAdminNosotros();
          if (typeof renderAdminHeroSlides === "function") renderAdminHeroSlides();
          if (typeof renderAdminFestividades === "function") renderAdminFestividades();
        }
        return datos.tienda;
      }
    }
  } catch (e) {
    console.warn("Aviso: Usando datos de empresa locales (Firebase aún no conectado o sin conexión):", e);
  }
  return null;
}

// Guarda todos los datos de la empresa/tienda en 1 solo documento en Firestore ('empresa/datos')
async function guardarTiendaNube(tienda = datos.tienda) {
  const { F, db } = await nube();
  const mapaUrl = tienda.mapaRetiro || "https://www.google.com/maps/place/7%C2%B047'45.0%22N+72%C2%B013'03.5%22W/@7.7952001,-72.2176128,18.5z/data=!4m4!3m3!8m2!3d7.795825!4d-72.217625?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D";
  const docData = {
    nombre: tienda.nombre || "Louze",
    whatsapp: tienda.whatsapp || "",
    instagram: tienda.instagram || "",
    tiktok: tienda.tiktok || "",
    retiro: !!tienda.retiro,
    puntoRetiro: tienda.puntoRetiro || "",
    mapaRetiro: mapaUrl,
    horarioRetiro: tienda.horarioRetiro || "",
    festividad: tienda.festividad ?? "auto",
    notaActiva: !!tienda.notaActiva,
    notaEtiqueta: tienda.notaEtiqueta || "Nota de Louze",
    notaTexto: tienda.notaTexto || "",
    tienda: {
      nombre: tienda.nombre || "Louze",
      whatsapp: tienda.whatsapp || "",
      instagram: tienda.instagram || "",
      tiktok: tienda.tiktok || "",
      retiro: !!tienda.retiro,
      puntoRetiro: tienda.puntoRetiro || "",
      mapaRetiro: mapaUrl,
      horarioRetiro: tienda.horarioRetiro || "",
      festividad: tienda.festividad ?? "auto",
      notaActiva: !!tienda.notaActiva,
      notaEtiqueta: tienda.notaEtiqueta || "Nota de Louze",
      notaTexto: tienda.notaTexto || ""
    },
    pagos: datos.pagos || [],
    nosotros: datos.nosotros || {},
    ...(Array.isArray(datos.heroSlides) ? { heroSlides: datos.heroSlides } : {}),
    ...(datos.estadisticasPublicas ? { estadisticasPublicas: datos.estadisticasPublicas } : {}),
    diseno: datos.diseno && typeof datos.diseno === "object" ? datos.diseno : null,
    actualizado: F.serverTimestamp()
  };
  await conTiempo(F.setDoc(F.doc(db, "empresa", "datos"), docData), 25000);
  localStorage.setItem(CLAVE_CACHE_TIENDA_TIEMPO, String(Date.now()));
  return true;
}

// Convierte un archivo (File/Blob) a DataURL base64 para enviarlo al backend
function archivoADataURL(archivo) {
  return new Promise((ok, mal) => {
    const r = new FileReader();
    r.onload = () => ok(r.result);
    r.onerror = mal;
    r.readAsDataURL(archivo);
  });
}

// Sube el PDF del catálogo de Oro o Plata a ImageKit (compatible con iPhone/Safari y Android, soporta PDFs pequeños y grandes)
// para que todas las clientas puedan verlo y descargarlo desde cualquier dispositivo
async function subirPdfCatalogoStorage(archivo, idCat) {
  const nombreLimpio = (archivo.name || `${idCat}.pdf`).replace(/[^a-zA-Z0-9._-]/g, "_");
  const nombreArchivo = `catalogo_${idCat}_${Date.now()}_${nombreLimpio}`;

  // Asegurar que el Blob/File esté fresco en memoria (Safari en iOS falla si un File de IndexedDB se envía directo en FormData)
  let blobSeguro = archivo;
  try {
    const buffer = await archivo.arrayBuffer();
    blobSeguro = new Blob([buffer], { type: "application/pdf" });
  } catch (e) {
    console.warn("Aviso: Usando archivo directo:", e);
  }

  let ultimoError = "";

  // 1. Subida directa firmada a ImageKit (funciona con cualquier tamaño de PDF, incluso 10-50 MB)
  try {
    const authResp = await conTiempo(fetch(`${BACKEND_URL}/api/upload?t=${Date.now()}`), 15000);
    if (authResp.ok) {
      const authData = await authResp.json();
      if (authData.signature && authData.token) {
        let pubKey = String(authData.publicKey || "public_VkFyhwNWpWMifBuva1kQvGtPwno=").trim();
        if (pubKey && !pubKey.endsWith("=")) pubKey += "=";

        const fd = new FormData();
        fd.append("file", blobSeguro, nombreArchivo);
        fd.append("fileName", nombreArchivo);
        fd.append("folder", "/OroyPlata");
        fd.append("useUniqueFileName", "true");
        fd.append("publicKey", pubKey);
        fd.append("signature", authData.signature);
        fd.append("expire", String(authData.expire));
        fd.append("token", authData.token);

        const ikResp = await conTiempo(fetch("https://upload.imagekit.io/api/v1/files/upload", {
          method: "POST",
          body: fd
        }), 120000);

        if (ikResp.ok) {
          const ikData = await ikResp.json();
          if (ikData?.url) return ikData.url;
        } else {
          const errText = await ikResp.text();
          ultimoError = `ImageKit (${ikResp.status}): ${errText}`;
          console.warn("Fallo subida directa a ImageKit:", ultimoError);
        }
      }
    } else {
      ultimoError = `Backend auth (${authResp.status})`;
    }
  } catch (errDirect) {
    ultimoError = errDirect.message || String(errDirect);
    console.warn("Aviso: Subida directa firmada falló:", errDirect);
  }

  // 2. Subida vía POST al backend de Vercel (para PDFs livianos de hasta ~3.2 MB)
  if (archivo.size <= 3.2 * 1048576) {
    const dataUrl = await archivoADataURL(blobSeguro);
    const resp = await conTiempo(fetch(`${BACKEND_URL}/api/upload`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        file: dataUrl,
        fileName: nombreArchivo,
        folder: "/OroyPlata"
      })
    }), 45000);
    if (resp.ok) {
      const data = await resp.json();
      if (data?.url) return data.url;
    }
  }

  throw new Error(ultimoError || "No se pudo subir el PDF a ImageKit");
}

// ---------- CONEXIÓN CON BACKEND (Vercel) ----------
// El frontend llama al backend (que está en su propio repositorio en Vercel) donde residen las APIs seguras
const BACKEND_URL = "https://louzesc27backend.vercel.app";

// Sube la imagen llamando a la API del backend en Vercel -> ImageKit
async function subirFotoProductoStorage(archivoODataUrl, nombreArchivo) {
  try {
    const resp = await fetch(`${BACKEND_URL}/api/upload`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        file: archivoODataUrl,
        fileName: nombreArchivo,
        folder: "/productos"
      })
    });

    if (!resp.ok) {
      const errTexto = await resp.text();
      throw new Error(`Error en backend (${resp.status}): ${errTexto}`);
    }

    const data = await resp.json();
    return data.url; // Retorna la URL optimizada generada por el backend en ImageKit
  } catch (error) {
    console.warn("Aviso: No se pudo conectar al backend de Vercel, usando respaldo en Firebase Storage:", error);
    // Respaldo de seguridad en caso de que el backend esté en mantenimiento
    const { S, app } = await nube();
    const storage = S.getStorage(app);
    const storageRef = S.ref(storage, "productos/" + nombreArchivo);

    if (typeof archivoODataUrl === "string" && archivoODataUrl.startsWith("data:")) {
      await conTiempo(S.uploadString(storageRef, archivoODataUrl, "data_url"), 30000);
    } else {
      await conTiempo(S.uploadBytes(storageRef, archivoODataUrl), 30000);
    }

    const urlDirecta = await conTiempo(S.getDownloadURL(storageRef), 15000);
    return urlDirecta;
  }
}

// Función preparada para consultar al Agente de IA en el backend de Vercel
async function consultarAgenteIA(mensaje, contexto = {}) {
  const resp = await fetch(`${BACKEND_URL}/api/agente`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mensaje, contexto })
  });
  if (!resp.ok) throw new Error("Error al consultar el agente de IA");
  return await resp.json();
}


// ---------- Acceso emprendedor ----------
// Entra con su código seguro (es la contraseña de louzesc27@gmail.com en Firebase).
// En su teléfono queda la sesión abierta hasta que toque "Cerrar sesión".
const CLAVE_INTENTOS_PIN = "louze-pin-intentos";
const MAX_INTENTOS_PIN = 3;
const BLOQUEO_PIN_MS = 15 * 60 * 1000;

function leerEstadoPin() {
  try {
    const raw = JSON.parse(localStorage.getItem(CLAVE_INTENTOS_PIN) || "{}");
    const hasta = Number(raw.bloqueadoHasta) || 0;
    if (hasta && Date.now() >= hasta) {
      localStorage.removeItem(CLAVE_INTENTOS_PIN);
      return { fallos: 0, bloqueadoHasta: 0 };
    }
    return { fallos: Number(raw.fallos) || 0, bloqueadoHasta: hasta };
  } catch (e) {
    return { fallos: 0, bloqueadoHasta: 0 };
  }
}

function guardarEstadoPin(st) {
  try { localStorage.setItem(CLAVE_INTENTOS_PIN, JSON.stringify(st)); } catch (e) {}
}

function limpiarFallosPin() {
  try { localStorage.removeItem(CLAVE_INTENTOS_PIN); } catch (e) {}
}

function actualizarUiBloqueoPin() {
  const st = leerEstadoPin();
  const restante = st.bloqueadoHasta - Date.now();
  const input = $("#pin");
  const boton = $("#formPin [type=submit]");
  const err = $("#errorPin");
  if (restante > 0) {
    const mins = Math.max(1, Math.ceil(restante / 60000));
    if (input) input.disabled = true;
    if (boton) boton.disabled = true;
    if (err) {
      err.textContent = `Acceso bloqueado por ${MAX_INTENTOS_PIN} intentos fallidos. Intenta de nuevo en ${mins} ${mins === 1 ? "minuto" : "minutos"}.`;
      err.hidden = false;
    }
    return true;
  }
  if (input) input.disabled = false;
  if (boton) boton.disabled = false;
  return false;
}

function pedirClave() {
  $("#pin").value = "";
  $("#errorPin").hidden = true;
  $("#modalPin").hidden = false;
  const bloqueado = actualizarUiBloqueoPin();
  if (!bloqueado) $("#pin").focus();
  nube().then(({ auth }) => {   // si ya entró antes, pasa directo
    if (esDuena(auth.currentUser) && !$("#modalPin").hidden) {
      limpiarFallosPin();
      abrirPanel();
    }
  }).catch(() => {});
}

function errorAcceso(e) {
  const c = String(e?.code || "");
  if (/invalid-credential|wrong-password|user-not-found|invalid-login|missing-password/.test(c)) return "Código incorrecto.";
  if (c.includes("too-many-requests")) return "Demasiados intentos. Espera unos minutos y vuelve a intentar.";
  if (c.includes("operation-not-allowed")) return "Falta activar el acceso con correo y contraseña en Firebase.";
  if (c.includes("weak-password")) return "Ese código es muy corto.";
  if (c.includes("requires-recent-login")) return "Por seguridad, cierra sesión, vuelve a entrar y repite el cambio.";
  if (!c || c === "tiempo" || c.includes("network")) return "Sin conexión. Revisa tu internet y vuelve a intentar.";
  return `No se pudo entrar (${c}).`;
}

$("#entrarAdmin").onclick = pedirClave;
$("#cancelarPin").onclick = () => $("#modalPin").hidden = true;

alEnviar($("#formPin"), async () => {
  if (actualizarUiBloqueoPin()) return;
  const boton = $("#formPin [type=submit]");
  if (boton.disabled) return;
  boton.disabled = true;
  boton.textContent = "Entrando…";
  $("#errorPin").hidden = true;
  let bloqueadoAhora = false;
  try {
    const { Au, auth } = await nube();
    await conTiempo(Au.signInWithEmailAndPassword(auth, CORREO_DUENA, $("#pin").value), 20000);
    limpiarFallosPin();
    abrirPanel();
  } catch (e) {
    const c = String(e?.code || "");
    if (/invalid-credential|wrong-password|user-not-found|invalid-login|missing-password/.test(c)) {
      const prev = leerEstadoPin();
      const fallos = prev.fallos + 1;
      if (fallos >= MAX_INTENTOS_PIN) {
        guardarEstadoPin({ fallos, bloqueadoHasta: Date.now() + BLOQUEO_PIN_MS });
        bloqueadoAhora = actualizarUiBloqueoPin();
      } else {
        guardarEstadoPin({ fallos, bloqueadoHasta: 0 });
        const quedan = MAX_INTENTOS_PIN - fallos;
        $("#errorPin").textContent = `Código incorrecto. Te ${quedan === 1 ? "queda 1 intento" : `quedan ${quedan} intentos`}.`;
        $("#errorPin").hidden = false;
      }
    } else {
      $("#errorPin").textContent = errorAcceso(e);
      $("#errorPin").hidden = false;
    }
  } finally {
    if (!bloqueadoAhora) boton.disabled = false;
    boton.textContent = "Entrar";
  }
});

function abrirPanel() {
  $("#modalPin").hidden = true;
  $("#pin").value = "";
  abrirCarrito(false);
  // Al entrar al panel admin, forzar lectura fresca de Firebase para no pisar productos nuevos subidos desde otro teléfono
  cargarProductosNube(true).then(() => cargarCostosNube());
  cargarZonasNube(true);
  cargarTasasNube(true);
  cargarCatalogosNube(true);
  cargarTiendaNube(true);
  renderAdminProductos();
  renderAdminZonas();
  renderAdminPagos();
  renderAdminCatalogos();
  renderAdminNosotros();
  if (typeof renderAdminHeroSlides === "function") renderAdminHeroSlides();
  if (typeof renderAdminFestividades === "function") renderAdminFestividades();
  llenarConfig();
  if (typeof cargarVisitasNube === "function") {
    cargarVisitasNube().then(() => { if (typeof renderEstadisticas === "function") renderEstadisticas(); });
  }
  $("#tabsAdmin [data-tab='tabPedidos']").click();   // siempre abre en los pedidos
  $("#panelAdmin").hidden = false;
  document.body.style.overflow = "hidden";
  escucharPedidos();
  // Si las colecciones OroyPlata o empresa aún no existen en Firestore, las crea automáticamente al abrir el panel
  nube().then(async ({ F, db }) => {
    const snapCat = await F.getDoc(F.doc(db, "OroyPlata", "catalogos"));
    if (!snapCat.exists()) {
      await guardarCatalogosNube(datos.catalogos, datos.notaCatalogos);
    }
    const snapEmp = await F.getDoc(F.doc(db, "empresa", "datos"));
    if (!snapEmp.exists()) {
      await guardarTiendaNube(datos.tienda);
    }
  }).catch(() => {});
}

// ---------- Pedidos de todas las clientas (panel) ----------
let pedidosDuena = [], filtroPedidos = "activos", cortarPedidos = null, turnoPedidos = 0;
function dejarDeEscucharPedidos() {
  turnoPedidos++;
  if (cortarPedidos) cortarPedidos();
  cortarPedidos = null;
}
async function escucharPedidos() {
  dejarDeEscucharPedidos();
  const turno = turnoPedidos;
  $("#listaPedidos").innerHTML = `<p class="vacio">Cargando pedidos…</p>`;
  try {
    const { F, db } = await nube();
    if (turno !== turnoPedidos) return;
    cortarPedidos = F.onSnapshot(F.query(F.collection(db, "pedidos"), F.orderBy("creado", "desc"), F.limit(500)),
      snap => {
        pedidosDuena = docsDe(snap);
        renderPedidos();
        if (typeof renderEstadisticas === "function") renderEstadisticas();
        if (typeof sincronizarDestacadosDesdePedidos === "function") sincronizarDestacadosDesdePedidos(pedidosDuena);
        reconciliarStockPendiente(pedidosDuena);
      },
      e => { cortarPedidos = null; errorPedidos(e); });
  } catch (e) {
    if (turno === turnoPedidos) errorPedidos(e);
  }
}
function errorPedidos(e) {
  const permiso = String(e?.code || "").includes("permission");
  $("#listaPedidos").innerHTML = `<p class="vacio">${permiso
      ? "Tu sesión no tiene permiso para ver los pedidos. Cierra sesión y vuelve a entrar."
      : "No se pudieron cargar los pedidos. Revisa tu conexión."}</p>
    <button class="btn-sec" id="reintentarPedidos">Intentar de nuevo</button>`;
}

function renderPedidos() {
  const nuevos = pedidosDuena.filter(p => claveEstado(p) === "nuevo").length;
  $("#badgePedidos").hidden = !nuevos;
  $("#badgePedidos").textContent = nuevos;
  const abiertos = [...document.querySelectorAll("#listaPedidos details[open]")].map(d => d.dataset.id);
  const lista = pedidosDuena.filter(p => filtroPedidos === "todos" ? true
    : filtroPedidos === "activos" ? !["entregado", "cancelado"].includes(claveEstado(p))
    : claveEstado(p) === filtroPedidos);
  $("#listaPedidos").innerHTML = lista.map(tarjetaPedido).join("") ||
    `<p class="vacio">${filtroPedidos === "activos" ? "No hay pedidos por atender." : "No hay pedidos aquí."}</p>`;
  abiertos.forEach(id => {
    const d = [...document.querySelectorAll("#listaPedidos details")].find(x => x.dataset.id === id);
    if (d) d.open = true;
  });
}

// El mensaje tal como llegó por WhatsApp, con los títulos en negrita
const mensajeHtml = m => esc(typeof m === "string" ? m : "")
  .replace(/\*([^*\n]+)\*/g, "<strong>$1</strong>")
  .replace(/https:\/\/[^\s<]+/g, u => `<a class="link" href="${u}" target="_blank" rel="noopener">${u}</a>`);

function tarjetaPedido(p) {
  const id = esc(p.id), n = typeof facturaDe === "function" ? facturaDe(p) : `N° ${numeroDe(p)}`, e = p.entrega || {};
  const tel = telefonoWsp(p.cliente?.telefono);
  const mapa = enlaceSeguro(e.ubicacion);
  const nombre = String(p.cliente?.nombre || "").trim().split(/\s+/)[0];
  const avisoTexto = `¡Hola${nombre ? " " + nombre : ""}! Te escribimos de ${datos.tienda.nombre}. Tu pedido ${n} está: *${nombreEstado(p)}*.`;
  let f = 0;
  return `<article class="pedido">
    <div class="pedido-top">
      <strong>${esc(n)}</strong>
      <select data-estado="${id}" aria-label="Estado del pedido ${esc(n)}">${Object.keys(ESTADOS).map(k =>
        `<option value="${k}"${k === claveEstado(p) ? " selected" : ""}>${esc(nombreEstado(p, k))}</option>`).join("")}</select>
    </div>
    <small>${esc(fechaPedido(p))}</small>
    <div><strong>${txt(p.cliente?.nombre)}</strong> · ${tel
      ? `<a class="link" href="https://wa.me/${tel}" target="_blank" rel="noopener">${txt(p.cliente?.telefono)}</a>`
      : txt(p.cliente?.telefono)}</div>
    <ul>${itemsDe(p).map(i => {
      const fotos = Array.isArray(i.fotos) ? i.fotos.filter(fotoValida) : [];
      return `<li>${num(i.cant)} × ${txt(i.nombre)}${i.variante ? ` (${txt(i.variante)})` : ""}: ${dinero(num(i.precio) * num(i.cant))}${fotos.length ? `
        <div class="fotos-pedido">${fotos.map((src, k) => {
          const numF = ++f;
          return `<a href="${src}" data-descargar-pdf="${src}" data-nombre-pdf="pedido-${numeroDe(p)}-foto-${numF}.pdf">
          <img src="${src}" alt="Foto ${numF}">${fotos.length > 1 ? `Lado ${k + 1} (PDF)` : "Descargar PDF"}</a>`;
        }).join("")}</div>` : ""}</li>`;
    }).join("")}</ul>
    ${p.fotosPendientes ? `<p class="detalle">Las fotos llegan por WhatsApp.</p>` : ""}
    <p class="total-pedido">Total: ${dinero(num(p.total))}${p.envioAconvenir ? " + delivery" : ""} · ${txt(p.pago?.metodo)}</p>
    <p class="detalle">${esRetiro(p) ? `Punto de encuentro: ${txt(e.lugar)}` : `Delivery: ${txt(e.zona)}`} · ${txt(p.cuando)}</p>
    ${mapa ? `<a class="link" href="${esc(mapa)}" target="_blank" rel="noopener">Ver ubicación en Google Maps</a>` : ""}
    <details data-id="${id}"><summary>Ver pedido completo</summary><div class="mensaje-pedido">${mensajeHtml(p.mensaje)}</div></details>
    <div class="acciones-3">
      <button type="button" class="btn-sec" data-ver-factura="${id}">Recibo de pago</button>
      ${tel ? `<a class="btn-sec" href="https://wa.me/${tel}?text=${encodeURIComponent(avisoTexto)}" target="_blank" rel="noopener">Avisar WhatsApp</a>` : "<span></span>"}
      <button class="btn-sec" data-borrar="${id}">Borrar</button>
    </div>
  </article>`;
}

$("#filtroPedidos").addEventListener("click", e => {
  const b = e.target.closest("[data-filtro]");
  if (!b) return;
  filtroPedidos = b.dataset.filtro;
  document.querySelectorAll("#filtroPedidos .chip").forEach(c => c.classList.toggle("activo", c === b));
  renderPedidos();
});

$("#listaPedidos").addEventListener("change", async e => {
  const s = e.target.closest("[data-estado]");
  if (!s) return;
  const pedidoObj = pedidosDuena.find(x => x.id === s.dataset.estado);
  const nuevoEstado = s.value;
  try {
    const { F, db } = await nube();
    let nuevoStockDescontado = pedidoObj?.stockDescontado;
    let nuevoStockDetalle = pedidoObj?.stockDescontadoDetalle;
    // Control automático de stock: descontar al confirmar/pagar si no se descontó, y devolver solo las unidades descontadas si se cancela
    if (pedidoObj) {
      if (nuevoEstado === "cancelado") {
        if (pedidoObj.stockDescontado) {
          const aDevolver = Array.isArray(pedidoObj.stockDescontadoDetalle) && pedidoObj.stockDescontadoDetalle.length
            ? pedidoObj.stockDescontadoDetalle
            : itemsDe(pedidoObj);
          const res = await ajustarStockPorItems(aDevolver, +1);
          if (res.ok) {
            nuevoStockDescontado = false;
            nuevoStockDetalle = [];
          }
        }
        try { await F.deleteDoc(F.doc(db, "reservas_stock", pedidoObj.id)); } catch {}
      } else if (["confirmado", "pagado", "camino", "entregado"].includes(nuevoEstado) && !pedidoObj.stockDescontado) {
        const res = await ajustarStockPorItems(itemsDe(pedidoObj), -1);
        if (res.ok && res.ajustes.length) {
          nuevoStockDescontado = true;
          nuevoStockDetalle = res.ajustes;
        }
        try { await F.deleteDoc(F.doc(db, "reservas_stock", pedidoObj.id)); } catch {}
      }
    }
    const patch = { estado: nuevoEstado, actualizado: F.serverTimestamp() };
    if (nuevoEstado === "entregado") {
      patch.entregadoEn = F.serverTimestamp();
    } else if (pedidoObj?.entregadoEn) {
      patch.entregadoEn = null;
    }
    if (typeof nuevoStockDescontado === "boolean") patch.stockDescontado = nuevoStockDescontado;
    if (Array.isArray(nuevoStockDetalle)) patch.stockDescontadoDetalle = nuevoStockDetalle;
    await conTiempo(F.updateDoc(F.doc(db, "pedidos", s.dataset.estado), patch), 20000);
    aviso(`Pedido marcado como ${s.options[s.selectedIndex].text.toLowerCase()}`);
  } catch (err) {
    aviso("No se pudo cambiar. Revisa tu conexión.");
    renderPedidos();
  }
});

$("#listaPedidos").addEventListener("click", async e => {
  const btnFac = e.target.closest("[data-ver-factura]");
  if (btnFac && typeof abrirModalFactura === "function") {
    const p = pedidosDuena.find(x => x.id === btnFac.dataset.verFactura);
    if (p) abrirModalFactura(p);
    return;
  }
  const linkPdf = e.target.closest("[data-descargar-pdf]");
  if (linkPdf) {
    e.preventDefault();
    if (typeof descargarFotoComoPdf === "function") {
      await descargarFotoComoPdf(linkPdf.dataset.descargarPdf, linkPdf.dataset.nombrePdf || "pedido-foto.pdf");
    }
    return;
  }
  if (e.target.id === "reintentarPedidos") return escucharPedidos();
  const b = e.target.closest("[data-borrar]");
  if (!b) return;
  if (!b.dataset.seguro) {   // se confirma con un segundo toque
    b.dataset.seguro = "1";
    b.textContent = "¿Seguro? Toca otra vez";
    setTimeout(() => { if (b.isConnected) { delete b.dataset.seguro; b.textContent = "Borrar"; } }, 4000);
    return;
  }
  b.disabled = true;
  try {
    const { F, db } = await nube();
    await conTiempo(F.deleteDoc(F.doc(db, "pedidos", b.dataset.borrar)), 20000);
    aviso("Pedido borrado");
  } catch (err) {
    aviso("No se pudo borrar. Revisa tu conexión.");
    b.disabled = false;
  }
});

$("#salirAdmin").onclick = () => {
  dejarDeEscucharPedidos();
  $("#panelAdmin").hidden = true;
  document.body.style.overflow = "";
  carrito = carrito.filter(l => prod(l.id));   // quita del carrito lo que se haya eliminado
  renderTodo();
};

$("#tabsAdmin").addEventListener("click", e => {
  const b = e.target.closest("[data-tab]");
  if (!b) return;
  document.querySelectorAll("#tabsAdmin .chip").forEach(c => c.classList.toggle("activo", c === b));
  ["tabPedidos", "tabEstadisticas", "tabProductos", "tabDelivery", "tabPagos", "tabCatalogos", "tabNosotros", "tabFestividades", "tabNota", "tabTienda"].forEach(id => $("#" + id).hidden = id !== b.dataset.tab);
  $("#formCodigo").hidden = b.dataset.tab !== "tabTienda";
  if (b.dataset.tab === "tabEstadisticas" && typeof renderEstadisticas === "function") {
    renderEstadisticas();
  }
  if (b.dataset.tab === "tabFestividades" && typeof renderAdminFestividades === "function") {
    renderAdminFestividades();
  }
});

// Código de acceso: se cambia en Firebase, así sirve en cualquier teléfono
alEnviar($("#formCodigo"), async () => {
  const actual = $("#codActual").value, nuevo = $("#codNuevo").value;
  if (nuevo !== $("#codNuevo2").value) return aviso("Los códigos nuevos no coinciden");
  if (nuevo === actual) return aviso("El código nuevo es igual al actual");
  const boton = $("#formCodigo [type=submit]");
  if (boton.disabled) return;
  boton.disabled = true;
  boton.textContent = "Cambiando…";
  try {
    const { Au, auth } = await nube();
    const u = auth.currentUser;
    if (!esDuena(u)) throw { code: "auth/requires-recent-login" };
    await conTiempo(Au.reauthenticateWithCredential(u, Au.EmailAuthProvider.credential(CORREO_DUENA, actual)), 20000);
    await conTiempo(Au.updatePassword(u, nuevo), 20000);
    $("#formCodigo").reset();
    aviso("Código cambiado. Úsalo la próxima vez que entres.");
  } catch (e) {
    const c = String(e?.code || "");
    aviso(/invalid-credential|wrong-password/.test(c) ? "El código actual no es correcto" : errorAcceso(e));
  } finally {
    boton.disabled = false;
    boton.textContent = "Cambiar código";
  }
});

$("#cerrarSesion").onclick = async () => {
  dejarDeEscucharPedidos();
  try {
    const { Au, auth } = await nube();
    await Au.signOut(auth);
  } catch (e) {}
  $("#salirAdmin").click();
  aviso(`Sesión cerrada en ${typeof textoDispositivo === "function" ? textoDispositivo().este : "este dispositivo"}`);
};

// Cargar productos, zonas, tasas, catálogos de Oro y Plata y datos de la empresa desde Firebase en 1 sola lectura cada uno al iniciar la página
cargarProductosNube();
cargarZonasNube();
cargarTasasNube();
cargarCatalogosNube();
cargarTiendaNube();
setTimeout(() => {
  if (typeof registrarVisitaAnonima === "function") registrarVisitaAnonima();
}, 1500);

// Botón en panel admin para sincronizar manualmente los datos de la empresa/tienda con Firebase
$("#sincronizarTiendaNube")?.addEventListener("click", async () => {
  const b = $("#sincronizarTiendaNube");
  b.disabled = true;
  b.textContent = "Sincronizando…";
  aviso("Sincronizando datos de la empresa con Firebase…");
  try {
    const t = datos.tienda;
    t.nombre = $("#cfgNombre").value.trim() || t.nombre;
    t.whatsapp = normalizarWsp($("#cfgWsp").value) || t.whatsapp;
    t.instagram = $("#cfgIg").value.trim();
    t.tiktok = $("#cfgTk").value.trim();
    t.retiro = $("#cfgRetiro").checked;
    t.puntoRetiro = $("#cfgPunto").value.trim();
    if ($("#cfgMapaRetiro")) t.mapaRetiro = extraerEnlace($("#cfgMapaRetiro").value.trim()) || $("#cfgMapaRetiro").value.trim() || t.mapaRetiro;
    t.horarioRetiro = $("#cfgHorario").value.trim();
    guardarDatos();
    await guardarTiendaNube(t);
    renderTodo();
    aviso("¡Datos de la empresa sincronizados en Firebase (colección empresa)!");
  } catch (e) {
    aviso("Error al sincronizar empresa: " + (e.message || "revisa las reglas de 'empresa' en Firebase"));
  } finally {
    b.disabled = false;
    b.textContent = "☁️ Sincronizar datos con Firebase";
  }
});

// Botón en panel admin para sincronizar manualmente los catálogos de Oro y Plata con Firebase
$("#sincronizarCatalogosNube")?.addEventListener("click", async () => {
  const b = $("#sincronizarCatalogosNube");
  b.disabled = true;
  b.textContent = "Sincronizando…";
  aviso("Creando y sincronizando colección OroyPlata en Firebase…");
  try {
    // 1. Guardar SIEMPRE primero la colección OroyPlata en Firestore para que exista de inmediato
    await guardarCatalogosNube(datos.catalogos, datos.notaCatalogos);

    // 2. Si hay algún PDF guardado en IndexedDB local sin URL en la nube, intentamos subirlo a ImageKit
    let subioPdf = false;
    let erroresPdf = [];
    for (const cat of datos.catalogos) {
      if (!cat.archivo && typeof pdfs !== "undefined") {
        const blobLocal = await pdfs.leer(cat.id);
        if (blobLocal) {
          aviso(`Subiendo PDF de ${cat.nombre} a ImageKit…`);
          try {
            cat.archivo = await subirPdfCatalogoStorage(blobLocal, cat.id);
            subioPdf = true;
          } catch (errPdf) {
            console.warn(`No se pudo subir PDF de ${cat.nombre}:`, errPdf);
            erroresPdf.push(`${cat.nombre}: ${errPdf.message || "error"}`);
          }
        }
      }
    }
    if (subioPdf) {
      guardarDatos();
      await guardarCatalogosNube(datos.catalogos, datos.notaCatalogos);
    }
    if (typeof renderAdminCatalogos === "function") renderAdminCatalogos();
    if (typeof renderCatalogos === "function") renderCatalogos();
    if (erroresPdf.length) {
      aviso("Toque 'Cambiar PDF' para volver a elegir el archivo (" + erroresPdf[0] + ")");
    } else {
      aviso("¡Catálogos de Oro y Plata sincronizados en la nube!");
    }
  } catch (e) {
    aviso("Error al sincronizar catálogos: " + (e.message || "revisa las reglas de OroyPlata en Firebase"));
  } finally {
    b.disabled = false;
    b.textContent = "☁️ Sincronizar catálogos con Firebase";
  }
});

// Botón en panel admin para sincronizar manualmente el catálogo con Firebase
$("#sincronizarNube")?.addEventListener("click", async () => {
  const b = $("#sincronizarNube");
  b.disabled = true;
  b.textContent = "Sincronizando…";
  aviso("Sincronizando catálogo con Firebase…");
  try {
    await guardarProductosNube(datos.productos);
    aviso("¡Catálogo sincronizado exitosamente con Firebase!");
  } catch (e) {
    aviso("Error al sincronizar: " + (e.message || "revisa la conexión"));
  } finally {
    b.disabled = false;
    b.textContent = "☁️ Sincronizar con Firebase";
  }
});

// Botón en panel admin para sincronizar manualmente las zonas con Firebase
$("#sincronizarZonasNube")?.addEventListener("click", async () => {
  const b = $("#sincronizarZonasNube");
  b.disabled = true;
  b.textContent = "Sincronizando…";
  aviso("Sincronizando zonas con Firebase…");
  try {
    await guardarZonasNube(datos.zonas);
    aviso("¡Zonas de delivery sincronizadas exitosamente con Firebase!");
  } catch (e) {
    aviso("Error al sincronizar zonas: " + (e.message || "revisa la conexión"));
  } finally {
    b.disabled = false;
    b.textContent = "☁️ Sincronizar zonas con Firebase";
  }
});

// Botón en panel admin para sincronizar manualmente las tasas con Firebase
$("#sincronizarTasasNube")?.addEventListener("click", async () => {
  const b = $("#sincronizarTasasNube");
  b.disabled = true;
  b.textContent = "Sincronizando…";
  aviso("Sincronizando tasas con Firebase…");
  try {
    await guardarTasasNube(datos.tasas);
    aviso("¡Tasas de cambio sincronizadas exitosamente con Firebase!");
  } catch (e) {
    aviso("Error al sincronizar tasas: " + (e.message || "revisa la conexión"));
  } finally {
    b.disabled = false;
    b.textContent = "☁️ Sincronizar tasas con Firebase";
  }
});


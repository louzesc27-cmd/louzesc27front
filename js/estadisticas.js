// ==========================================================================
// LOUZE - ESTADÍSTICAS, CIERRE DE CAJA Y CONTADOR DE VISITAS ANÓNIMO
// ==========================================================================

let periodoStats = "hoy";
let visitasDiasNube = {}; // { "YYYY-MM-DD": { total: N, unicos: N } }
let visitasPermisoFaltante = false;
let contabilidadPermisoFaltante = false;
let statsPublicasSincronizadasHash = "";

function fechaLocalVE(ms = Date.now()) {
  // Fecha calendario en horario de Venezuela (UTC-4) -> "YYYY-MM-DD"
  return new Date(ms - 4 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function inicioRangoPeriodo(periodo) {
  const hoyStr = fechaLocalVE();
  const [Y, M, D] = hoyStr.split("-").map(Number);
  const inicioDia = (y, m, d) => Date.UTC(y, m - 1, d, 4, 0, 0, 0); // 00:00 VE = 04:00 UTC
  const finHoy = inicioDia(Y, M, D) + 86400000 - 1;

  if (periodo === "hoy") {
    return { desde: inicioDia(Y, M, D), hasta: finHoy, etiqueta: `Hoy (${hoyStr})` };
  }
  if (periodo === "semana") {
    const dt = new Date(Date.UTC(Y, M - 1, D));
    const diaSem = (dt.getUTCDay() + 6) % 7; // lunes = 0
    const lunes = inicioDia(Y, M, D) - diaSem * 86400000;
    return { desde: lunes, hasta: finHoy, etiqueta: "Esta semana (Lun–Hoy)" };
  }
  if (periodo === "mes") {
    return { desde: inicioDia(Y, M, 1), hasta: finHoy, etiqueta: `Este mes (${hoyStr.slice(0, 7)})` };
  }
  if (periodo === "anio") {
    return { desde: inicioDia(Y, 1, 1), hasta: finHoy, etiqueta: `Este año (${Y})` };
  }
  if (periodo === "personalizado") {
    const f1 = $("#statsDesde")?.value || hoyStr;
    const f2 = $("#statsHasta")?.value || hoyStr;
    const [y1, m1, d1] = f1.split("-").map(Number);
    const [y2, m2, d2] = f2.split("-").map(Number);
    const dDesde = inicioDia(y1, m1, d1);
    const dHasta = inicioDia(y2, m2, d2) + 86400000 - 1;
    return {
      desde: Math.min(dDesde, dHasta),
      hasta: Math.max(dDesde, dHasta),
      etiqueta: `${f1} al ${f2}`,
    };
  }
  return { desde: 0, hasta: finHoy, etiqueta: "Todo el historial" };
}

// ---------- Contador de visitas con IP enmascarada (sin guardar IPs reales) ----------
async function registrarVisitaAnonima() {
  try {
    // Evitar contar múltiples veces en la misma sesión de pestaña
    if (sessionStorage.getItem("louze-visita-registrada")) return;
    sessionStorage.setItem("louze-visita-registrada", "1");

    let fechaHoy = fechaLocalVE();
    let hashAnonimo = "";

    // 1. Obtener hash diario irreversible (IP enmascarada en el backend; jamás se guarda la IP)
    try {
      if (typeof BACKEND_URL === "string" && BACKEND_URL) {
        const r = await conTiempo(fetch(`${BACKEND_URL}/api/visita`, { method: "POST" }), 6000);
        if (r.ok) {
          const j = await r.json();
          if (j?.fecha) fechaHoy = j.fecha;
          if (j?.hashDiario) hashAnonimo = j.hashDiario;
        }
      }
    } catch {}

    // Respaldo local sin IP si el backend no responde
    if (!hashAnonimo) {
      let idLocal = localStorage.getItem("louze-anon-id");
      if (!idLocal) {
        idLocal = Math.random().toString(36).slice(2) + Date.now().toString(36);
        try { localStorage.setItem("louze-anon-id", idLocal); } catch {}
      }
      hashAnonimo = `${fechaHoy}_${idLocal}`;
    }

    const claveUnico = `louze-unico-${fechaHoy}`;
    const yaContadoHoy = localStorage.getItem(claveUnico) === hashAnonimo;
    if (!yaContadoHoy) {
      try { localStorage.setItem(claveUnico, hashAnonimo); } catch {}
    }

    // 2. Guardar respaldo local inmediato (útil si el visitante es la dueña o sin reglas de visitas aún)
    try {
      const localMap = JSON.parse(localStorage.getItem("louze-visitas-local") || "{}");
      if (!localMap[fechaHoy]) localMap[fechaHoy] = { total: 0, unicos: 0 };
      localMap[fechaHoy].total += 1;
      if (!yaContadoHoy) localMap[fechaHoy].unicos += 1;
      localStorage.setItem("louze-visitas-local", JSON.stringify(localMap));
    } catch {}

    // 3. Incrementar contador agregado en Firestore (visitas/resumen) sin almacenar ningún dato personal ni IP
    const { Au, F, auth, db } = await nube();
    if (!auth.currentUser) await conTiempo(Au.signInAnonymously(auth), 15000);
    const ref = F.doc(db, "visitas", "resumen");
    const cambio = {
      dias: {
        [fechaHoy]: {
          total: F.increment(1),
          ...(yaContadoHoy ? {} : { unicos: F.increment(1) }),
        },
      },
      actualizado: F.serverTimestamp(),
    };
    await conTiempo(F.setDoc(ref, cambio, { merge: true }), 10000);
  } catch (e) {
    if (String(e?.code || "").includes("permission")) {
      visitasPermisoFaltante = true;
    }
  }
}

async function cargarVisitasNube() {
  let mapa = {};
  try {
    const localMap = JSON.parse(localStorage.getItem("louze-visitas-local") || "{}");
    if (localMap && typeof localMap === "object") mapa = { ...localMap };
  } catch {}

  try {
    const { F, db } = await nube();
    const snap = await conTiempo(F.getDoc(F.doc(db, "visitas", "resumen")), 12000);
    if (snap.exists()) {
      const data = snap.data();
      if (data?.dias && typeof data.dias === "object") {
        mapa = { ...data.dias };
        visitasPermisoFaltante = false;
      }
    }
  } catch (e) {
    if (String(e?.code || "").includes("permission")) {
      visitasPermisoFaltante = true;
    }
  }
  visitasDiasNube = mapa;
  return mapa;
}

function resumirVisitas(mapa) {
  const hoyStr = fechaLocalVE();
  const [Y, M, D] = hoyStr.split("-").map(Number);
  const dtHoy = new Date(Date.UTC(Y, M - 1, D));
  const diaSem = (dtHoy.getUTCDay() + 6) % 7;
  const lunesStr = new Date(dtHoy.getTime() - diaSem * 86400000).toISOString().slice(0, 10);
  const mesPref = hoyStr.slice(0, 7);
  const anioPref = hoyStr.slice(0, 4);

  const acc = {
    hoy: { total: 0, unicos: 0 },
    semana: { total: 0, unicos: 0 },
    mes: { total: 0, unicos: 0 },
    anio: { total: 0, unicos: 0 },
  };
  Object.entries(mapa || {}).forEach(([fecha, v]) => {
    const t = Number(v?.total) || 0;
    const u = Number(v?.unicos) || 0;
    if (fecha === hoyStr) { acc.hoy.total += t; acc.hoy.unicos += u; }
    if (fecha >= lunesStr && fecha <= hoyStr) { acc.semana.total += t; acc.semana.unicos += u; }
    if (fecha.startsWith(mesPref)) { acc.mes.total += t; acc.mes.unicos += u; }
    if (fecha.startsWith(anioPref)) { acc.anio.total += t; acc.anio.unicos += u; }
  });
  return acc;
}

// ---------- Cálculo de estadísticas de ventas y cierre de caja ----------
function calcularEstadisticas(pedidos, periodo) {
  const rango = inicioRangoPeriodo(periodo);
  const enRango = (pedidos || []).filter(p => {
    const ms = typeof msDe === "function" ? msDe(p) : 0;
    return ms >= rango.desde && ms <= rango.hasta;
  });

  const ESTADOS_COBRADOS = new Set(["pagado", "camino", "entregado"]);
  const validos = enRango.filter(p => ESTADOS_COBRADOS.has(claveEstado(p)));
  const pendientesCobro = enRango.filter(p => !ESTADOS_COBRADOS.has(claveEstado(p)) && claveEstado(p) !== "cancelado");
  const pendientesCobroCop = pendientesCobro.reduce((s, p) => s + (Number(p.total) || 0), 0);
  const cancelados = enRango.filter(p => claveEstado(p) === "cancelado");

  let ventasCop = 0;
  let subtotalCop = 0;
  let deliveryCop = 0;
  let costoEstimadoCop = 0;
  let tieneCostos = false;
  let unidadesVendidas = 0;

  const porPago = {}; // clave: `${metodo} (${moneda})`
  const porProducto = {}; // clave: id o nombre normalizado
  const serie = {}; // para gráfico de barras

  const mapaProdPorId = new Map((datos.productos || []).map(p => [String(p.id), p]));
  const mapaProdPorNombre = new Map((datos.productos || []).map(p => [String(p.nombre || "").toLowerCase().trim(), p]));

  validos.forEach(p => {
    const tot = Number(p.total) || 0;
    const sub = Number(p.subtotal) || 0;
    const del = p.entrega?.tipo === "retiro" ? 0 : (Number(p.entrega?.precio) || Math.max(0, tot - sub));
    ventasCop += tot;
    subtotalCop += sub || tot;
    deliveryCop += del;

    // Desglose por método de pago y moneda
    const metodo = p.pago?.metodo || "Sin especificar";
    const moneda = p.pago?.moneda || "COP";
    const kPago = `${metodo} (${moneda})`;
    if (!porPago[kPago]) {
      porPago[kPago] = { metodo, moneda, pedidos: 0, totalCop: 0, totalMoneda: 0 };
    }
    porPago[kPago].pedidos += 1;
    porPago[kPago].totalCop += tot;

    if (moneda === "COP") {
      porPago[kPago].totalMoneda += tot;
    } else if (Number.isFinite(+p.pago?.montoConvertido) && +p.pago.montoConvertido > 0) {
      porPago[kPago].totalMoneda += +p.pago.montoConvertido;
    } else if (moneda === "USD" && datos.tasas?.usd > 0) {
      porPago[kPago].totalMoneda += tot / datos.tasas.usd;
    } else if (moneda === "Bs" && datos.tasas?.bs > 0) {
      porPago[kPago].totalMoneda += tot / datos.tasas.bs;
    }

    // Ranking por producto y costo
    const items = itemsDe(p);
    items.forEach(it => {
      const cant = Number(it.cant) || 1;
      const precio = Number(it.precio) || 0;
      const prodMatch = (it.id != null ? mapaProdPorId.get(String(it.id)) : null)
        || mapaProdPorNombre.get(String(it.nombre || "").toLowerCase().trim());
      const idClave = prodMatch ? `id:${prodMatch.id}` : `nom:${String(it.nombre || "").toLowerCase().trim()}`;
      if (!porProducto[idClave]) {
        porProducto[idClave] = {
          id: prodMatch?.id ?? it.id ?? null,
          nombre: prodMatch?.nombre || it.nombre || "Producto",
          unidades: 0,
          ingresosCop: 0,
        };
      }
      porProducto[idClave].unidades += cant;
      porProducto[idClave].ingresosCop += precio * cant;
      unidadesVendidas += cant;

      const costoUnit = Number(it.costo ?? prodMatch?.costo) || 0;
      if (costoUnit > 0) {
        tieneCostos = true;
        costoEstimadoCop += costoUnit * cant;
      }
    });

    // Serie temporal para gráfico
    const fStr = fechaLocalVE(typeof msDe === "function" ? msDe(p) : Date.now());
    const claveSerie = periodo === "anio" ? fStr.slice(0, 7) : fStr;
    serie[claveSerie] = (serie[claveSerie] || 0) + tot;
  });

  const ranking = Object.values(porProducto).sort((a, b) => b.unidades - a.unidades || b.ingresosCop - a.ingresosCop);
  const pagosLista = Object.values(porPago).sort((a, b) => b.totalCop - a.totalCop);
  const serieLista = Object.entries(serie).sort(([a], [b]) => a.localeCompare(b)).slice(-14);

  return {
    rango,
    pedidosTotal: enRango.length,
    pedidosValidos: validos.length,
    pedidosPendientesCobro: pendientesCobro.length,
    pendientesCobroCop,
    pedidosCancelados: cancelados.length,
    ventasCop,
    subtotalCop,
    deliveryCop,
    costoEstimadoCop,
    gananciaNetaCop: tieneCostos ? Math.max(0, subtotalCop - costoEstimadoCop) : null,
    ticketPromedioCop: validos.length ? Math.round(ventasCop / validos.length) : 0,
    unidadesVendidas,
    pagosLista,
    ranking,
    serieLista,
    pedidosLista: validos,
  };
}

// Calcula los productos más vendidos (últimos 30 días + histórico) y los guarda en empresa/datos para el Hero Netflix
async function sincronizarDestacadosDesdePedidos(pedidos = pedidosDuena, forzar = false) {
  if (!Array.isArray(pedidos) || !pedidos.length) return;
  const hace30d = Date.now() - 30 * 86400000;
  const validos = pedidos.filter(p => claveEstado(p) !== "cancelado");
  if (!validos.length) return;

  const mapaProdPorId = new Map((datos.productos || []).map(p => [String(p.id), p]));
  const mapaProdPorNombre = new Map((datos.productos || []).map(p => [String(p.nombre || "").toLowerCase().trim(), p]));

  const contar = (lista) => {
    const map = new Map();
    lista.forEach(p => {
      itemsDe(p).forEach(it => {
        const prodMatch = (it.id != null ? mapaProdPorId.get(String(it.id)) : null)
          || mapaProdPorNombre.get(String(it.nombre || "").toLowerCase().trim());
        if (!prodMatch) return;
        const prev = map.get(prodMatch.id) || { id: prodMatch.id, unidades: 0, ingresos: 0 };
        prev.unidades += Number(it.cant) || 1;
        prev.ingresos += (Number(it.precio) || 0) * (Number(it.cant) || 1);
        map.set(prodMatch.id, prev);
      });
    });
    return [...map.values()].sort((a, b) => b.unidades - a.unidades || b.ingresos - a.ingresos);
  };

  const delMes = contar(validos.filter(p => (typeof msDe === "function" ? msDe(p) : 0) >= hace30d));
  const historico = contar(validos);
  const topMes = delMes.length ? delMes : historico;
  if (!topMes.length) return;

  const estadisticasPublicas = {
    productoDelMesId: topMes[0].id,
    productoDelMesUnidades: topMes[0].unidades,
    topVendidosIds: (historico.length ? historico : topMes).slice(0, 8).map(x => x.id),
    actualizado: Date.now(),
  };

  const hash = JSON.stringify({
    m: estadisticasPublicas.productoDelMesId,
    u: estadisticasPublicas.productoDelMesUnidades,
    t: estadisticasPublicas.topVendidosIds,
  });
  if (!forzar && hash === statsPublicasSincronizadasHash) return;
  statsPublicasSincronizadasHash = hash;

  datos.estadisticasPublicas = estadisticasPublicas;
  guardarDatos();
  if (typeof renderHeroCarrusel === "function") renderHeroCarrusel();
  if (typeof renderRielesInicio === "function") renderRielesInicio();

  try {
    const { F, auth, db } = await nube();
    if (auth.currentUser?.email === CORREO_DUENA) {
      await conTiempo(F.setDoc(F.doc(db, "empresa", "datos"), {
        estadisticasPublicas,
        actualizado: F.serverTimestamp(),
      }, { merge: true }), 15000);
    }
  } catch (e) {
    console.warn("No se pudo sincronizar estadísticas públicas en empresa/datos:", e);
  }
}

function formatoMonedaResumen(m, moneda) {
  if (moneda === "USD") return `$${m.toFixed(2)} USD`;
  if (moneda === "Bs") return `${m.toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} Bs`;
  return dinero(Math.round(m));
}

function renderEstadisticas() {
  const cont = $("#contenidoEstadisticas");
  if (!cont) return;

  const st = calcularEstadisticas(pedidosDuena, periodoStats);
  const vis = resumirVisitas(visitasDiasNube);

  const maxSerie = Math.max(1, ...st.serieLista.map(([, v]) => v));
  const totalUnidadesRank = Math.max(1, st.unidadesVendidas);

  const avisoReglas = (visitasPermisoFaltante || contabilidadPermisoFaltante) ? `
    <div class="stats-aviso-reglas">
      <strong>Permisos pendientes en Firebase Console</strong>
      <p class="sub">Para que el contador de visitas global y el correlativo automático de facturas funcionen desde cualquier teléfono, agrega estas reglas en Firestore Rules:</p>
      <pre class="reglas-codigo" id="snippetReglasFirestore">match /visitas/resumen {
  allow read: if request.auth != null &amp;&amp; request.auth.token.email == "louzesc27@gmail.com";
  allow create, update: if request.auth != null &amp;&amp; request.resource.data.dias is map;
  allow delete: if false;
}
match /contabilidad/correlativo {
  allow read: if request.auth != null;
  allow create: if request.auth != null &amp;&amp; request.resource.data.ultimo == 1;
  allow update: if request.auth != null &amp;&amp; (
    (request.resource.data.ultimo == resource.data.ultimo + 1 &amp;&amp; request.resource.data.keys().hasOnly(['ultimo', 'actualizado']))
    || request.auth.token.email == "louzesc27@gmail.com"
  );
  allow delete: if false;
}
match /contabilidad/costos {
  allow read, write: if request.auth != null &amp;&amp; request.auth.token.email == "louzesc27@gmail.com";
}</pre>
      <button type="button" class="btn-sec" id="copiarReglasFirestore">Copiar reglas</button>
    </div>` : "";

  const sinFactura = (pedidosDuena || []).filter(p => !(Number.isFinite(+p.facturaNumero) && +p.facturaNumero > 0)).length;

  cont.innerHTML = `
    ${avisoReglas}

    <div class="stats-kpis">
      <div class="kpi-card kpi-oro">
        <small>Caja cobrada (${esc(st.rango.etiqueta)})</small>
        <strong>${dinero(st.ventasCop)}</strong>
        <span>${st.pedidosValidos} ${st.pedidosValidos === 1 ? "pedido cobrado" : "pedidos cobrados"}${st.pedidosPendientesCobro ? ` · ${st.pedidosPendientesCobro} por cobrar (${dinero(st.pendientesCobroCop)})` : ""}${st.pedidosCancelados ? ` · ${st.pedidosCancelados} cancel.` : ""}</span>
      </div>
      <div class="kpi-card">
        <small>Ticket promedio</small>
        <strong>${dinero(st.ticketPromedioCop)}</strong>
        <span>${st.unidadesVendidas} ${st.unidadesVendidas === 1 ? "pieza" : "piezas"} vendidas</span>
      </div>
      <div class="kpi-card">
        <small>Productos vs. Delivery</small>
        <strong>${dinero(st.subtotalCop)}</strong>
        <span>Delivery: ${dinero(st.deliveryCop)}</span>
      </div>
      <div class="kpi-card">
        <small>${st.gananciaNetaCop !== null ? "Ganancia neta est." : "Costos de producto"}</small>
        <strong>${st.gananciaNetaCop !== null ? dinero(st.gananciaNetaCop) : "Sin costos"}</strong>
        <span>${st.gananciaNetaCop !== null ? `Costo: ${dinero(st.costoEstimadoCop)}` : "Agrega costo en Productos"}</span>
      </div>
    </div>

    <div class="stats-bloque">
      <div class="stats-bloque-head">
        <h3>Visitas a la tienda</h3>
        <span class="badge-privacidad">IP enmascarada · sin datos personales</span>
      </div>
      <div class="stats-visitas-grid">
        <div class="visita-box"><small>Hoy</small><strong>${vis.hoy.unicos}</strong><span>${vis.hoy.total} vistas</span></div>
        <div class="visita-box"><small>Esta semana</small><strong>${vis.semana.unicos}</strong><span>${vis.semana.total} vistas</span></div>
        <div class="visita-box"><small>Este mes</small><strong>${vis.mes.unicos}</strong><span>${vis.mes.total} vistas</span></div>
        <div class="visita-box"><small>Este año</small><strong>${vis.anio.unicos}</strong><span>${vis.anio.total} vistas</span></div>
      </div>
      <p class="sub" style="margin-top:8px">El número grande indica visitantes únicos diarios (enmascarados con hash SHA-256 rotativo; nunca se guarda ninguna IP).</p>
    </div>

    <div class="stats-bloque">
      <div class="stats-bloque-head">
        <h3>Cierre de caja por método y moneda</h3>
      </div>
      ${st.pagosLista.length ? `
        <div class="stats-tabla-wrap">
          <table class="stats-tabla">
            <thead><tr><th>Método</th><th>Pedidos</th><th>Cobrado</th><th>Equiv. COP</th></tr></thead>
            <tbody>
              ${st.pagosLista.map(r => `<tr>
                <td>${esc(r.metodo)}</td>
                <td>${r.pedidos}</td>
                <td><strong>${esc(formatoMonedaResumen(r.totalMoneda, r.moneda))}</strong></td>
                <td>${dinero(r.totalCop)}</td>
              </tr>`).join("")}
            </tbody>
          </table>
        </div>` : `<p class="sub">No hay ventas registradas en este período.</p>`}
      <div class="stats-export-bar">
        <button type="button" class="btn" id="btnExportarCierrePdf">Descargar cierre PDF</button>
        <button type="button" class="btn-sec" id="btnExportarCierreCsv">Exportar Excel (CSV)</button>
        <button type="button" class="btn-sec" id="btnCopiarCierreWsp">Copiar resumen</button>
      </div>
    </div>

    ${st.serieLista.length ? `
      <div class="stats-bloque">
        <h3>Tendencia de ventas</h3>
        <div class="stats-barras">
          ${st.serieLista.map(([clave, val]) => {
            const pct = Math.max(6, Math.round((val / maxSerie) * 100));
            const label = clave.length === 10 ? clave.slice(5) : clave;
            return `<div class="barra-col" title="${esc(clave)}: ${dinero(val)}">
              <span class="barra-val">${val >= 1000 ? Math.round(val / 1000) + "k" : val}</span>
              <div class="barra-fill" style="height:${pct}%"></div>
              <small>${esc(label)}</small>
            </div>`;
          }).join("")}
        </div>
      </div>` : ""}

    <div class="stats-bloque">
      <div class="stats-bloque-head">
        <h3>Productos más vendidos</h3>
        <button type="button" class="btn-sec btn-mini" id="btnSyncProductoMes">★ Actualizar Producto del mes</button>
      </div>
      ${st.ranking.length ? `
        <div class="stats-ranking">
          ${st.ranking.slice(0, 8).map((r, i) => {
            const pct = Math.round((r.unidades / totalUnidadesRank) * 100);
            return `<div class="rank-fila">
              <span class="rank-pos">${i === 0 ? "★" : i + 1}</span>
              <div class="rank-info">
                <div class="rank-top"><strong>${esc(r.nombre)}</strong><span>${r.unidades} u. · ${dinero(r.ingresosCop)}</span></div>
                <div class="rank-bar"><div style="width:${Math.max(8, pct)}%"></div></div>
              </div>
            </div>`;
          }).join("")}
        </div>` : `<p class="sub">Aún no hay productos vendidos en este período.</p>`}
    </div>

    <div class="stats-bloque">
      <div class="stats-bloque-head">
        <h3>Facturas del período (${st.pedidosLista.length})</h3>
        ${sinFactura ? `<button type="button" class="btn-sec btn-mini" id="btnNumerarHistorico">Numerar ${sinFactura} anteriores</button>` : ""}
      </div>
      ${st.pedidosLista.length ? `
        <div class="stats-facturas-lista">
          ${st.pedidosLista.slice(0, 50).map(p => `
            <div class="fila-admin factura-row">
              <div class="item-info">
                <div class="nombre"><strong>${esc(facturaDe(p))}</strong> · ${esc(p.cliente?.nombre || "Cliente")}</div>
                <small>${esc(fechaPedido(p))} · ${dinero(num(p.total))} · ${esc(p.pago?.metodo || "")}</small>
              </div>
              <button type="button" class="btn-sec btn-mini" data-ver-factura="${esc(p.id)}">Ver / PDF</button>
            </div>`).join("")}
        </div>` : `<p class="sub">No hay facturas en este período.</p>`}
    </div>
  `;
}

// Exportar cierre de caja en CSV (abre directo en Excel)
function exportarCierreCsv() {
  const st = calcularEstadisticas(pedidosDuena, periodoStats);
  const filas = [
    ["Factura", "Fecha", "Cliente", "Telefono", "Estado", "Metodo Pago", "Moneda", "Subtotal COP", "Delivery COP", "Total COP", "Items"],
    ...st.pedidosLista.map(p => [
      facturaDe(p),
      fechaFacturaTexto(p),
      p.cliente?.nombre || "",
      p.cliente?.telefono || "",
      nombreEstado(p),
      p.pago?.metodo || "",
      p.pago?.moneda || "COP",
      num(p.subtotal),
      p.entrega?.tipo === "retiro" ? 0 : num(p.entrega?.precio),
      num(p.total),
      itemsDe(p).map(i => `${num(i.cant)}x ${i.nombre}${i.variante ? ` (${i.variante})` : ""}`).join(" | "),
    ]),
  ];
  const celdaCsv = v => {
    const s = String(v ?? "");
    const seguro = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
    return `"${seguro.replace(/"/g, '""')}"`;
  };
  const csv = "\uFEFF" + filas.map(f => f.map(celdaCsv).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `cierre-louze-${periodoStats}-${fechaLocalVE()}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  aviso("Cierre exportado en CSV (Excel)");
}

// Exportar cierre de caja en PDF elegante (canvas -> PDF)
async function exportarCierrePdf() {
  try {
    aviso("Generando reporte PDF de cierre de caja…");
    const st = calcularEstadisticas(pedidosDuena, periodoStats);
    const vis = resumirVisitas(visitasDiasNube);
    const W = 1240;
    const H = Math.max(1500, 980 + st.pagosLista.length * 54 + Math.min(8, st.ranking.length) * 48);
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const g = c.getContext("2d");

    g.fillStyle = "#fdf9f4";
    g.fillRect(0, 0, W, H);
    g.fillStyle = "#40030a";
    g.fillRect(0, 0, W, 210);
    g.fillStyle = "#e3c996";
    g.fillRect(0, 210, W, 8);

    const tienda = datos?.tienda?.nombre || "Louze";
    g.fillStyle = "#e3c996";
    g.font = "bold 46px Georgia, serif";
    g.fillText(`${tienda} — Cierre de Caja`, 64, 96);
    g.fillStyle = "#f8eee3";
    g.font = "25px sans-serif";
    g.fillText(`Período: ${st.rango.etiqueta}`, 64, 144);
    g.fillStyle = "#d9bcbf";
    g.font = "21px sans-serif";
    g.fillText(`Generado el ${new Date().toLocaleString("es-VE")}`, 64, 180);

    // KPIs
    let y = 260;
    const cajas = [
      ["VENTAS TOTALES", dinero(st.ventasCop), `${st.pedidosValidos} pedidos válidos`],
      ["TICKET PROMEDIO", dinero(st.ticketPromedioCop), `${st.unidadesVendidas} piezas vendidas`],
      ["DELIVERY", dinero(st.deliveryCop), `Productos: ${dinero(st.subtotalCop)}`],
      ["VISITAS (MES)", `${vis.mes.unicos} únicas`, `Hoy: ${vis.hoy.unicos} · Sem: ${vis.semana.unicos}`],
    ];
    const cw = (W - 128 - 36) / 4;
    cajas.forEach((box, idx) => {
      const bx = 64 + idx * (cw + 12);
      g.fillStyle = "#f6ede3";
      g.strokeStyle = "#d8c3a5";
      g.lineWidth = 2;
      g.fillRect(bx, y, cw, 145);
      g.strokeRect(bx, y, cw, 145);
      g.fillStyle = "#7a2433";
      g.font = "bold 17px sans-serif";
      g.fillText(box[0], bx + 18, y + 36);
      g.fillStyle = "#40030a";
      g.font = "bold 30px sans-serif";
      g.fillText(box[1], bx + 18, y + 86);
      g.fillStyle = "#563036";
      g.font = "19px sans-serif";
      g.fillText(box[2], bx + 18, y + 122);
    });

    // Desglose por método de pago
    y += 195;
    g.fillStyle = "#40030a";
    g.font = "bold 28px sans-serif";
    g.fillText("Desglose por método de pago y moneda", 64, y);
    y += 24;
    g.fillStyle = "#40030a";
    g.fillRect(64, y, W - 128, 48);
    g.fillStyle = "#e3c996";
    g.font = "bold 20px sans-serif";
    g.fillText("MÉTODO", 84, y + 31);
    g.textAlign = "center";
    g.fillText("PEDIDOS", 660, y + 31);
    g.textAlign = "right";
    g.fillText("COBRADO", 950, y + 31);
    g.fillText("EQUIV. COP", W - 84, y + 31);
    g.textAlign = "left";
    y += 48;

    st.pagosLista.forEach((r, idx) => {
      g.fillStyle = idx % 2 === 0 ? "#ffffff" : "#faf3eb";
      g.fillRect(64, y, W - 128, 50);
      g.fillStyle = "#2c0207";
      g.font = "22px sans-serif";
      g.fillText(r.metodo, 84, y + 33);
      g.textAlign = "center";
      g.fillText(String(r.pedidos), 660, y + 33);
      g.textAlign = "right";
      g.font = "bold 22px sans-serif";
      g.fillText(formatoMonedaResumen(r.totalMoneda, r.moneda), 950, y + 33);
      g.fillText(dinero(r.totalCop), W - 84, y + 33);
      g.textAlign = "left";
      y += 50;
    });

    // Ranking productos
    y += 56;
    g.fillStyle = "#40030a";
    g.font = "bold 28px sans-serif";
    g.fillText("Productos más vendidos", 64, y);
    y += 28;
    st.ranking.slice(0, 8).forEach((r, idx) => {
      g.fillStyle = "#2c0207";
      g.font = "22px sans-serif";
      g.fillText(`${idx + 1}. ${r.nombre}`, 74, y + 26);
      g.textAlign = "right";
      g.font = "bold 22px sans-serif";
      g.fillText(`${r.unidades} u. · ${dinero(r.ingresosCop)}`, W - 74, y + 26);
      g.textAlign = "left";
      y += 44;
    });

    g.fillStyle = "#40030a";
    g.fillRect(0, H - 72, W, 72);
    g.fillStyle = "#e3c996";
    g.font = "20px sans-serif";
    g.textAlign = "center";
    g.fillText(`${tienda} · Reporte automático de contabilidad y cierre de caja`, W / 2, H - 28);

    const dataUrl = c.toDataURL("image/jpeg", 0.92);
    const pdfBlob = await jpegDataUrlAPdfBlob(dataUrl);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(pdfBlob);
    a.download = `cierre-caja-louze-${periodoStats}-${fechaLocalVE()}.pdf`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    aviso("Cierre de caja descargado en PDF");
  } catch (e) {
    console.error("Error al generar PDF de cierre:", e);
    aviso("No se pudo generar el PDF del cierre.");
  }
}

async function numerarPedidosHistoricos() {
  const sinNum = (pedidosDuena || [])
    .filter(p => !(Number.isFinite(+p.facturaNumero) && +p.facturaNumero > 0))
    .sort((a, b) => msDe(a) - msDe(b));
  if (!sinNum.length) return aviso("Todos los pedidos ya tienen número de factura.");

  const maxExistente = Math.max(0, ...(pedidosDuena || []).map(p => Number(p.facturaNumero) || 0));
  aviso(`Numerando ${sinNum.length} pedidos…`);
  try {
    const { F, db } = await nube();
    const refCorr = F.doc(db, "contabilidad", "correlativo");
    // Reservar atómicamente el bloque completo de correlativos para evitar duplicados con compras en curso
    const inicio = await conTiempo(F.runTransaction(db, async tx => {
      const snap = await tx.get(refCorr);
      const actualDoc = snap.exists() && Number.isFinite(+snap.data().ultimo) ? +snap.data().ultimo : 0;
      const base = Math.max(actualDoc, maxExistente);
      const nuevoUltimo = base + sinNum.length;
      tx.set(refCorr, { ultimo: nuevoUltimo, actualizado: F.serverTimestamp() }, { merge: true });
      return base + 1;
    }), 15000);

    let actual = inicio - 1;
    for (const p of sinNum) {
      actual += 1;
      const fac = formatearNumeroFactura(actual);
      await conTiempo(F.updateDoc(F.doc(db, "pedidos", p.id), {
        facturaNumero: actual,
        factura: fac,
      }), 15000);
    }
    aviso(`¡Listo! Se asignaron facturas hasta ${formatearNumeroFactura(actual)}.`);
  } catch (e) {
    console.error("Error numerando histórico:", e);
    aviso("Error al numerar pedidos anteriores. Revisa tu conexión.");
  }
}

function inicializarEstadisticasUI() {
  const hoy = fechaLocalVE();
  if ($("#statsDesde") && !$("#statsDesde").value) $("#statsDesde").value = hoy;
  if ($("#statsHasta") && !$("#statsHasta").value) $("#statsHasta").value = hoy;

  $("#filtroStats")?.addEventListener("click", e => {
    const b = e.target.closest("[data-periodo]");
    if (!b) return;
    periodoStats = b.dataset.periodo;
    document.querySelectorAll("#filtroStats .chip").forEach(c => c.classList.toggle("activo", c === b));
    if ($("#rangoPersonalizadoStats")) $("#rangoPersonalizadoStats").hidden = periodoStats !== "personalizado";
    renderEstadisticas();
  });

  $("#statsDesde")?.addEventListener("change", renderEstadisticas);
  $("#statsHasta")?.addEventListener("change", renderEstadisticas);

  $("#contenidoEstadisticas")?.addEventListener("click", async e => {
    const btnFac = e.target.closest("[data-ver-factura]");
    if (btnFac) {
      const p = (pedidosDuena || []).find(x => x.id === btnFac.dataset.verFactura);
      if (p) abrirModalFactura(p);
      return;
    }
    if (e.target.id === "btnExportarCierrePdf") return exportarCierrePdf();
    if (e.target.id === "btnExportarCierreCsv") return exportarCierreCsv();
    if (e.target.id === "btnCopiarCierreWsp") {
      const st = calcularEstadisticas(pedidosDuena, periodoStats);
      const vis = resumirVisitas(visitasDiasNube);
      const texto = [
        `*Cierre de Caja ${datos.tienda.nombre} (${st.rango.etiqueta})*`,
        `• Pedidos válidos: ${st.pedidosValidos} (${st.unidadesVendidas} piezas)`,
        `• Ventas totales: ${dinero(st.ventasCop)}`,
        `• Delivery: ${dinero(st.deliveryCop)}`,
        ...st.pagosLista.map(r => `  - ${r.metodo}: ${formatoMonedaResumen(r.totalMoneda, r.moneda)} (${r.pedidos})`),
        `• Visitas: Hoy ${vis.hoy.unicos} | Semana ${vis.semana.unicos} | Mes ${vis.mes.unicos}`,
      ].join("\n");
      if (typeof copiar === "function") copiar(texto);
      return;
    }
    if (e.target.id === "btnSyncProductoMes") {
      e.target.disabled = true;
      await sincronizarDestacadosDesdePedidos(pedidosDuena, true);
      e.target.disabled = false;
      aviso("Producto del mes y Más vendidos actualizados en la tienda");
      return;
    }
    if (e.target.id === "btnNumerarHistorico") {
      e.target.disabled = true;
      await numerarPedidosHistoricos();
      e.target.disabled = false;
      return;
    }
    if (e.target.id === "copiarReglasFirestore") {
      const sn = $("#snippetReglasFirestore")?.textContent || "";
      if (sn && typeof copiar === "function") copiar(sn);
    }
  });
}
document.addEventListener("DOMContentLoaded", inicializarEstadisticasUI);

// js/jarvis.js — Asistente IA ("Louze IA / Jarvis") exclusivo para Acceso emprendedor
// Acceso completo al panel (productos, pedidos, gastos, tasas, delivery, pagos, tienda, portada, festividades y diseño visual)
// + Historial de conversaciones múltiples para retomar charlas sin sobrecargar un solo chat.

(() => {
  const MAX_FOTOS_JARVIS = 6;
  const MAX_CHATS = 30;
  const CLAVE_CHATS = "louze-jarvis-chats-v1";
  const BIENVENIDA = "¡Hola! Soy Louze IA. Háblame por voz o escríbeme para cargar productos (adjunta fotos con 📷), editar precios/stock, delivery, pagos, portada, festividades, colores/diseño de la tienda, gastos o consultar tu caja.";

  let chats = cargarChats();
  let chatActivoId = chats[0]?.id || null;
  if (!chatActivoId) {
    const inicial = crearObjetoChat();
    chats = [inicial];
    chatActivoId = inicial.id;
    guardarChats();
  }

  let fotosAdjuntas = [];
  let vozActiva = false;
  let enviando = false;
  let reconocimiento = null;
  let escuchando = false;

  function crearObjetoChat() {
    return {
      id: `chat-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      titulo: "Nueva conversación",
      actualizado: Date.now(),
      mensajes: [{ rol: "ia", texto: BIENVENIDA }],
    };
  }

  function cargarChats() {
    try {
      const raw = JSON.parse(localStorage.getItem(CLAVE_CHATS) || "[]");
      if (Array.isArray(raw)) return raw.filter(c => c && c.id && Array.isArray(c.mensajes)).slice(0, MAX_CHATS);
    } catch {}
    return [];
  }

  function guardarChats() {
    try {
      chats.sort((a, b) => (b.actualizado || 0) - (a.actualizado || 0));
      chats = chats.slice(0, MAX_CHATS);
      localStorage.setItem(CLAVE_CHATS, JSON.stringify(chats));
    } catch {}
  }

  function chatActual() {
    let c = chats.find(x => x.id === chatActivoId);
    if (!c) {
      c = chats[0] || crearObjetoChat();
      if (!chats.includes(c)) chats.unshift(c);
      chatActivoId = c.id;
      guardarChats();
    }
    return c;
  }

  function hoyVenezuelaISO() {
    const d = new Date(Date.now() - 4 * 3600000);
    return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
  }

  function normalizarTexto(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function buscarProducto(id, nombreBuscar) {
    const lista = datos?.productos || [];
    if (id !== undefined && id !== null && String(id).trim() !== "") {
      const exacto = lista.find(p => String(p.id) === String(id));
      if (exacto) return exacto;
    }
    const q = normalizarTexto(nombreBuscar);
    if (!q) return null;
    return (
      lista.find(p => normalizarTexto(p.nombre) === q) ||
      lista.find(p => normalizarTexto(p.nombre).includes(q)) ||
      lista.find(p => q.includes(normalizarTexto(p.nombre))) ||
      null
    );
  }

  function buscarPedido(id, numero, cliente) {
    const lista = typeof pedidosDuena !== "undefined" && Array.isArray(pedidosDuena) ? pedidosDuena : [];
    if (id) {
      const p = lista.find(x => String(x.id) === String(id));
      if (p) return p;
    }
    if (numero) {
      const nq = normalizarTexto(String(numero).replace(/^#/, ""));
      const p = lista.find(x =>
        normalizarTexto(x.numero || "").includes(nq) ||
        normalizarTexto(x.facturaNumero || x.factura || "").includes(nq)
      );
      if (p) return p;
    }
    if (cliente) {
      const cq = normalizarTexto(cliente);
      const p = lista.find(x => normalizarTexto(x.cliente?.nombre || x.nombre || "").includes(cq));
      if (p) return p;
    }
    return null;
  }

  function construirContexto() {
    const productos = (datos?.productos || []).slice(0, 70).map(p => ({
      id: p.id,
      nombre: p.nombre,
      categoria: p.categoria,
      precio: p.precio,
      precioUsd: typeof precioUsdDe === "function" ? precioUsdDe(p) : Number(p.precioUsd || 0),
      stock: p.stock,
      costo: p.costo || 0,
    }));
    const categorias = [...new Set((datos?.productos || []).map(p => p.categoria).filter(Boolean))];
    const pedidos = (typeof pedidosDuena !== "undefined" && Array.isArray(pedidosDuena) ? pedidosDuena : [])
      .slice(0, 12)
      .map(p => ({
        id: p.id,
        numero: p.numero || p.facturaNumero || p.id.slice(0, 6),
        cliente: p.cliente?.nombre || p.nombre || "Sin nombre",
        estado: typeof claveEstado === "function" ? claveEstado(p) : p.estado,
        total: p.total || 0,
      }));

    let resumenCaja = null;
    let topProductosMes = [];
    if (typeof calcularEstadisticas === "function" && typeof pedidosDuena !== "undefined") {
      try {
        const resumir = s => ({
          ventasCobradasCOP: s.ventasCop || 0,
          pedidosCobrados: s.pedidosValidos || 0,
          pedidosPendientesCobro: s.pedidosPendientesCobro || 0,
          pendientesCobroCOP: s.pendientesCobroCop || 0,
          productosCOP: s.subtotalCop || 0,
          deliveryCOP: s.deliveryCop || 0,
          costosProductosCOP: s.costoEstimadoCop || 0,
          gastosOperativosCOP: s.gastosOperativosCop || 0,
          balanceNetoCOP: s.gananciaNetaCop,
          ticketPromedioCOP: s.ticketPromedioCop || 0,
          unidadesVendidas: s.unidadesVendidas || 0,
          cierrePorMetodo: (s.pagosLista || []).map(x => ({ metodo: x.nombre, pedidos: x.pedidos, totalCOP: x.totalCop })),
        });
        const hoy = calcularEstadisticas(pedidosDuena, "hoy");
        const sem = calcularEstadisticas(pedidosDuena, "semana");
        const mes = calcularEstadisticas(pedidosDuena, "mes");
        const anio = calcularEstadisticas(pedidosDuena, "anio");
        resumenCaja = {
          hoy: resumir(hoy),
          semana: resumir(sem),
          mes: resumir(mes),
          anio: resumir(anio),
        };
        topProductosMes = (mes.ranking || []).slice(0, 6).map(r => ({
          nombre: r.nombre,
          unidades: r.unidades,
          ingresosCOP: r.ingresosCop,
        }));
      } catch {}
    }

    let visitas = null;
    if (typeof resumirVisitas === "function" && typeof visitasDiasNube !== "undefined") {
      try { visitas = resumirVisitas(visitasDiasNube); } catch {}
    }

    const gastosRecientes = typeof obtenerGastosOperativos === "function"
      ? obtenerGastosOperativos().slice(0, 10)
      : [];

    return {
      fechaHoyVenezuela: hoyVenezuelaISO(),
      totalProductos: (datos?.productos || []).length,
      categorias,
      productos,
      tasas: datos?.tasas || {},
      zonasDelivery: (datos?.zonas || []).slice(0, 25),
      metodosPago: (datos?.pagos || []).slice(0, 15).map(p => ({ nombre: p.nombre, moneda: p.moneda, datos: p.datos })),
      tienda: {
        nombre: datos?.tienda?.nombre,
        whatsapp: datos?.tienda?.whatsapp,
        instagram: datos?.tienda?.instagram,
        tiktok: datos?.tienda?.tiktok,
        retiro: datos?.tienda?.retiro,
        puntoRetiro: datos?.tienda?.puntoRetiro,
        horarioRetiro: datos?.tienda?.horarioRetiro,
        notaActiva: !!datos?.tienda?.notaActiva,
        notaEtiqueta: datos?.tienda?.notaEtiqueta || "Nota de Louze",
        notaTexto: datos?.tienda?.notaTexto || "",
      },
      nosotros: datos?.nosotros || {},
      heroSlides: (datos?.heroSlides || []).slice(0, 8),
      disenoActual: datos?.diseno || null,
      festividadModo: typeof modoFestividad === "function" ? modoFestividad() : (datos?.tienda?.festividad || "auto"),
      festividadActiva: typeof festividadActiva === "function" ? festividadActiva() : "ninguna",
      pedidosRecientes: pedidos,
      resumenCaja,
      topProductosMes,
      visitas,
      gastosRecientes,
      fotosAdjuntas: fotosAdjuntas.length,
    };
  }

  function hablar(texto) {
    if (!vozActiva || !("speechSynthesis" in window) || !texto) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(texto).replace(/[*_#`]/g, ""));
      u.lang = "es-ES";
      u.rate = 1.05;
      window.speechSynthesis.speak(u);
    } catch {}
  }

  function comprimirImagenDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("No se pudo leer la imagen"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => resolve(reader.result);
        img.onload = () => {
          const max = 1200;
          const escImg = Math.min(1, max / Math.max(img.width || 1, img.height || 1));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(img.width * escImg));
          canvas.height = Math.max(1, Math.round(img.height * escImg));
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.84));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function subirFotosAdjuntas(idProd) {
    const urls = [];
    for (let i = 0; i < fotosAdjuntas.length; i++) {
      const src = fotosAdjuntas[i];
      if (typeof subirFotoProductoStorage === "function" && src.startsWith("data:")) {
        try {
          const url = await subirFotoProductoStorage(src, `prod_${idProd}_${Date.now()}_${i + 1}.jpg`);
          urls.push(url);
        } catch {
          urls.push(src);
        }
      } else {
        urls.push(src);
      }
    }
    return urls;
  }

  async function ejecutarAccion(acc) {
    const tipo = acc?.tipo;
    const d = acc?.datos || {};

    if (tipo === "crear_producto") {
      const nombre = String(d.nombre || "").trim();
      const precio = Math.max(0, Math.round(Number(d.precio || 0)));
      const precioUsd = Math.max(0, Math.round((Number(d.precioUsd || 0) || 0) * 100) / 100);
      if (!nombre || (precio <= 0 && precioUsd <= 0)) throw new Error("Falta nombre o precio válido para crear el producto.");
      const idProd = Math.max(Date.now(), ...(datos.productos || []).map(p => (Number(p.id) || 0) + 1));
      const imagenes = fotosAdjuntas.length ? await subirFotosAdjuntas(idProd) : [];
      const nuevo = {
        id: idProd,
        nombre,
        categoria: String(d.categoria || "Accesorios").trim(),
        precio,
        precioUsd,
        stock: Math.max(0, Math.floor(Number(d.stock ?? 1))),
        costo: Math.max(0, Math.round(Number(d.costo || 0))),
        descripcion: String(d.descripcion || "").trim(),
        variantes: Array.isArray(d.variantes) ? d.variantes.map(v => String(v).trim()).filter(Boolean) : [],
        personaliza: ["", "corazon", "llavero", "polaroid9"].includes(d.personaliza) ? d.personaliza : "",
        imagenes,
      };
      datos.productos.push(nuevo);
      guardarDatos();
      if (typeof guardarProductosNube === "function") await guardarProductosNube(datos.productos);
      if (fotosAdjuntas.length) { fotosAdjuntas = []; renderFotosJarvis(); }
      if (typeof renderAdminProductos === "function") renderAdminProductos();
      if (typeof renderCatalogo === "function") renderCatalogo();
      if (typeof renderChips === "function") renderChips();
      if (typeof renderHeroYDestacados === "function") renderHeroYDestacados();
      return `Producto "${nuevo.nombre}" creado (${imagenes.length} foto${imagenes.length === 1 ? "" : "s"}).`;
    }

    if (tipo === "actualizar_producto") {
      const p = buscarProducto(d.id, d.nombreBuscar || d.nombre);
      if (!p) throw new Error(`No encontré el producto "${d.nombreBuscar || d.nombre || ""}".`);
      const c = d.cambios || d;
      if (c.nombre !== undefined) p.nombre = String(c.nombre).trim();
      if (c.categoria !== undefined) p.categoria = String(c.categoria).trim();
      if (c.precio !== undefined && Number(c.precio) >= 0) p.precio = Math.round(Number(c.precio));
      if (c.precioUsd !== undefined && Number(c.precioUsd) >= 0) p.precioUsd = Math.round(Number(c.precioUsd) * 100) / 100;
      if (c.stock !== undefined && Number.isFinite(Number(c.stock))) p.stock = Math.max(0, Math.floor(Number(c.stock)));
      if (c.costo !== undefined && Number.isFinite(Number(c.costo))) p.costo = Math.max(0, Math.round(Number(c.costo)));
      if (c.descripcion !== undefined) p.descripcion = String(c.descripcion).trim();
      if (Array.isArray(c.variantes)) p.variantes = c.variantes.map(v => String(v).trim()).filter(Boolean);
      if (fotosAdjuntas.length) {
        const nuevasUrls = await subirFotosAdjuntas(p.id);
        p.imagenes = [...(p.imagenes || []), ...nuevasUrls].slice(0, MAX_FOTOS_JARVIS);
        fotosAdjuntas = [];
        renderFotosJarvis();
      }
      guardarDatos();
      if (typeof guardarProductosNube === "function") await guardarProductosNube(datos.productos);
      if (typeof renderAdminProductos === "function") renderAdminProductos();
      if (typeof renderCatalogo === "function") renderCatalogo();
      if (typeof renderChips === "function") renderChips();
      if (typeof renderHeroYDestacados === "function") renderHeroYDestacados();
      return `Producto "${p.nombre}" actualizado en la nube.`;
    }

    if (tipo === "eliminar_producto") {
      const p = buscarProducto(d.id, d.nombreBuscar || d.nombre);
      if (!p) throw new Error(`No encontré el producto "${d.nombreBuscar || d.nombre || ""}".`);
      datos.productos = datos.productos.filter(x => String(x.id) !== String(p.id));
      guardarDatos();
      if (typeof guardarProductosNube === "function") await guardarProductosNube(datos.productos);
      if (typeof renderAdminProductos === "function") renderAdminProductos();
      if (typeof renderCatalogo === "function") renderCatalogo();
      if (typeof renderChips === "function") renderChips();
      return `Producto "${p.nombre}" eliminado del catálogo.`;
    }

    if (tipo === "registrar_gasto") {
      const monto = Math.round(Number(d.monto || 0));
      if (!Number.isFinite(monto) || monto <= 0) throw new Error("El monto del gasto debe ser mayor a 0.");
      const categoriasValidas = ["Publicidad", "Packing", "Insumos", "Envíos", "Servicios", "Otros"];
      const cat = categoriasValidas.includes(d.categoria) ? d.categoria : "Otros";
      const nuevo = {
        id: `g-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        fecha: /^\d{4}-\d{2}-\d{2}$/.test(d.fecha || "") ? d.fecha : hoyVenezuelaISO(),
        categoria: cat,
        descripcion: String(d.descripcion || d.concepto || cat).trim(),
        monto,
      };
      if (typeof obtenerGastosOperativos === "function" && typeof establecerGastosOperativos === "function") {
        establecerGastosOperativos([nuevo, ...obtenerGastosOperativos()], true);
        if (typeof renderEstadisticas === "function") renderEstadisticas();
      }
      return `Gasto de COP ${monto.toLocaleString("es-CO")} registrado en ${cat}.`;
    }

    if (tipo === "actualizar_tasas") {
      const usd = Number(d.usd ?? d.copPorUsd);
      const bs = Number(d.bs ?? d.bsPorUsd);
      if (Number.isFinite(usd) && usd > 0) datos.tasas.usd = usd;
      if (Number.isFinite(bs) && bs > 0) datos.tasas.bs = bs;
      guardarDatos();
      if (typeof guardarTasasNube === "function") await guardarTasasNube(datos.tasas);
      if (typeof renderAdminPagos === "function") renderAdminPagos();
      if (typeof renderCatalogo === "function") renderCatalogo();
      return "Tasas de cambio actualizadas en la nube.";
    }

    if (tipo === "cambiar_festividad") {
      const clave = String(d.festividad || "").trim();
      if (typeof seleccionarFestividad === "function") {
        await seleccionarFestividad(clave);
        return `Festividad cambiada a "${clave}".`;
      }
      throw new Error("No se encontró el controlador de festividades.");
    }

    if (tipo === "cambiar_estado_pedido") {
      const estadosValidos = ["nuevo", "confirmado", "pagado", "camino", "entregado", "cancelado"];
      const nuevoEstado = String(d.estado || "").toLowerCase();
      if (!estadosValidos.includes(nuevoEstado)) throw new Error(`Estado inválido: ${nuevoEstado}`);
      const pedidoObj = buscarPedido(d.id, d.numero, d.cliente);
      if (!pedidoObj) throw new Error("No encontré ese pedido en los pedidos cargados.");
      const { F, db } = await nube();
      const patch = { estado: nuevoEstado, actualizado: F.serverTimestamp() };
      if (nuevoEstado === "entregado") patch.entregadoEn = F.serverTimestamp();
      else if (pedidoObj.entregadoEn) patch.entregadoEn = null;

      if (typeof ajustarStockPorItems === "function" && typeof itemsDe === "function") {
        if (nuevoEstado === "cancelado") {
          if (pedidoObj.stockDescontado) {
            const res = await ajustarStockPorItems(pedidoObj.stockDescontadoDetalle?.length ? pedidoObj.stockDescontadoDetalle : itemsDe(pedidoObj), +1);
            if (res.ok) { patch.stockDescontado = false; patch.stockDescontadoDetalle = []; }
          }
          try { await F.deleteDoc(F.doc(db, "reservas_stock", pedidoObj.id)); } catch {}
        } else if (["confirmado", "pagado", "camino", "entregado"].includes(nuevoEstado) && !pedidoObj.stockDescontado) {
          const res = await ajustarStockPorItems(itemsDe(pedidoObj), -1);
          if (res.ok && res.ajustes.length) { patch.stockDescontado = true; patch.stockDescontadoDetalle = res.ajustes; }
          try { await F.deleteDoc(F.doc(db, "reservas_stock", pedidoObj.id)); } catch {}
        }
      }
      await conTiempo(F.updateDoc(F.doc(db, "pedidos", pedidoObj.id), patch), 20000);
      return `Pedido ${pedidoObj.numero || pedidoObj.id.slice(0, 6)} marcado como "${nuevoEstado}".`;
    }

    if (tipo === "guardar_zonas_delivery") {
      const op = String(d.operacion || "agregar").toLowerCase();
      const nombre = String(d.nombre || "").trim();
      const precio = Math.max(0, Math.round(Number(d.precio || 0)));
      if (!nombre) throw new Error("Indica el nombre de la zona de delivery.");
      datos.zonas = Array.isArray(datos.zonas) ? datos.zonas : [];
      const idx = datos.zonas.findIndex(z => normalizarTexto(z.nombre) === normalizarTexto(nombre));
      if (op === "eliminar") {
        if (idx === -1) throw new Error(`No encontré la zona "${nombre}".`);
        datos.zonas.splice(idx, 1);
      } else if (idx !== -1) {
        datos.zonas[idx].precio = precio;
      } else {
        datos.zonas.push({ nombre, precio });
      }
      guardarDatos();
      if (typeof guardarZonasNube === "function") await guardarZonasNube(datos.zonas);
      if (typeof renderAdminZonas === "function") renderAdminZonas();
      return `Zona de delivery "${nombre}" ${op === "eliminar" ? "eliminada" : "guardada"}.`;
    }

    if (tipo === "guardar_pagos") {
      const op = String(d.operacion || "agregar").toLowerCase();
      const nombre = String(d.nombre || "").trim();
      if (!nombre) throw new Error("Indica el nombre del método de pago.");
      datos.pagos = Array.isArray(datos.pagos) ? datos.pagos : [];
      const idx = datos.pagos.findIndex(p => normalizarTexto(p.nombre) === normalizarTexto(nombre));
      if (op === "eliminar") {
        if (idx === -1) throw new Error(`No encontré el método "${nombre}".`);
        datos.pagos.splice(idx, 1);
      } else {
        const moneda = ["COP", "USD", "BS"].includes(String(d.moneda || "").toUpperCase()) ? String(d.moneda).toUpperCase() : "COP";
        const item = { nombre, moneda, datos: String(d.datos || "").trim() };
        if (idx !== -1) datos.pagos[idx] = { ...datos.pagos[idx], ...item };
        else datos.pagos.push(item);
      }
      guardarDatos();
      if (typeof guardarTiendaNube === "function") await guardarTiendaNube(datos.tienda);
      if (typeof renderAdminPagos === "function") renderAdminPagos();
      return `Método de pago "${nombre}" ${op === "eliminar" ? "eliminado" : "guardado"}.`;
    }

    if (tipo === "actualizar_nosotros") {
      datos.nosotros = datos.nosotros || {};
      ["historia", "mision", "valores", "cierre"].forEach(k => {
        if (d[k] !== undefined) datos.nosotros[k] = String(d[k]).trim();
      });
      guardarDatos();
      if (typeof guardarTiendaNube === "function") await guardarTiendaNube(datos.tienda);
      if (typeof renderAdminNosotros === "function") renderAdminNosotros();
      if (typeof renderTodo === "function") renderTodo();
      return "Sección Quiénes somos actualizada en la nube.";
    }

    if (tipo === "actualizar_tienda") {
      datos.tienda = datos.tienda || {};
      ["nombre", "whatsapp", "instagram", "tiktok", "puntoRetiro", "horarioRetiro", "mapaRetiro", "notaEtiqueta", "notaTexto"].forEach(k => {
        if (d[k] !== undefined) datos.tienda[k] = String(d[k]).trim();
      });
      if (typeof d.retiro === "boolean") datos.tienda.retiro = d.retiro;
      if (typeof d.notaActiva === "boolean") datos.tienda.notaActiva = d.notaActiva;
      guardarDatos();
      if (typeof guardarTiendaNube === "function") await guardarTiendaNube(datos.tienda);
      if (typeof llenarConfig === "function") llenarConfig();
      if (typeof renderTodo === "function") renderTodo();
      return "Datos de la tienda actualizados en la nube.";
    }

    if (tipo === "actualizar_hero") {
      const op = String(d.operacion || "agregar").toLowerCase();
      datos.heroSlides = Array.isArray(datos.heroSlides) ? datos.heroSlides : [];
      if (op === "eliminar") {
        const idx = Math.max(0, Math.floor(Number(d.indice ?? datos.heroSlides.length - 1)));
        if (!datos.heroSlides[idx]) throw new Error("No encontré ese banner de portada.");
        datos.heroSlides.splice(idx, 1);
      } else {
        const slide = {
          badge: String(d.badge || "Destacado").trim(),
          titulo: String(d.titulo || "Brilla con Louze").trim(),
          texto: String(d.texto || "").trim(),
          cta: String(d.cta || "Ver catálogo").trim(),
        };
        if (op === "actualizar" && datos.heroSlides[Number(d.indice)]) {
          datos.heroSlides[Number(d.indice)] = { ...datos.heroSlides[Number(d.indice)], ...slide };
        } else {
          datos.heroSlides.push(slide);
        }
      }
      guardarDatos();
      if (typeof guardarTiendaNube === "function") await guardarTiendaNube(datos.tienda);
      if (typeof renderAdminHeroSlides === "function") renderAdminHeroSlides();
      if (typeof renderHeroYDestacados === "function") renderHeroYDestacados();
      return "Portada principal actualizada en la nube.";
    }

    if (tipo === "actualizar_diseno") {
      if (d.restaurar) {
        datos.diseno = null;
      } else {
        const actual = datos.diseno && typeof datos.diseno === "object" ? { ...datos.diseno } : {};
        ["fondo", "superficie", "hundido", "borde", "oro", "crema", "texto2"].forEach(k => {
          if (typeof d[k] === "string" && /^#[0-9a-f]{3,8}$/i.test(d[k].trim())) actual[k] = d[k].trim();
        });
        if (Number.isFinite(Number(d.radioTarjetas))) actual.radioTarjetas = Math.round(Number(d.radioTarjetas));
        datos.diseno = actual;
      }
      guardarDatos();
      if (typeof aplicarDisenoPersonalizado === "function") aplicarDisenoPersonalizado(datos.diseno);
      if (typeof guardarTiendaNube === "function") await guardarTiendaNube(datos.tienda);
      return d.restaurar ? "Diseño original de Louze restaurado." : "Nuevo diseño visual aplicado y guardado para toda la tienda.";
    }

    throw new Error(`Acción no reconocida: ${tipo}`);
  }

  function renderFotosJarvis() {
    const cont = $("#jarvisFotosPreview");
    if (!cont) return;
    if (!fotosAdjuntas.length) {
      cont.innerHTML = "";
      cont.hidden = true;
      return;
    }
    cont.hidden = false;
    cont.innerHTML = fotosAdjuntas
      .map((src, i) => `<span class="jarvis-thumb"><img src="${src}" alt="Foto ${i + 1}"><button type="button" data-quitar-foto="${i}" aria-label="Quitar foto">×</button></span>`)
      .join("");
  }

  function formatearFechaChat(ms) {
    try {
      return new Date(ms || Date.now()).toLocaleString("es-VE", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
    } catch { return ""; }
  }

  function renderHistorialLista() {
    const cont = $("#jarvisHistorialLista");
    if (!cont) return;
    cont.innerHTML = chats.map(c => {
      const activo = c.id === chatActivoId;
      const total = Math.max(0, (c.mensajes?.length || 1) - 1);
      return `<div class="jarvis-hist-item ${activo ? "activo" : ""}">
        <button type="button" class="jarvis-hist-open" data-abrir-chat="${esc(c.id)}">
          <strong>${esc(c.titulo || "Conversación")}</strong>
          <small>${formatearFechaChat(c.actualizado)} · ${total} msg</small>
        </button>
        <button type="button" class="jarvis-hist-del" data-borrar-chat="${esc(c.id)}" title="Borrar conversación" aria-label="Borrar conversación"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 6h11M8 6V4.5h4V6M6.5 6l.7 9.5a1 1 0 0 0 1 .9h3.6a1 1 0 0 0 1-.9L13.5 6"/></svg></button>
      </div>`;
    }).join("");
  }

  function agregarBurbujaDOM(rol, texto, acciones = [], guardarEnChat = false) {
    const lista = $("#jarvisMensajes");
    if (!lista) return null;
    const div = document.createElement("div");
    div.className = `jarvis-msg ${rol}`;
    div.innerHTML = `<div class="jarvis-burbuja">${esc(texto).replace(/\n/g, "<br>")}</div>`;

    if (rol === "ia" && Array.isArray(acciones) && acciones.length) {
      const card = document.createElement("div");
      card.className = "jarvis-acciones-card";
      card.innerHTML = `
        <div class="jarvis-acc-titulo">Acción propuesta (${acciones.length}):</div>
        <ul class="jarvis-acc-lista">${acciones.map(a => `<li>${esc(a.resumen || a.tipo)}</li>`).join("")}</ul>
        <div class="jarvis-acc-btns">
          <button type="button" class="btn jarvis-confirmar">✓ Confirmar y aplicar</button>
          <button type="button" class="btn-sec jarvis-cancelar">Cancelar</button>
        </div>
      `;
      card.querySelector(".jarvis-cancelar").addEventListener("click", () => {
        card.innerHTML = `<span class="jarvis-acc-estado">Acción cancelada.</span>`;
      });
      card.querySelector(".jarvis-confirmar").addEventListener("click", async e => {
        const btn = e.currentTarget;
        btn.disabled = true;
        btn.textContent = "Aplicando…";
        const resultados = [];
        try {
          for (const a of acciones) resultados.push(await ejecutarAccion(a));
          const resumenOk = `✓ ${resultados.join(" · ")}`;
          card.innerHTML = `<span class="jarvis-acc-estado ok">${esc(resumenOk)}</span>`;
          const chat = chatActual();
          chat.mensajes.push({ rol: "ia", texto: resumenOk });
          chat.actualizado = Date.now();
          guardarChats();
          renderHistorialLista();
          if (typeof aviso === "function") aviso(resultados[0] || "Listo");
          hablar("Listo, cambios aplicados en tu tienda.");
        } catch (err) {
          btn.disabled = false;
          btn.textContent = "✓ Reintentar";
          agregarBurbujaDOM("ia", `No pude completar la acción: ${err.message || "Error inesperado"}`, [], true);
        }
      });
      div.appendChild(card);
    }

    if (guardarEnChat) {
      const chat = chatActual();
      chat.mensajes.push({ rol, texto });
      if (rol === "yo" && (chat.titulo === "Nueva conversación" || !chat.titulo)) {
        chat.titulo = texto.split("\n")[0].slice(0, 42);
      }
      chat.actualizado = Date.now();
      guardarChats();
      renderHistorialLista();
    }

    lista.appendChild(div);
    lista.scrollTop = lista.scrollHeight;
    return div;
  }

  function renderChatActual() {
    const lista = $("#jarvisMensajes");
    if (!lista) return;
    lista.innerHTML = "";
    const chat = chatActual();
    (chat.mensajes || []).forEach(m => agregarBurbujaDOM(m.rol, m.texto, [], false));
    renderHistorialLista();
  }

  function crearNuevoChat() {
    const nuevo = crearObjetoChat();
    chats.unshift(nuevo);
    chatActivoId = nuevo.id;
    guardarChats();
    renderChatActual();
    const drawer = $("#jarvisHistorialDrawer");
    if (drawer) drawer.hidden = true;
    $("#jarvisInput")?.focus();
  }

  async function enviarMensaje(textoOpcional) {
    if (enviando) return;
    const inp = $("#jarvisInput");
    const texto = String(textoOpcional ?? inp?.value ?? "").trim();
    if (!texto) return;

    if (inp && textoOpcional === undefined) inp.value = "";
    const chat = chatActual();
    const historialParaIA = (chat.mensajes || [])
      .slice(-8)
      .map(m => ({ rol: m.rol === "yo" ? "user" : "model", texto: m.texto }));

    agregarBurbujaDOM("yo", texto + (fotosAdjuntas.length ? `\n[📷 ${fotosAdjuntas.length} foto(s) adjunta(s)]` : ""), [], true);
    const pensando = agregarBurbujaDOM("ia", "Pensando…", [], false);
    enviando = true;

    try {
      const base = typeof BACKEND_URL === "string" ? BACKEND_URL : "https://louzesc27backend.vercel.app";
      const resp = await fetch(`${base}/api/agente`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mensaje: texto,
          historial: historialParaIA,
          contexto: construirContexto(),
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (pensando) pensando.remove();

      if (!resp.ok) {
        agregarBurbujaDOM("ia", data.detalle || data.error || "Hubo un error conectando con Louze IA.", [], true);
        return;
      }

      const respuesta = data.respuesta || "Listo.";
      const acciones = Array.isArray(data.acciones) ? data.acciones : [];
      agregarBurbujaDOM("ia", respuesta, acciones, true);
      hablar(respuesta);
    } catch {
      if (pensando) pensando.remove();
      agregarBurbujaDOM("ia", "No pude conectar con el servidor de IA. Revisa tu conexión e inténtalo de nuevo.", [], false);
    } finally {
      enviando = false;
    }
  }

  function configurarVoz() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const btnMic = $("#jarvisMic");
    if (!btnMic) return;
    if (!SpeechRec) { btnMic.hidden = true; return; }
    btnMic.addEventListener("click", () => {
      if (escuchando && reconocimiento) { reconocimiento.stop(); return; }
      reconocimiento = new SpeechRec();
      reconocimiento.lang = "es-VE";
      reconocimiento.interimResults = true;
      reconocimiento.continuous = false;
      escuchando = true;
      btnMic.classList.add("escuchando");
      const inp = $("#jarvisInput");
      reconocimiento.onresult = e => {
        const trans = Array.from(e.results).map(r => r[0]?.transcript || "").join("");
        if (inp) inp.value = trans;
      };
      reconocimiento.onerror = () => { escuchando = false; btnMic.classList.remove("escuchando"); };
      reconocimiento.onend = () => {
        escuchando = false;
        btnMic.classList.remove("escuchando");
        if (inp?.value.trim()) enviarMensaje();
      };
      reconocimiento.start();
    });
  }

  function inicializarJarvis() {
    const btnAbrir = $("#btnAbrirJarvis");
    const panel = $("#jarvisPanel");
    if (!btnAbrir || !panel) return;

    renderChatActual();

    btnAbrir.addEventListener("click", () => {
      panel.hidden = false;
      btnAbrir.hidden = true;
      renderChatActual();
      $("#jarvisInput")?.focus();
    });
    $("#jarvisCerrar")?.addEventListener("click", () => {
      panel.hidden = true;
      btnAbrir.hidden = false;
    });

    $("#jarvisHistorialBtn")?.addEventListener("click", () => {
      const d = $("#jarvisHistorialDrawer");
      if (!d) return;
      d.hidden = !d.hidden;
      if (!d.hidden) renderHistorialLista();
    });
    $("#jarvisNuevoChat")?.addEventListener("click", crearNuevoChat);
    $("#jarvisNuevoChat2")?.addEventListener("click", crearNuevoChat);

    $("#jarvisHistorialLista")?.addEventListener("click", e => {
      const btnAbrirChat = e.target.closest("[data-abrir-chat]");
      if (btnAbrirChat) {
        chatActivoId = btnAbrirChat.dataset.abrirChat;
        renderChatActual();
        const d = $("#jarvisHistorialDrawer");
        if (d) d.hidden = true;
        return;
      }
      const btnDel = e.target.closest("[data-borrar-chat]");
      if (btnDel) {
        const idBorrar = btnDel.dataset.borrarChat;
        chats = chats.filter(c => c.id !== idBorrar);
        if (!chats.length) chats.push(crearObjetoChat());
        if (chatActivoId === idBorrar) chatActivoId = chats[0].id;
        guardarChats();
        renderChatActual();
      }
    });

    $("#jarvisVozToggle")?.addEventListener("click", e => {
      vozActiva = !vozActiva;
      e.currentTarget.classList.toggle("on", vozActiva);
      e.currentTarget.title = vozActiva ? "Respuesta con voz activada" : "Activar respuesta con voz";
      if (!vozActiva && "speechSynthesis" in window) window.speechSynthesis.cancel();
    });

    $("#jarvisForm")?.addEventListener("submit", e => { e.preventDefault(); enviarMensaje(); });
    $("#jarvisSugerencias")?.addEventListener("click", e => {
      const b = e.target.closest("[data-jarvis-prompt]");
      if (b) enviarMensaje(b.dataset.jarvisPrompt);
    });

    $("#jarvisFotoBtn")?.addEventListener("click", () => $("#jarvisFotoInput")?.click());
    $("#jarvisFotoInput")?.addEventListener("change", async e => {
      const archivos = Array.from(e.target.files || []).slice(0, MAX_FOTOS_JARVIS - fotosAdjuntas.length);
      for (const f of archivos) {
        try { fotosAdjuntas.push(await comprimirImagenDataUrl(f)); } catch {}
      }
      e.target.value = "";
      renderFotosJarvis();
    });

    $("#jarvisFotosPreview")?.addEventListener("click", e => {
      const b = e.target.closest("[data-quitar-foto]");
      if (!b) return;
      fotosAdjuntas.splice(Number(b.dataset.quitarFoto), 1);
      renderFotosJarvis();
    });

    configurarVoz();
  }

  inicializarJarvis();
})();

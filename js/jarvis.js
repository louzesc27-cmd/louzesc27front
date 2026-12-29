// js/jarvis.js — Asistente IA ("Louze IA / Jarvis") exclusivo para Acceso emprendedor
// Permite hablar por voz o texto, adjuntar fotos de productos y ejecutar acciones reales con confirmación.

(() => {
  const MAX_FOTOS_JARVIS = 6;
  const historial = [];
  let fotosAdjuntas = []; // Array de dataURL comprimidos
  let vozActiva = false;
  let enviando = false;
  let reconocimiento = null;
  let escuchando = false;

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
    const productos = (datos?.productos || []).slice(0, 80).map(p => ({
      id: p.id,
      nombre: p.nombre,
      categoria: p.categoria,
      precio: p.precio,
      stock: p.stock,
      costo: p.costo || 0,
    }));
    const categorias = [...new Set((datos?.productos || []).map(p => p.categoria).filter(Boolean))];
    const pedidos = (typeof pedidosDuena !== "undefined" && Array.isArray(pedidosDuena) ? pedidosDuena : [])
      .slice(0, 15)
      .map(p => ({
        id: p.id,
        numero: p.numero || p.facturaNumero || p.id.slice(0, 6),
        cliente: p.cliente?.nombre || p.nombre || "Sin nombre",
        estado: typeof claveEstado === "function" ? claveEstado(p) : p.estado,
        total: p.total || 0,
      }));

    let resumenCaja = null;
    if (typeof calcularEstadisticas === "function" && typeof pedidosDuena !== "undefined") {
      try {
        const hoy = calcularEstadisticas(pedidosDuena, "hoy");
        const sem = calcularEstadisticas(pedidosDuena, "semana");
        const mes = calcularEstadisticas(pedidosDuena, "mes");
        resumenCaja = {
          hoy: { cobradoCOP: hoy.ingresosCobrados, pedidosCobrados: hoy.pedidosCobrados, gastosCOP: hoy.gastosOperativos, netoCOP: hoy.balanceNeto },
          semana: { cobradoCOP: sem.ingresosCobrados, pedidosCobrados: sem.pedidosCobrados, gastosCOP: sem.gastosOperativos, netoCOP: sem.balanceNeto },
          mes: { cobradoCOP: mes.ingresosCobrados, pedidosCobrados: mes.pedidosCobrados, gastosCOP: mes.gastosOperativos, netoCOP: mes.balanceNeto },
        };
      } catch {}
    }

    return {
      fechaHoyVenezuela: hoyVenezuelaISO(),
      totalProductos: (datos?.productos || []).length,
      categorias,
      productos,
      tasas: datos?.tasas || {},
      festividadModo: typeof modoFestividad === "function" ? modoFestividad() : (datos?.tienda?.festividad || "auto"),
      festividadActiva: typeof festividadActiva === "function" ? festividadActiva() : "ninguna",
      pedidosRecientes: pedidos,
      resumenCaja,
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
      if (!nombre || precio <= 0) throw new Error("Falta nombre o precio válido para crear el producto.");
      const idProd = Math.max(Date.now(), ...(datos.productos || []).map(p => (Number(p.id) || 0) + 1));
      const imagenes = fotosAdjuntas.length ? await subirFotosAdjuntas(idProd) : [];
      const nuevo = {
        id: idProd,
        nombre,
        categoria: String(d.categoria || "Accesorios").trim(),
        precio,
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
      if (c.precio !== undefined && Number(c.precio) > 0) p.precio = Math.round(Number(c.precio));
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

  function agregarBurbuja(rol, texto, acciones = []) {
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
          for (const a of acciones) {
            resultados.push(await ejecutarAccion(a));
          }
          card.innerHTML = `<span class="jarvis-acc-estado ok">✓ ${esc(resultados.join(" · "))}</span>`;
          if (typeof aviso === "function") aviso(resultados[0] || "Listo");
          hablar("Listo, cambios aplicados en tu tienda.");
        } catch (err) {
          btn.disabled = false;
          btn.textContent = "✓ Reintentar";
          agregarBurbuja("ia", `No pude completar la acción: ${err.message || "Error inesperado"}`);
        }
      });
      div.appendChild(card);
    }

    lista.appendChild(div);
    lista.scrollTop = lista.scrollHeight;
    return div;
  }

  async function enviarMensaje(textoOpcional) {
    if (enviando) return;
    const inp = $("#jarvisInput");
    const texto = String(textoOpcional ?? inp?.value ?? "").trim();
    if (!texto) return;

    if (inp && textoOpcional === undefined) inp.value = "";
    agregarBurbuja("yo", texto + (fotosAdjuntas.length ? `\n[📷 ${fotosAdjuntas.length} foto(s) adjunta(s)]` : ""));
    const pensando = agregarBurbuja("ia", "Pensando…");
    enviando = true;

    try {
      const base = typeof BACKEND_URL === "string" ? BACKEND_URL : "https://louzesc27backend.vercel.app";
      const resp = await fetch(`${base}/api/agente`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mensaje: texto,
          historial: historial.slice(-8),
          contexto: construirContexto(),
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (pensando) pensando.remove();

      if (!resp.ok) {
        agregarBurbuja("ia", data.detalle || data.error || "Hubo un error conectando con Louze IA.");
        return;
      }

      const respuesta = data.respuesta || "Listo.";
      const acciones = Array.isArray(data.acciones) ? data.acciones : [];
      historial.push({ rol: "user", texto }, { rol: "model", texto: respuesta });
      agregarBurbuja("ia", respuesta, acciones);
      hablar(respuesta);
    } catch (err) {
      if (pensando) pensando.remove();
      agregarBurbuja("ia", "No pude conectar con el servidor de IA. Revisa tu conexión e inténtalo de nuevo.");
    } finally {
      enviando = false;
    }
  }

  function configurarVoz() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const btnMic = $("#jarvisMic");
    if (!btnMic) return;
    if (!SpeechRec) {
      btnMic.hidden = true;
      return;
    }
    btnMic.addEventListener("click", () => {
      if (escuchando && reconocimiento) {
        reconocimiento.stop();
        return;
      }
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
      reconocimiento.onerror = () => {
        escuchando = false;
        btnMic.classList.remove("escuchando");
      };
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

    btnAbrir.addEventListener("click", () => {
      panel.hidden = !panel.hidden;
      if (!panel.hidden) $("#jarvisInput")?.focus();
    });
    $("#jarvisCerrar")?.addEventListener("click", () => { panel.hidden = true; });

    $("#jarvisVozToggle")?.addEventListener("click", e => {
      vozActiva = !vozActiva;
      e.currentTarget.classList.toggle("on", vozActiva);
      e.currentTarget.title = vozActiva ? "Respuesta con voz activada" : "Activar respuesta con voz";
      if (!vozActiva && "speechSynthesis" in window) window.speechSynthesis.cancel();
    });

    $("#jarvisForm")?.addEventListener("submit", e => {
      e.preventDefault();
      enviarMensaje();
    });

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

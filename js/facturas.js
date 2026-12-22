// ==========================================================================
// LOUZE - FACTURACIÓN CORRELATIVA Y COMPROBANTES PDF
// ==========================================================================

function formatearNumeroFactura(n) {
  const numVal = Math.floor(Number(n));
  if (!Number.isFinite(numVal) || numVal <= 0) return "";
  return `REC-${String(numVal).padStart(4, "0")}`;
}

function facturaDe(p) {
  if (!p) return "";
  if (Number.isFinite(+p.facturaNumero) && +p.facturaNumero > 0) return formatearNumeroFactura(+p.facturaNumero);
  if (p.factura && /^(REC|FAC)-\d+$/i.test(String(p.factura))) return String(p.factura).toUpperCase().replace(/^FAC-/, "REC-");
  const base = typeof numeroDe === "function" ? numeroDe(p) : String(p.numero || p.id?.slice(0, 6) || "0000").toUpperCase();
  return `REC-${base}`;
}

function fechaFacturaTexto(p) {
  const ms = typeof msDe === "function" ? msDe(p) : (p.creadoMs || Date.now());
  return new Date(ms).toLocaleString("es-VE", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function montoConvertidoFactura(p) {
  const moneda = p?.pago?.moneda || "COP";
  if (moneda === "COP") return "";
  if (p?.pago?.montoConvertidoTexto) return p.pago.montoConvertidoTexto;
  if (Number.isFinite(+p?.pago?.montoConvertido) && +p.pago.montoConvertido > 0) {
    const val = +p.pago.montoConvertido;
    return moneda === "USD" ? `$${val.toFixed(2)} USD` : `${val.toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} Bs`;
  }
  if (typeof convertir === "function") {
    return convertir(Number(p.total) || 0, moneda) || "";
  }
  return "";
}

function htmlFactura(p) {
  const fac = facturaDe(p);
  const tienda = datos?.tienda?.nombre || "Louze";
  const items = Array.isArray(p.items) ? p.items.filter(i => i && typeof i === "object") : [];
  const subtotal = Number(p.subtotal) || items.reduce((s, i) => s + (Number(i.precio) || 0) * (Number(i.cant) || 1), 0);
  const total = Number(p.total) || subtotal;
  const delivery = p.entrega?.tipo === "retiro"
    ? "Gratis (Punto de encuentro)"
    : p.envioAconvenir
      ? "A convenir"
      : dinero(Number(p.entrega?.precio) || Math.max(0, total - subtotal));
  const convertido = montoConvertidoFactura(p);
  const tasaTxt = p.pago?.tasaTexto ? ` (tasa ${esc(p.pago.tasaTexto)})` : "";
  const estadoTxt = typeof nombreEstado === "function" ? nombreEstado(p) : (p.estado || "Recibido");

  return `
    <div class="factura-doc">
      <div class="factura-head">
        <div class="factura-marca">
          <img src="${LOGO}" alt="${esc(tienda)}" class="factura-logo">
          <div>
            <h4>${esc(tienda)}</h4>
            <small>Accesorios de acero inoxidable, oro y plata</small>
          </div>
        </div>
        <div class="factura-meta">
          <small style="text-transform:uppercase;font-weight:700;color:#7a2433;letter-spacing:.04em">Recibo de pago</small>
          <span class="factura-num">${esc(fac)}</span>
          <small>${esc(fechaFacturaTexto(p))}</small>
          <span class="estado ${esc(typeof claveEstado === "function" ? claveEstado(p) : "nuevo")}">${esc(estadoTxt)}</span>
        </div>
      </div>

      <div class="factura-grid-info">
        <div>
          <small>Cliente</small>
          <strong>${esc(p.cliente?.nombre || "Cliente")}</strong>
          <span>${esc(p.cliente?.telefono || "")}</span>
        </div>
        <div>
          <small>Entrega</small>
          <strong>${p.entrega?.tipo === "retiro" ? "Punto de encuentro" : `Delivery · ${esc(p.entrega?.zona || "")}`}</strong>
          <span>${esc(p.cuando || "")}</span>
        </div>
      </div>

      <table class="factura-tabla">
        <thead>
          <tr><th>Descripción</th><th>Cant.</th><th>P. Unit.</th><th>Total</th></tr>
        </thead>
        <tbody>
          ${items.map(i => {
            const cant = Number(i.cant) || 1;
            const unit = Number(i.precio) || 0;
            const varTxt = i.variante ? ` <small class="factura-var">(${esc(i.variante)})</small>` : "";
            return `<tr>
              <td>${esc(i.nombre || "Producto")}${varTxt}</td>
              <td>${cant}</td>
              <td>${dinero(unit)}</td>
              <td>${dinero(unit * cant)}</td>
            </tr>`;
          }).join("")}
        </tbody>
      </table>

      <div class="factura-totales">
        <div><span>Subtotal</span><span>${dinero(subtotal)}</span></div>
        <div><span>Delivery</span><span>${delivery}</span></div>
        <div class="factura-total-final"><span>Total (COP)</span><span>${dinero(total)}${p.envioAconvenir ? " + delivery" : ""}</span></div>
        ${convertido ? `<div class="factura-conv"><span>Equivalente (${esc(p.pago?.moneda || "")})${tasaTxt}</span><span>${esc(convertido)}</span></div>` : ""}
      </div>

      <div class="factura-pago">
        <span><strong>Método de pago:</strong> ${esc(p.pago?.metodo || "Por definir")} (${esc(p.pago?.moneda || "COP")})</span>
        ${p.pago?.referencia ? `<span><strong>Referencia:</strong> ${esc(p.pago.referencia)}</span>` : ""}
      </div>

      <p class="factura-pie">Gracias por elegir ${esc(tienda)} · Recibo de pago y control contable.</p>
    </div>
  `;
}

// Dibuja la factura elegante en un canvas de alta resolución y la exporta a PDF real sin librerías externas
function renderizarFacturaCanvas(p) {
  return new Promise((ok, mal) => {
    const items = Array.isArray(p.items) ? p.items.filter(i => i && typeof i === "object") : [];
    const W = 1240;
    const altoItems = Math.max(1, items.length) * 58;
    const H = Math.max(1500, 960 + altoItems);

    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const g = c.getContext("2d");

    // Fondo crema elegante para impresión limpia
    g.fillStyle = "#fdf9f4";
    g.fillRect(0, 0, W, H);

    // Encabezado vinotinto
    g.fillStyle = "#40030a";
    g.fillRect(0, 0, W, 230);
    g.fillStyle = "#e3c996";
    g.fillRect(0, 230, W, 8);

    const dibujarContenido = (logoImg) => {
      try {
        const tienda = datos?.tienda?.nombre || "Louze";
        const fac = facturaDe(p);

        let textoX = 64;
        if (logoImg) {
          const maxW = 150;
          const maxH = 120;
          const ratio = Math.min(maxW / Math.max(1, logoImg.width), maxH / Math.max(1, logoImg.height));
          const lw = Math.round(logoImg.width * ratio);
          const lh = Math.round(logoImg.height * ratio);
          const ly = Math.round((230 - lh) / 2);
          g.drawImage(logoImg, 64, ly, lw, lh);
          textoX = 64 + lw + 28;
        }

        g.fillStyle = "#e3c996";
        g.font = "bold 50px Georgia, serif";
        g.fillText(tienda, textoX, 114);

        g.fillStyle = "#f8eee3";
        g.font = "23px sans-serif";
        g.fillText("Accesorios de acero inoxidable, oro y plata", textoX, 154);
        if (datos?.tienda?.whatsapp) {
          g.fillStyle = "#d9bcbf";
          g.font = "21px sans-serif";
          g.fillText(`WhatsApp: +${datos.tienda.whatsapp}`, textoX, 188);
        }

        // Número de factura a la derecha
        g.textAlign = "right";
        g.fillStyle = "#e3c996";
        g.font = "bold 42px sans-serif";
        g.fillText(fac, W - 64, 108);

        g.fillStyle = "#f8eee3";
        g.font = "24px sans-serif";
        g.fillText("RECIBO DE PAGO", W - 64, 146);
        g.fillStyle = "#d9bcbf";
        g.font = "22px sans-serif";
        g.fillText(fechaFacturaTexto(p), W - 64, 184);
        g.textAlign = "left";

        // Caja de datos de cliente y entrega
        let y = 285;
        g.fillStyle = "#f6ede3";
        g.strokeStyle = "#e0cfb8";
        g.lineWidth = 2;
        g.fillRect(64, y, W - 128, 175);
        g.strokeRect(64, y, W - 128, 175);

        g.fillStyle = "#7a2433";
        g.font = "bold 20px sans-serif";
        g.fillText("CLIENTE", 92, y + 40);
        g.fillText("ENTREGA", W / 2 + 20, y + 40);

        g.fillStyle = "#2c0207";
        g.font = "bold 28px sans-serif";
        g.fillText(String(p.cliente?.nombre || "Cliente").slice(0, 32), 92, y + 82);
        g.font = "24px sans-serif";
        g.fillStyle = "#563036";
        g.fillText(`Tel: ${p.cliente?.telefono || "—"}`, 92, y + 120);
        const est = typeof nombreEstado === "function" ? nombreEstado(p) : (p.estado || "Recibido");
        g.fillText(`Estado: ${est}`, 92, y + 152);

        g.fillStyle = "#2c0207";
        g.font = "bold 26px sans-serif";
        const tipoEnt = p.entrega?.tipo === "retiro"
          ? "Punto de encuentro"
          : `Delivery · ${p.entrega?.zona || ""}`;
        g.fillText(tipoEnt.slice(0, 34), W / 2 + 20, y + 82);
        g.font = "23px sans-serif";
        g.fillStyle = "#563036";
        g.fillText(String(p.cuando || "").slice(0, 42), W / 2 + 20, y + 120);
        if (p.entrega?.lugar) {
          g.fillText(String(p.entrega.lugar).slice(0, 42), W / 2 + 20, y + 152);
        }

        // Tabla de productos
        y += 225;
        g.fillStyle = "#40030a";
        g.fillRect(64, y, W - 128, 56);
        g.fillStyle = "#e3c996";
        g.font = "bold 22px sans-serif";
        g.fillText("DESCRIPCIÓN", 88, y + 36);
        g.textAlign = "center";
        g.fillText("CANT.", 760, y + 36);
        g.textAlign = "right";
        g.fillText("P. UNIT.", 970, y + 36);
        g.fillText("TOTAL", W - 88, y + 36);
        g.textAlign = "left";

        y += 56;
        items.forEach((it, idx) => {
          const cant = Number(it.cant) || 1;
          const unit = Number(it.precio) || 0;
          g.fillStyle = idx % 2 === 0 ? "#ffffff" : "#faf3eb";
          g.fillRect(64, y, W - 128, 58);
          g.strokeStyle = "#eadcc9";
          g.lineWidth = 1;
          g.beginPath();
          g.moveTo(64, y + 58);
          g.lineTo(W - 64, y + 58);
          g.stroke();

          const nombreComp = it.variante ? `${it.nombre} (${it.variante})` : String(it.nombre || "Producto");
          g.fillStyle = "#2c0207";
          g.font = "24px sans-serif";
          g.fillText(nombreComp.slice(0, 44), 88, y + 37);
          g.textAlign = "center";
          g.fillText(String(cant), 760, y + 37);
          g.textAlign = "right";
          g.fillText(dinero(unit), 970, y + 37);
          g.font = "bold 24px sans-serif";
          g.fillText(dinero(unit * cant), W - 88, y + 37);
          g.textAlign = "left";
          y += 58;
        });

        // Totales
        y += 38;
        const subtotal = Number(p.subtotal) || items.reduce((s, i) => s + (Number(i.precio) || 0) * (Number(i.cant) || 1), 0);
        const total = Number(p.total) || subtotal;
        const deliveryTxt = p.entrega?.tipo === "retiro"
          ? "Gratis"
          : p.envioAconvenir
            ? "A convenir"
            : dinero(Number(p.entrega?.precio) || Math.max(0, total - subtotal));
        const convertido = montoConvertidoFactura(p);

        const bx = W - 560;
        g.fillStyle = "#f6ede3";
        g.strokeStyle = "#e0cfb8";
        g.lineWidth = 2;
        const boxH = convertido ? 225 : 175;
        g.fillRect(bx, y, 496, boxH);
        g.strokeRect(bx, y, 496, boxH);

        g.fillStyle = "#563036";
        g.font = "24px sans-serif";
        g.fillText("Subtotal:", bx + 24, y + 46);
        g.textAlign = "right";
        g.fillText(dinero(subtotal), W - 88, y + 46);

        g.textAlign = "left";
        g.fillText("Delivery:", bx + 24, y + 88);
        g.textAlign = "right";
        g.fillText(deliveryTxt, W - 88, y + 88);

        g.strokeStyle = "#d3b585";
        g.beginPath();
        g.moveTo(bx + 20, y + 108);
        g.lineTo(W - 84, y + 108);
        g.stroke();

        g.textAlign = "left";
        g.fillStyle = "#40030a";
        g.font = "bold 30px sans-serif";
        g.fillText("TOTAL (COP):", bx + 24, y + 150);
        g.textAlign = "right";
        g.fillText(dinero(total) + (p.envioAconvenir ? " + env." : ""), W - 88, y + 150);

        if (convertido) {
          g.textAlign = "left";
          g.fillStyle = "#7a2433";
          g.font = "bold 23px sans-serif";
          g.fillText(`En ${p.pago?.moneda || ""}:`, bx + 24, y + 196);
          g.textAlign = "right";
          g.fillText(convertido, W - 88, y + 196);
        }
        g.textAlign = "left";

        // Datos de pago a la izquierda de totales
        g.fillStyle = "#2c0207";
        g.font = "bold 22px sans-serif";
        g.fillText("DETALLE DE PAGO", 64, y + 36);
        g.fillStyle = "#563036";
        g.font = "23px sans-serif";
        g.fillText(`Método: ${p.pago?.metodo || "Por definir"}`, 64, y + 76);
        g.fillText(`Moneda: ${p.pago?.moneda || "COP"}`, 64, y + 112);
        if (p.pago?.tasaTexto) {
          g.fillText(`Tasa aplicada: ${p.pago.tasaTexto}`, 64, y + 148);
        }
        if (p.pago?.referencia) {
          g.fillText(`Referencia: ${p.pago.referencia}`, 64, y + (p.pago?.tasaTexto ? 184 : 148));
        }

        // Pie
        g.fillStyle = "#40030a";
        g.fillRect(0, H - 84, W, 84);
        g.fillStyle = "#e3c996";
        g.font = "22px sans-serif";
        g.textAlign = "center";
        g.fillText(`Gracias por tu compra en ${tienda} · ${fac} · Comprobante digital`, W / 2, H - 34);
        g.textAlign = "left";

        ok(c.toDataURL("image/jpeg", 0.92));
      } catch (err) {
        mal(err);
      }
    };

    const img = new Image();
    img.onload = () => dibujarContenido(img);
    img.onerror = () => dibujarContenido(null);
    img.src = LOGO;
  });
}

async function descargarFacturaPdf(p) {
  try {
    aviso("Generando recibo de pago PDF…");
    const dataUrl = await renderizarFacturaCanvas(p);
    const pdfBlob = await jpegDataUrlAPdfBlob(dataUrl);
    const fac = facturaDe(p).toLowerCase().replace(/[^a-z0-9-]/g, "");
    const archivo = new File([pdfBlob], `recibo-pago-${fac}.pdf`, { type: "application/pdf" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(archivo);
    a.download = archivo.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    aviso(`Recibo de pago ${facturaDe(p)} descargado en PDF`);
  } catch (e) {
    console.error("Error al generar recibo PDF:", e);
    aviso("No se pudo generar el PDF del recibo de pago.");
  }
}

let facturaActualModal = null;
function abrirModalFactura(p) {
  if (!p) return;
  facturaActualModal = p;
  const cont = $("#contenidoFactura");
  if (!cont) return;
  cont.innerHTML = htmlFactura(p);
  $("#modalFactura").hidden = false;
}

function inicializarFacturasUI() {
  $("#cerrarFactura")?.addEventListener("click", () => {
    $("#modalFactura").hidden = true;
  });
  $("#modalFactura")?.addEventListener("click", e => {
    if (e.target.id === "modalFactura") $("#modalFactura").hidden = true;
  });
  $("#descargarFacturaBtn")?.addEventListener("click", () => {
    if (facturaActualModal) descargarFacturaPdf(facturaActualModal);
  });
  $("#imprimirFacturaBtn")?.addEventListener("click", () => {
    if (!facturaActualModal) return;
    const w = window.open("", "_blank", "width=820,height=960");
    if (!w) return window.print();
    w.document.write(`<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>${esc(facturaDe(facturaActualModal))}</title>
      <style>
        body{font-family:system-ui,sans-serif;background:#fdf9f4;color:#2c0207;padding:24px;max-width:760px;margin:0 auto}
        .factura-head{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #40030a;padding-bottom:16px;margin-bottom:18px}
        .factura-marca{display:flex;gap:12px;align-items:center}
        .factura-logo{width:54px;height:54px;object-fit:contain;background:#40030a;border-radius:10px;padding:4px}
        .factura-marca h4{margin:0;font-size:1.5rem;color:#40030a}
        .factura-meta{text-align:right;display:grid;gap:4px}
        .factura-num{font-weight:800;font-size:1.25rem;color:#40030a}
        .factura-grid-info{display:grid;grid-template-columns:1fr 1fr;gap:14px;background:#f6ede3;padding:14px;border-radius:10px;margin-bottom:18px}
        .factura-grid-info div{display:grid;gap:2px}
        .factura-grid-info small{color:#7a2433;font-weight:700;text-transform:uppercase;font-size:.75rem}
        .factura-tabla{width:100%;border-collapse:collapse;margin-bottom:18px}
        .factura-tabla th{background:#40030a;color:#e3c996;text-align:left;padding:9px 10px;font-size:.85rem}
        .factura-tabla td{padding:9px 10px;border-bottom:1px solid #e6d7c4;font-size:.9rem}
        .factura-totales{margin-left:auto;max-width:340px;display:grid;gap:6px;background:#f6ede3;padding:12px 14px;border-radius:10px}
        .factura-totales div{display:flex;justify-content:space-between}
        .factura-total-final{font-weight:800;font-size:1.05rem;border-top:1px solid #d3b585;padding-top:8px;color:#40030a}
        .factura-pago{margin-top:14px;display:grid;gap:4px;font-size:.9rem}
        .factura-pie{margin-top:24px;text-align:center;color:#7a2433;font-size:.82rem}
      </style></head><body>${htmlFactura(facturaActualModal)}</body></html>`);
    w.document.close();
    w.focus();
    setTimeout(() => w.print(), 300);
  });
}
document.addEventListener("DOMContentLoaded", inicializarFacturasUI);

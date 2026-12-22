// ==========================================================================
// LOUZE - PORTADA CARRUSEL ESTILO NETFLIX Y RIELES DESLIZABLES
// ==========================================================================

const HERO_SLIDES_DEFECTO = [
  {
    etiqueta: "Nueva colección",
    titulo: "Hecho para brillar contigo",
    subtitulo: "Accesorios de acero inoxidable que no se oxidan ni pierden su color.",
    ctaTexto: "Explorar tienda",
    ctaAccion: "catalogo",
    imagen: "",
  },
  {
    etiqueta: "Regalos con historia",
    titulo: "Personaliza tus recuerdos",
    subtitulo: "Relicarios de corazón, llaveros y Polaroids con tus fotos favoritas.",
    ctaTexto: "Ver personalizables",
    ctaAccion: "personalizables",
    imagen: "",
  },
  {
    etiqueta: "Por encargo",
    titulo: "Catálogos de Oro y Plata",
    subtitulo: "Piezas exclusivas de temporada. Mira el catálogo y pídenos por WhatsApp.",
    ctaTexto: "Ver catálogos",
    ctaAccion: "catalogos",
    imagen: "",
  },
];

let heroIndice = 0;
let heroTimer = null;
let heroSlidesActuales = [];

function obtenerSlidesMarca() {
  if (Array.isArray(datos?.heroSlides) && datos.heroSlides.length) {
    return datos.heroSlides;
  }
  return HERO_SLIDES_DEFECTO;
}

function obtenerProductoDelMes() {
  const prods = datos?.productos || [];
  if (!prods.length) return null;
  const est = datos?.estadisticasPublicas;
  if (est?.productoDelMesId != null) {
    const encontrado = prods.find(p => String(p.id) === String(est.productoDelMesId) && p.stock > 0);
    if (encontrado) return { producto: encontrado, esReal: true, unidades: est.productoDelMesUnidades || 0 };
  }
  // Respaldo elegante si aún no hay ventas sincronizadas: pieza en stock con foto (priorizando personalizables)
  const conFoto = prods.filter(p => p.stock > 0 && Array.isArray(p.imagenes) && p.imagenes.length > 0);
  const elegido = conFoto.find(p => p.personaliza) || conFoto[0] || prods.find(p => p.stock > 0) || prods[0];
  return elegido ? { producto: elegido, esReal: false, unidades: 0 } : null;
}

function construirSlidesHero() {
  const slides = [];
  const prods = (datos?.productos || []).filter(p => p && p.stock > 0);
  const conFoto = prods.filter(p => Array.isArray(p.imagenes) && p.imagenes[0]);
  const usados = new Set();

  const crearSlideProducto = (p, etiqueta) => {
    usados.add(String(p.id));
    return {
      tipo: "producto",
      productoId: p.id,
      etiqueta,
      titulo: p.nombre,
      subtitulo: p.descripcion
        ? p.descripcion
        : `${p.categoria} · ${dinero(p.precio)}${p.stock <= 3 ? ` · ¡Últimas ${p.stock} piezas!` : ""}`,
      precio: dinero(p.precio),
      imagen: (p.imagenes && p.imagenes[0]) || "",
      personaliza: !!p.personaliza,
      stock: p.stock,
    };
  };

  // Slide 1: Producto del mes / #1 más vendido
  const delMes = obtenerProductoDelMes();
  if (delMes?.producto) {
    slides.push(crearSlideProducto(
      delMes.producto,
      delMes.esReal
        ? `★ Más vendido del mes${delMes.unidades > 1 ? ` · ${delMes.unidades} pedidos` : ""}`
        : "★ Pieza destacada #1"
    ));
  }

  // Slide 2: 2.° producto más vendido (o 2.ª pieza destacada con foto)
  const topIds = Array.isArray(datos?.estadisticasPublicas?.topVendidosIds) ? datos.estadisticasPublicas.topVendidosIds : [];
  let segundo = topIds
    .map(id => conFoto.find(p => String(p.id) === String(id)))
    .find(p => p && !usados.has(String(p.id)));
  if (!segundo) {
    segundo = conFoto.find(p => !usados.has(String(p.id)));
  }
  if (segundo) {
    slides.push(crearSlideProducto(
      segundo,
      topIds.length >= 2 ? "★ 2.° más vendido" : "★ Destacado de Louze"
    ));
  }

  // Slide 3: Pieza personalizable con foto (ej. llaveros con foto, relicarios, Polaroids)
  const personalizableFoto = conFoto.find(p => p.personaliza && !usados.has(String(p.id)))
    || conFoto.find(p => !usados.has(String(p.id)));
  if (personalizableFoto) {
    slides.push(crearSlideProducto(
      personalizableFoto,
      personalizableFoto.personaliza ? "Mira estos detalles con tus fotos" : "★ Tendencia en acero"
    ));
  }

  // Slides de marca configurables: si no tienen imagen propia, toman automáticamente una foto real del catálogo
  const fotosRespaldo = conFoto.filter(p => !usados.has(String(p.id))).concat(conFoto);
  let idxFoto = 0;
  obtenerSlidesMarca().forEach(s => {
    const imgFinal = s.imagen || (fotosRespaldo[idxFoto++]?.imagenes?.[0] || "");
    slides.push({
      tipo: "marca",
      etiqueta: s.etiqueta || "Louze",
      titulo: s.titulo || "Hecho para brillar contigo",
      subtitulo: s.subtitulo || "",
      ctaTexto: s.ctaTexto || "Ver tienda",
      ctaAccion: s.ctaAccion || "catalogo",
      imagen: imgFinal,
    });
  });

  return slides;
}

function renderHeroCarrusel() {
  const cont = $("#heroCarrusel");
  if (!cont) return;

  heroSlidesActuales = construirSlidesHero();
  if (heroIndice >= heroSlidesActuales.length) heroIndice = 0;

  const track = $("#heroTrack");
  const dots = $("#heroDots");
  if (!track || !dots) return;

  track.innerHTML = heroSlidesActuales.map((s, i) => {
    const fondo = s.imagen
      ? `<div class="hero-bg" style="background-image:url('${esc(s.imagen)}')"></div>`
      : `<div class="hero-bg hero-bg-marca"></div>`;

    const botones = s.tipo === "producto"
      ? `<div class="hero-ctas">
          <button type="button" class="btn" data-hero-add="${s.productoId}">${s.personaliza ? "Personalizar ahora" : "Agregar al carrito"}</button>
          <button type="button" class="btn-sec" data-hero-ver="${s.productoId}">Ver detalles</button>
        </div>`
      : `<div class="hero-ctas">
          <button type="button" class="btn" data-hero-accion="${esc(s.ctaAccion)}">${esc(s.ctaTexto)}</button>
        </div>`;

    const visual = s.imagen
      ? `<div class="hero-visual">
          <img src="${esc(s.imagen)}" alt="${esc(s.titulo)}" loading="${i === 0 ? "eager" : "lazy"}">
          ${s.tipo === "producto" ? `<span class="hero-precio-pill">${esc(s.precio)}</span>` : ""}
        </div>`
      : `<div class="hero-visual hero-visual-logo">
          <img src="${LOGO}" alt="${esc(datos?.tienda?.nombre || "Louze")}" class="hero-logo-grande">
        </div>`;

    return `<article class="hero-slide ${i === heroIndice ? "activo" : ""}" data-slide="${i}">
      ${fondo}
      <div class="hero-overlay"></div>
      <div class="hero-inner">
        <div class="hero-copy">
          <span class="hero-badge">${esc(s.etiqueta)}</span>
          <h2>${esc(s.titulo)}</h2>
          <p>${esc(s.subtitulo)}</p>
          ${botones}
        </div>
        ${visual}
      </div>
    </article>`;
  }).join("");

  dots.innerHTML = heroSlidesActuales.map((_, i) =>
    `<button type="button" class="hero-dot ${i === heroIndice ? "on" : ""}" data-ir-slide="${i}" aria-label="Ir al slide ${i + 1}"></button>`
  ).join("");

  posicionarHeroSlide(heroIndice, false);
  iniciarAutoPlayHero();
}

function posicionarHeroSlide(idx, suave = true) {
  const track = $("#heroTrack");
  if (!track || !heroSlidesActuales.length) return;
  heroIndice = ((idx % heroSlidesActuales.length) + heroSlidesActuales.length) % heroSlidesActuales.length;
  track.scrollTo({ left: heroIndice * track.clientWidth, behavior: suave ? "smooth" : "instant" });
  document.querySelectorAll("#heroDots .hero-dot").forEach((d, k) => d.classList.toggle("on", k === heroIndice));
}

function iniciarAutoPlayHero() {
  clearInterval(heroTimer);
  if (heroSlidesActuales.length <= 1) return;
  heroTimer = setInterval(() => {
    if (document.hidden || ($("#panelAdmin") && !$("#panelAdmin").hidden)) return;
    posicionarHeroSlide(heroIndice + 1, true);
  }, 6500);
}

// ---------- Laterales izquierdo y derecho con rotación vertical automática ----------
let rafRotacionLaterales = null;

function htmlMiniCardLateral(p, insignia = "") {
  const img = (p.imagenes && p.imagenes[0]) || "";
  const agotado = p.stock <= 0;
  const libre = typeof disponible === "function" ? disponible(p.id) : p.stock;
  return `<article class="lat-card ${agotado ? "sin-stock" : ""}">
    <div class="lat-foto" data-ver="${p.id}">
      ${img ? `<img src="${esc(img)}" alt="${esc(p.nombre)}" loading="lazy">` : `<span class="cat">${esc(p.categoria)}</span>`}
      ${insignia ? `<span class="etiqueta riel-insignia">${esc(insignia)}</span>` : ""}
      ${p.stock > 0 && p.stock <= 3 ? `<span class="etiqueta poco">Quedan ${p.stock}</span>` : ""}
    </div>
    <div class="lat-info">
      <span class="nombre">${esc(p.nombre)}</span>
      <span class="precio">${dinero(p.precio)}</span>
      <button type="button" class="agregar lat-btn" data-add="${p.id}" ${agotado || libre <= 0 ? "disabled" : ""}>
        ${agotado ? "Agotado" : libre <= 0 ? "En tu carrito" : (typeof tipoDe === "function" && tipoDe(p)) ? "Personalizar" : "Agregar"}
      </button>
    </div>
  </article>`;
}

function htmlBloqueLateral(titulo, subtitulo, itemsHtml, idBloque, duplicar = true) {
  return `<section class="lateral-bloque" id="${idBloque}" aria-label="${esc(titulo)}">
    <div class="lateral-head">
      <h3>${esc(titulo)}</h3>
      ${subtitulo ? `<p>${esc(subtitulo)}</p>` : ""}
    </div>
    <div class="lateral-viewport" data-auto-rotar="${duplicar ? "1" : "0"}">
      <div class="lateral-lista">${itemsHtml}${duplicar ? itemsHtml : ""}</div>
    </div>
  </section>`;
}

function iniciarRotacionLaterales() {
  if (rafRotacionLaterales) cancelAnimationFrame(rafRotacionLaterales);
  const viewports = [...document.querySelectorAll(".lateral-viewport[data-auto-rotar='1']")];
  viewports.forEach(vp => {
    if (vp.dataset.rotBind) return;
    vp.dataset.rotBind = "1";
    vp.addEventListener("mouseenter", () => { vp.dataset.pausado = "1"; });
    vp.addEventListener("mouseleave", () => { vp.dataset.pausado = "0"; });
    vp.addEventListener("touchstart", () => { vp.dataset.pausado = "1"; }, { passive: true });
    vp.addEventListener("touchend", () => { setTimeout(() => { vp.dataset.pausado = "0"; }, 2000); }, { passive: true });
    vp.addEventListener("focusin", () => { vp.dataset.pausado = "1"; });
    vp.addEventListener("focusout", () => { vp.dataset.pausado = "0"; });
  });

  const paso = () => {
    if (!document.hidden && window.innerWidth >= 1180) {
      viewports.forEach(vp => {
        if (vp.dataset.pausado === "1") return;
        const mitad = vp.scrollHeight / 2;
        if (mitad > vp.clientHeight + 10) {
          vp.scrollTop += 0.45;
          if (vp.scrollTop >= mitad) vp.scrollTop -= mitad;
        }
      });
    }
    rafRotacionLaterales = requestAnimationFrame(paso);
  };
  rafRotacionLaterales = requestAnimationFrame(paso);
}

function renderRielesInicio() {
  const izq = $("#lateralIzq");
  const der = $("#lateralDer");
  if (!izq || !der) return;

  const prods = datos?.productos || [];
  if (!prods.length) {
    izq.innerHTML = "";
    der.innerHTML = "";
    return;
  }

  const bloquesIzq = [];
  const bloquesDer = [];

  // LATERAL IZQUIERDO 1: Más vendidos (rotando hacia abajo)
  const topIds = Array.isArray(datos?.estadisticasPublicas?.topVendidosIds) ? datos.estadisticasPublicas.topVendidosIds : [];
  let masVendidos = topIds.map(id => prods.find(p => String(p.id) === String(id))).filter(Boolean);
  if (masVendidos.length < 4) {
    const extras = prods.filter(p => p.stock > 0 && !masVendidos.some(m => m.id === p.id));
    masVendidos = [...masVendidos, ...extras].slice(0, 6);
  }
  if (masVendidos.length) {
    bloquesIzq.push(htmlBloqueLateral(
      topIds.length ? "★ Más vendidos" : "★ Destacados",
      "Los favoritos de Louze",
      masVendidos.map((p, i) => htmlMiniCardLateral(p, i === 0 ? "Top #1" : `#${i + 1}`)).join(""),
      "rielMasVendidos",
      masVendidos.length >= 2
    ));
  }

  // LATERAL IZQUIERDO 2: Explora por categoría
  const cats = [...new Set(prods.map(p => p.categoria).filter(Boolean))];
  if (cats.length > 1) {
    const cardsCat = cats.map(c => {
      const delGrupo = prods.filter(p => p.categoria === c);
      const portada = delGrupo.find(p => p.imagenes && p.imagenes[0])?.imagenes[0] || "";
      return `<button type="button" class="lat-cat-card" data-elegir-cat="${esc(c)}">
        <div class="lat-cat-foto">${portada ? `<img src="${esc(portada)}" alt="${esc(c)}" loading="lazy">` : `<span>${esc(c.slice(0, 2))}</span>`}</div>
        <div>
          <strong>${esc(c)}</strong>
          <small>${delGrupo.length} ${delGrupo.length === 1 ? "pieza" : "piezas"}</small>
        </div>
      </button>`;
    }).join("");
    bloquesIzq.push(htmlBloqueLateral(
      "Explora por categoría",
      "Elige tu estilo",
      cardsCat,
      "rielCategorias",
      cats.length >= 4
    ));
  }

  // LATERAL DERECHO 1: Últimas piezas disponibles
  const ultimas = prods.filter(p => p.stock > 0 && p.stock <= 3);
  if (ultimas.length) {
    bloquesDer.push(htmlBloqueLateral(
      "Últimas piezas",
      "Pocas unidades en stock",
      ultimas.map(p => htmlMiniCardLateral(p)).join(""),
      "rielUltimas",
      ultimas.length >= 2
    ));
  }

  // LATERAL DERECHO 2: Personalizables con tus fotos
  const personalizables = prods.filter(p => p.personaliza && p.stock > 0);
  if (personalizables.length) {
    bloquesDer.push(htmlBloqueLateral(
      "Con tus fotos",
      "Relicarios, llaveros y Polaroids",
      personalizables.map(p => htmlMiniCardLateral(p, "Con tu foto")).join(""),
      "rielPersonalizables",
      personalizables.length >= 2
    ));
  }

  izq.innerHTML = bloquesIzq.join("");
  der.innerHTML = bloquesDer.join("");
  iniciarRotacionLaterales();
}

// ---------- Editor de slides del Hero en el Panel Admin ----------
function renderAdminHeroSlides() {
  const cont = $("#listaHeroSlides");
  if (!cont) return;
  const lista = obtenerSlidesMarca();
  cont.innerHTML = lista.map((s, i) => `
    <div class="fila-admin pago-admin hero-admin-card">
      <div class="fila" style="justify-content:space-between">
        <strong>Slide #${i + 1}</strong>
        <button type="button" class="quitar" data-quitar-slide="${i}">Eliminar</button>
      </div>
      <input data-slide-i="${i}" data-slide-k="etiqueta" value="${esc(s.etiqueta || "")}" placeholder="Etiqueta (ej: Nueva colección)">
      <input data-slide-i="${i}" data-slide-k="titulo" value="${esc(s.titulo || "")}" placeholder="Título principal">
      <textarea data-slide-i="${i}" data-slide-k="subtitulo" rows="2" placeholder="Frase o descripción">${esc(s.subtitulo || "")}</textarea>
      <div class="acciones">
        <input data-slide-i="${i}" data-slide-k="ctaTexto" value="${esc(s.ctaTexto || "")}" placeholder="Texto del botón">
        <select data-slide-i="${i}" data-slide-k="ctaAccion">
          <option value="catalogo"${s.ctaAccion === "catalogo" ? " selected" : ""}>Ir al catálogo</option>
          <option value="personalizables"${s.ctaAccion === "personalizables" ? " selected" : ""}>Ir a personalizables</option>
          <option value="catalogos"${s.ctaAccion === "catalogos" ? " selected" : ""}>Ir a Oro y Plata</option>
          <option value="nosotros"${s.ctaAccion === "nosotros" ? " selected" : ""}>Ir a Quiénes somos</option>
        </select>
      </div>
      <div class="fila" style="flex-wrap:wrap">
        <label class="btn-sec btn-mini" style="margin:0">
          ${s.imagen ? "Cambiar imagen" : "Subir imagen (opcional)"}
          <input type="file" accept="image/*" data-slide-img="${i}" hidden>
        </label>
        ${s.imagen ? `<button type="button" class="quitar" data-slide-quitar-img="${i}">Quitar imagen</button>` : ""}
      </div>
      ${s.imagen ? `<img src="${esc(s.imagen)}" alt="Preview slide ${i + 1}" class="hero-admin-preview">` : ""}
    </div>`).join("");
}

function inicializarHeroUI() {
  renderHeroCarrusel();
  renderRielesInicio();
  $("#heroPrev")?.addEventListener("click", () => posicionarHeroSlide(heroIndice - 1, true));
  $("#heroNext")?.addEventListener("click", () => posicionarHeroSlide(heroIndice + 1, true));

  $("#heroDots")?.addEventListener("click", e => {
    const b = e.target.closest("[data-ir-slide]");
    if (b) posicionarHeroSlide(+b.dataset.irSlide, true);
  });

  $("#heroTrack")?.addEventListener("scroll", () => {
    const track = $("#heroTrack");
    if (!track || !track.clientWidth) return;
    const i = Math.round(track.scrollLeft / track.clientWidth);
    if (i !== heroIndice && i >= 0 && i < heroSlidesActuales.length) {
      heroIndice = i;
      document.querySelectorAll("#heroDots .hero-dot").forEach((d, k) => d.classList.toggle("on", k === heroIndice));
    }
  }, { passive: true });

  $("#heroCarrusel")?.addEventListener("click", e => {
    const addBtn = e.target.closest("[data-hero-add]");
    if (addBtn) {
      const id = +addBtn.dataset.heroAdd;
      const p = prod(id);
      if (!p) return;
      if (typeof abrirVer === "function" && Array.isArray(p.variantes) && p.variantes.length) abrirVer(id);
      else if (typeof tipoDe === "function" && tipoDe(p)) abrirEditor(id);
      else agregar(id);
      return;
    }
    const verBtn = e.target.closest("[data-hero-ver]");
    if (verBtn) {
      abrirVer(+verBtn.dataset.heroVer);
      return;
    }
    const accBtn = e.target.closest("[data-hero-accion]");
    if (accBtn) {
      const acc = accBtn.dataset.heroAccion;
      if (acc === "catalogos") {
        $("#catalogos")?.scrollIntoView({ behavior: "smooth" });
      } else if (acc === "nosotros") {
        location.hash = "#nosotros";
      } else if (acc === "personalizables") {
        $("#rielPersonalizables")?.scrollIntoView({ behavior: "smooth" }) || $("#catalogo")?.scrollIntoView({ behavior: "smooth" });
      } else {
        $("#catalogo")?.scrollIntoView({ behavior: "smooth" });
      }
    }
  });

  ["#lateralIzq", "#lateralDer"].forEach(sel => {
    $(sel)?.addEventListener("click", e => {
      const catBtn = e.target.closest("[data-elegir-cat]");
      if (catBtn) {
        categoria = catBtn.dataset.elegirCat;
        renderChips();
        renderCatalogo();
        $("#catalogo")?.scrollIntoView({ behavior: "smooth" });
        return;
      }
      const add = e.target.closest("[data-add]");
      if (add) {
        const id = +add.dataset.add;
        const p = prod(id);
        if (!p) return;
        if (typeof abrirVer === "function" && Array.isArray(p.variantes) && p.variantes.length) abrirVer(id);
        else if (typeof tipoDe === "function" && tipoDe(p)) abrirEditor(id);
        else agregar(id);
        return;
      }
      const ver = e.target.closest("[data-ver]");
      if (ver) {
        abrirVer(+ver.dataset.ver);
      }
    });
  });

  // Eventos del editor admin de slides del hero
  $("#nuevoHeroSlide")?.addEventListener("click", () => {
    if (!Array.isArray(datos.heroSlides) || !datos.heroSlides.length) {
      datos.heroSlides = JSON.parse(JSON.stringify(HERO_SLIDES_DEFECTO));
    }
    datos.heroSlides.push({
      etiqueta: "Destacado",
      titulo: "Nuevo anuncio de Louze",
      subtitulo: "Describe tu promoción, lanzamiento o frase especial.",
      ctaTexto: "Ver catálogo",
      ctaAccion: "catalogo",
      imagen: "",
    });
    guardarDatos();
    renderAdminHeroSlides();
    renderHeroCarrusel();
  });

  $("#listaHeroSlides")?.addEventListener("input", e => {
    const el = e.target.closest("[data-slide-i]");
    if (!el) return;
    if (!Array.isArray(datos.heroSlides) || !datos.heroSlides.length) {
      datos.heroSlides = JSON.parse(JSON.stringify(HERO_SLIDES_DEFECTO));
    }
    const i = +el.dataset.slideI;
    if (datos.heroSlides[i]) {
      datos.heroSlides[i][el.dataset.slideK] = el.value;
      guardarDatos();
      renderHeroCarrusel();
    }
  });

  $("#listaHeroSlides")?.addEventListener("change", async e => {
    const inp = e.target.closest("[data-slide-img]");
    if (!inp || !inp.files?.[0]) return;
    if (!Array.isArray(datos.heroSlides) || !datos.heroSlides.length) {
      datos.heroSlides = JSON.parse(JSON.stringify(HERO_SLIDES_DEFECTO));
    }
    const i = +inp.dataset.slideImg;
    try {
      aviso("Subiendo imagen del banner…");
      const dataUrl = await reducirImagen(inp.files[0], 1280);
      let urlFinal = dataUrl;
      if (typeof subirFotoProductoStorage === "function") {
        try {
          urlFinal = await subirFotoProductoStorage(dataUrl, `hero_slide_${Date.now()}.jpg`);
        } catch {}
      }
      datos.heroSlides[i].imagen = urlFinal;
      guardarDatos();
      renderAdminHeroSlides();
      renderHeroCarrusel();
      aviso("Imagen del banner actualizada (toca Guardar cambios para sincronizar)");
    } catch {
      aviso("No se pudo cargar la imagen.");
    }
  });

  $("#listaHeroSlides")?.addEventListener("click", e => {
    const quitar = e.target.closest("[data-quitar-slide]");
    if (quitar) {
      if (!Array.isArray(datos.heroSlides) || !datos.heroSlides.length) {
        datos.heroSlides = JSON.parse(JSON.stringify(HERO_SLIDES_DEFECTO));
      }
      datos.heroSlides.splice(+quitar.dataset.quitarSlide, 1);
      guardarDatos();
      renderAdminHeroSlides();
      renderHeroCarrusel();
      return;
    }
    const qImg = e.target.closest("[data-slide-quitar-img]");
    if (qImg && datos.heroSlides?.[+qImg.dataset.slideQuitarImg]) {
      datos.heroSlides[+qImg.dataset.slideQuitarImg].imagen = "";
      guardarDatos();
      renderAdminHeroSlides();
      renderHeroCarrusel();
    }
  });
}
document.addEventListener("DOMContentLoaded", inicializarHeroUI);

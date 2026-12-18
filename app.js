// =============================================================
//  SIRIUS · tienda (no hace falta tocar este archivo para cambiar
//  productos o precios: eso está en productos.js)
// =============================================================
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const escribir = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const ir = h => { if (location.hash === h) render(); else location.hash = h; };

const IC = {
  check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg>',
  estrella: '<svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z"/></svg>',
  corazon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 00-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 000-7.8z"/></svg>',
  bolsa: '<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 01-8 0"/></svg>',
  dinero: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg>',
  camion: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 3h15v13H1zM16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
  escudo: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>',
  chat: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 01-12.3 7.4L3 21l2.1-5.7A8.5 8.5 0 1121 11.5z"/></svg>',
  caja: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8"/></svg>',
  flecha: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
};

// ---------------- país, moneda ----------------
const CODIGOS = Object.keys(PAISES);
const deUrl = new URLSearchParams(location.search).get("pais");
let pais = CODIGOS.includes(deUrl) ? deUrl : (CODIGOS.includes(leer("pais")) ? leer("pais") : (CODIGOS.length === 1 ? CODIGOS[0] : null));
const K = () => pais || CODIGOS[0];
const P = () => PAISES[K()];
const BANDERAS = {
  ec: '<rect width="30" height="10" fill="#FFD100"/><rect y="10" width="30" height="5" fill="#0072CE"/><rect y="15" width="30" height="5" fill="#EF3340"/><ellipse cx="15" cy="10" rx="3" ry="3.6" fill="#7a5a2b" stroke="#FFD100" stroke-width=".8"/>',
  co: '<rect width="30" height="10" fill="#FCD116"/><rect y="10" width="30" height="5" fill="#003893"/><rect y="15" width="30" height="5" fill="#CE1126"/>',
};
const bandera = (k, t = 20) => BANDERAS[k] ? `<svg class="bandera" width="${t * 1.5}" height="${t}" viewBox="0 0 30 20"><clipPath id="r${k}${t}"><rect width="30" height="20" rx="3"/></clipPath><g clip-path="url(#r${k}${t})">${BANDERAS[k]}</g></svg>` : "";
const dinero = (n, k = K()) => new Intl.NumberFormat(PAISES[k]?.moneda === "COP" ? "es-CO" : "es-EC", {
  style: "currency", currency: PAISES[k]?.moneda || "USD", currencyDisplay: "narrowSymbol",
  minimumFractionDigits: PAISES[k]?.moneda === "COP" ? 0 : 2, maximumFractionDigits: PAISES[k]?.moneda === "COP" ? 0 : 2,
}).format(n);
const precio = p => p.precio[K()];
const antes = p => (p.antes || {})[K()];
const disponibles = () => PRODUCTOS.filter(p => precio(p) != null);
const producto = id => disponibles().find(p => p.id === id);
const waLink = (t, num = P().whatsapp) => "https://wa.me/" + num + "?text=" + encodeURIComponent(t);
const envioTxt = () => (P().envio ? "Envío a todo " : "Envío gratis a todo ") + P().nombre;
const descuento = p => antes(p) ? Math.round((1 - precio(p) / antes(p)) * 100) : 0;
const precioHTML = p => `${dinero(precio(p))}${antes(p) ? `<s>${dinero(antes(p))}</s><span class="ahorro">Ahorras ${dinero(antes(p) - precio(p))}</span>` : ""}`;
const foto = (p, lazy = true) => p.fotos.length ? `<img src="${esc(p.fotos[0])}" alt="${esc(p.nombre)}"${lazy ? ' loading="lazy"' : ""}>` : `<div class="vacia">${IC.estrella}</div>`;
const fecha = s => new Date(s).toLocaleDateString("es-EC", { day: "numeric", month: "short", year: "numeric" });
const ESTADOS = { pendiente: "Pendiente", confirmado: "Confirmado", enviado: "Enviado", entregado: "Entregado", cancelado: "Cancelado" };
const estadoHTML = e => `<span class="estado e-${esc(e)}">${ESTADOS[e] || esc(e)}</span>`;

// ---------------- base de datos (Supabase) ----------------
const sb = (typeof SUPABASE_URL !== "undefined" && SUPABASE_URL && window.supabase)
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { flowType: "pkce", persistSession: true, detectSessionInUrl: true } })
  : null;
let usuario = null, perfil = null, esAdmin = false;
const urlRetorno = () => location.origin + location.pathname;

async function cargarUsuario(session) {
  usuario = session?.user || null; perfil = null; esAdmin = false;
  if (usuario && sb) {
    const [{ data: pf }, { data: adm }] = await Promise.all([
      sb.from("perfiles").select("*").eq("id", usuario.id).maybeSingle(),
      sb.rpc("es_admin"),
    ]);
    perfil = pf || { id: usuario.id, nombre: usuario.user_metadata?.nombre || "", celular: "" };
    esAdmin = !!adm;
    await sincronizarFavoritos();
  }
  $("btn-cuenta").title = usuario ? "Mi cuenta" : "Iniciar sesión";
  $("btn-cuenta").style.borderColor = usuario ? "var(--acento)" : "";
}

// ---------------- carrito y favoritos ----------------
let carrito = leer("carrito_" + K(), {});
let favoritos = leer("favoritos", []);
function guardarCarrito() {
  for (const id in carrito) if (!producto(id)) delete carrito[id];
  escribir("carrito_" + K(), carrito);
  $("contador").textContent = Object.values(carrito).reduce((a, b) => a + b, 0);
}
const lineas = () => Object.entries(carrito).map(([id, c]) => ({ p: producto(id), c })).filter(l => l.p);
const subtotal = () => lineas().reduce((a, l) => a + precio(l.p) * l.c, 0);
const envio = () => lineas().length ? P().envio : 0;
const total = () => subtotal() + envio();

function agregar(id, n = 1, abrir = true) { carrito[id] = Math.min(20, (carrito[id] || 0) + n); guardarCarrito(); aviso("Agregado al carrito"); if (abrir) abrirCarrito(); }
function cambiar(id, d) { carrito[id] = (carrito[id] || 0) + d; if (carrito[id] <= 0) delete carrito[id]; guardarCarrito(); abrirCarrito(); }

function pintarFavoritos() { const n = favoritos.length; $("cont-fav").hidden = !n; $("cont-fav").textContent = n; }
async function sincronizarFavoritos() {
  if (!usuario || !sb) return;
  const { data } = await sb.from("favoritos").select("producto_id");
  const remotos = (data || []).map(f => f.producto_id);
  const faltan = favoritos.filter(f => !remotos.includes(f));
  if (faltan.length) await sb.from("favoritos").insert(faltan.map(producto_id => ({ user_id: usuario.id, producto_id })));
  favoritos = [...new Set([...remotos, ...favoritos])];
  escribir("favoritos", favoritos); pintarFavoritos();
}
async function alternarFavorito(id, ev) {
  ev?.stopPropagation(); ev?.preventDefault();
  const esta = favoritos.includes(id);
  favoritos = esta ? favoritos.filter(f => f !== id) : [...favoritos, id];
  escribir("favoritos", favoritos); pintarFavoritos();
  document.querySelectorAll(`[data-fav="${id}"]`).forEach(b => b.classList.toggle("on", !esta));
  aviso(esta ? "Quitado de favoritos" : "Guardado en favoritos");
  if (usuario && sb) {
    if (esta) await sb.from("favoritos").delete().eq("user_id", usuario.id).eq("producto_id", id);
    else await sb.from("favoritos").insert({ user_id: usuario.id, producto_id: id });
  }
  if (location.hash.startsWith("#/favoritos")) render();
}

// ---------------- avisos, panel ----------------
function aviso(t) { const e = $("toast"); e.innerHTML = IC.check.replace("#16a34a", "#4ade80") + esc(t); e.classList.add("on"); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove("on"), 2000); }
function abrirPanel(titulo, html) {
  $("panel-titulo").textContent = titulo; $("panel-cuerpo").innerHTML = html;
  $("velo").classList.add("on"); $("panel").classList.add("on"); $("panel").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function cerrar() {
  $("velo").classList.remove("on"); $("panel").classList.remove("on"); $("panel").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
function abrirCarrito() {
  const ls = lineas();
  if (!ls.length) return abrirPanel("Tu carrito", `<div class="vacio">${IC.bolsa}<p>Tu carrito está vacío</p></div><a class="btn claro ancho" href="#/tienda" onclick="cerrar()">Ver productos</a>`);
  abrirPanel("Tu carrito", ls.map(({ p, c }) => `
    <div class="item"><a class="mini" href="#/producto/${p.id}" onclick="cerrar()">${foto(p)}</a>
      <div class="n">${esc(p.nombre)}<span>${dinero(precio(p) * c)}</span></div>
      <div class="cant"><button onclick="cambiar('${p.id}',-1)" aria-label="Quitar uno">−</button><span>${c}</span><button onclick="cambiar('${p.id}',1)" aria-label="Agregar uno">+</button></div></div>`).join("") + `
    <div class="resumen">
      <div><span>Subtotal</span><span>${dinero(subtotal())}</span></div>
      <div><span>Envío</span><span>${envio() ? dinero(envio()) : "Gratis"}</span></div>
      <div class="tot"><span>Total a pagar al recibir</span><span>${dinero(total())}</span></div>
    </div>
    <a class="btn azul ancho" href="#/checkout" onclick="cerrar()">Finalizar compra ${IC.flecha}</a>
    <button class="btn claro ancho" style="margin-top:.6rem" onclick="cerrar()">Seguir comprando</button>
    <p class="nota" style="margin-top:1rem">🔒 No pagas nada ahora. Pagas cuando lo recibes.</p>`);
}
document.addEventListener("keydown", e => { if (e.key === "Escape") { cerrar(); if (pais) $("modal-pais").classList.remove("on"); } });

// ---------------- país ----------------
function elegirPais(mostrarCerrar) {
  $("paises").innerHTML = CODIGOS.map(k => `
    <button class="opcion-pais${k === pais ? " activa" : ""}" onclick="cambiarPais('${k}')">
      ${bandera(k, 26)}<span><b>${esc(PAISES[k].nombre)}</b><small>Precios en ${PAISES[k].moneda} · pago contra entrega</small></span>
    </button>`).join("");
  $("cerrar-pais").hidden = !mostrarCerrar;
  $("modal-pais").classList.add("on");
}
function cambiarPais(k) {
  pais = k; escribir("pais", k); carrito = leer("carrito_" + k, {});
  $("modal-pais").classList.remove("on"); cerrar(); marco(); render();
}

// ---------------- marco fijo (cabecera, pie) ----------------
function marco() {
  const c = P();
  document.querySelectorAll(".nombre-tienda").forEach(e => e.textContent = TIENDA.nombre);
  $("btn-pais").hidden = CODIGOS.length < 2;
  $("btn-pais").innerHTML = `${bandera(K(), 14)}<span class="txt-pais">${esc(c.nombre)}</span>`;
  $("anuncio").innerHTML = `<b>${envioTxt()}</b> · Pagas en efectivo al recibir`;
  $("pie-lema").textContent = TIENDA.lema;
  $("anio").textContent = new Date().getFullYear();
  $("wa-flotante").href = waLink("Hola, tengo una consulta sobre " + TIENDA.nombre);
  guardarCarrito(); pintarFavoritos();
}

// ---------------- tarjetas de producto ----------------
const tarjeta = p => `
  <article class="card" onclick="ir('#/producto/${p.id}')">
    <div class="foto">${foto(p)}
      ${descuento(p) ? `<span class="insignia">-${descuento(p)}%</span>` : ""}
      ${p.destacado ? `<span class="insignia top">Destacado</span>` : ""}
      <button class="corazon${favoritos.includes(p.id) ? " on" : ""}" data-fav="${p.id}" onclick="alternarFavorito('${p.id}',event)" aria-label="Guardar en favoritos">${IC.corazon}</button>
      <button class="btn rapido" onclick="event.stopPropagation();agregar('${p.id}')">Agregar al carrito</button>
    </div>
    <div class="info">
      <h3>${esc(p.nombre)}</h3>
      <p class="res">${esc(p.resumen)}</p>
      <div class="precio">${precioHTML(p)}</div>
      <div class="cod">${IC.check}Pago contra entrega</div>
    </div>
  </article>`;
const confianza = () => `
  <section class="confianza"><div class="contenedor">
    <div><span class="ic">${IC.dinero}</span><p><b>Pago contra entrega</b><small>Pagas en efectivo al recibir</small></p></div>
    <div><span class="ic">${IC.camion}</span><p><b>${envioTxt()}</b><small>Entrega en ${esc(P().entrega)}</small></p></div>
    <div><span class="ic">${IC.escudo}</span><p><b>Compra segura</b><small>No pagas nada por adelantado</small></p></div>
    <div><span class="ic">${IC.chat}</span><p><b>Soporte por WhatsApp</b><small>Te ayudamos antes y después</small></p></div>
  </div></section>`;

// =============================================================
//  PÁGINAS
// =============================================================
const paginas = {};

paginas[""] = () => {
  const lista = disponibles(), dest = lista.find(p => p.destacado) || lista[0];
  const resenas = RESENAS || [];
  return `
  <section class="hero"><div class="contenedor">
    <div>
      <span class="etiqueta"><span class="punto"></span>Envíos a todo ${esc(P().nombre)}</span>
      <h1>${TIENDA.titular}</h1>
      <p class="sub">${esc(TIENDA.lema)}</p>
      <div class="acciones">
        <a class="btn azul" href="#/tienda">Ver productos ${IC.flecha}</a>
        <a class="btn claro" href="#/ayuda/envios">Cómo funciona</a>
      </div>
      <div class="mini-confianza"><span>${IC.check}Pagas al recibir</span><span>${IC.check}Sin tarjeta</span><span>${IC.check}Atención por WhatsApp</span></div>
    </div>
    ${dest ? `<a class="hero-foto" href="#/producto/${dest.id}">${foto(dest, false)}
      <div class="placa"><div><small>Destacado</small><b>${esc(dest.nombre)}</b></div><span class="precio" style="font-size:1.05rem">${dinero(precio(dest))}</span></div></a>` : ""}
  </div></section>
  ${confianza()}
  <section class="bloque"><div class="contenedor">
    <div class="titulo"><div><h2>Categorías</h2><p>Encuentra lo que buscas para tu espacio.</p></div></div>
    <div class="grid">${CATEGORIAS.map(cat => { const p = lista.find(x => x.categoria === cat.id); return p ? `
      <a class="card" href="#/tienda?cat=${cat.id}"><div class="foto">${foto(p)}</div><div class="info"><h3>${esc(cat.nombre)}</h3><p class="res">${lista.filter(x => x.categoria === cat.id).length} producto(s)</p></div></a>` : ""; }).join("")}</div>
  </div></section>
  <section class="bloque gris"><div class="contenedor">
    <div class="titulo"><div><h2>Más pedidos</h2><p>Seleccionados para transformar tu espacio.</p></div><a class="btn claro" href="#/tienda">Ver todo</a></div>
    <div class="grid">${lista.slice(0, 8).map(tarjeta).join("")}</div>
  </div></section>
  <section class="bloque" id="como-comprar"><div class="contenedor">
    <div class="titulo"><div><h2>Comprar es fácil</h2><p>Sin tarjetas, sin transferencias, sin riesgos.</p></div></div>
    <div class="pasos">
      <div class="paso"><span class="num">PASO 1</span><h3>Elige tu producto</h3><p>Agrégalo al carrito y completa tus datos de entrega en menos de un minuto.</p></div>
      <div class="paso"><span class="num">PASO 2</span><h3>Confirmamos tu pedido</h3><p>Te escribimos por WhatsApp para confirmar la dirección y lo despachamos desde nuestro proveedor.</p></div>
      <div class="paso"><span class="num">PASO 3</span><h3>Pagas al recibir</h3><p>El repartidor te entrega el paquete en tu puerta y pagas en efectivo.</p></div>
    </div>
  </div></section>
  ${resenas.length ? `<section class="bloque gris"><div class="contenedor"><div class="titulo"><div><h2>Lo que dicen nuestros clientes</h2></div></div>
    <div class="resenas">${resenas.map(r => `<div class="resena"><div class="estrellas">${"★".repeat(r.estrellas || 5)}</div><p>"${esc(r.texto)}"</p><small><b>${esc(r.nombre)}</b> · ${esc(r.ciudad || "")}</small></div>`).join("")}</div></div></section>` : ""}
  <section class="bloque"><div class="contenedor faq">
    <div class="titulo"><div><h2>Preguntas frecuentes</h2></div></div>
    ${faq()}
  </div></section>`;
};

const faq = () => `
  <details><summary>¿De verdad pago cuando me llega?</summary><p>Sí. El repartidor te entrega el paquete y en ese momento pagas en efectivo. No necesitas tarjeta ni hacer transferencias.</p></details>
  <details><summary>¿A qué ciudades envían?</summary><p>Enviamos a todo ${esc(P().nombre)} con transportadoras como ${esc(P().transportadoras)}.</p></details>
  <details><summary>¿Cuánto tarda en llegar?</summary><p>Normalmente ${esc(P().entrega)}, según tu ciudad. Los productos salen de la bodega de nuestro proveedor en ${esc(P().nombre)}.</p></details>
  <details><summary>¿Cómo sigo mi pedido?</summary><p>Con tu número de pedido en <a href="#/seguimiento" style="color:var(--acento)">Rastrear pedido</a>, o desde tu cuenta. Cuando sale, te pasamos el número de guía.</p></details>
  <details><summary>¿Necesito crear una cuenta?</summary><p>No. Puedes comprar como invitado. Con una cuenta guardas tus direcciones, tus favoritos y ves todos tus pedidos.</p></details>
  <details><summary>¿Qué pasa si el producto llega dañado?</summary><p>Escríbenos por WhatsApp dentro de las 48 horas con fotos del producto y lo resolvemos. Más detalles en <a href="#/ayuda/cambios" style="color:var(--acento)">Cambios y garantía</a>.</p></details>`;

// ---------- tienda (catálogo con búsqueda, filtros y orden) ----------
paginas["tienda"] = (_, q) => {
  const busca = (q.get("q") || "").trim(), cat = q.get("cat") || "", orden = q.get("orden") || "";
  const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  let lista = disponibles().filter(p => (!cat || p.categoria === cat) && (!busca || norm(p.nombre + " " + p.resumen + " " + (p.puntos || []).join(" ")).includes(norm(busca))));
  if (orden === "menor") lista.sort((a, b) => precio(a) - precio(b));
  if (orden === "mayor") lista.sort((a, b) => precio(b) - precio(a));
  if (orden === "descuento") lista.sort((a, b) => descuento(b) - descuento(a));
  const url = urlTienda;
  setTimeout(() => { $("q-cab").value = busca; }, 0);
  return `<div class="contenedor pagina">
    <div class="migas"><a href="#/">Inicio</a> / Tienda</div>
    <h1>${busca ? `Resultados para “${esc(busca)}”` : cat ? esc(CATEGORIAS.find(c => c.id === cat)?.nombre || "Tienda") : "Todos los productos"}</h1>
    <p class="sub">Pago contra entrega · ${envioTxt()}</p>
    <form class="buscador menu-movil" style="max-width:none;margin-bottom:1rem" onsubmit="event.preventDefault();ir(urlTienda('q',this.q.value.trim()))">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
      <input name="q" type="search" value="${esc(busca)}" placeholder="Buscar productos" style="width:100%"></form>
    <div class="barra-tienda">
      <div class="chips"><a class="chip${!cat ? " on" : ""}" href="${url("cat", "")}">Todos</a>${CATEGORIAS.map(c => `<a class="chip${cat === c.id ? " on" : ""}" href="${url("cat", c.id)}">${esc(c.nombre)}</a>`).join("")}</div>
      <div style="display:flex;gap:.8rem;align-items:center"><span class="contador-res">${lista.length} producto(s)</span>
        <select aria-label="Ordenar" onchange="ir(urlTienda('orden',this.value))">
          <option value="">Recomendados</option><option value="menor"${orden === "menor" ? " selected" : ""}>Precio: menor a mayor</option>
          <option value="mayor"${orden === "mayor" ? " selected" : ""}>Precio: mayor a menor</option><option value="descuento"${orden === "descuento" ? " selected" : ""}>Mayor descuento</option>
        </select></div>
    </div>
    ${lista.length ? `<div class="grid">${lista.map(tarjeta).join("")}</div>` : `<div class="vacio">${IC.bolsa}<p>No encontramos productos${busca ? ` para “${esc(busca)}”` : ""}.</p><a class="btn claro" href="#/tienda" style="margin-top:1rem">Ver todos</a></div>`}
  </div>`;
};

function urlTienda(k, v) {
  const n = new URLSearchParams(location.hash.startsWith("#/tienda") ? location.hash.split("?")[1] || "" : "");
  v ? n.set(k, v) : n.delete(k);
  const t = n.toString(); return "#/tienda" + (t ? "?" + t : "");
}

// ---------- producto ----------
paginas["producto"] = ([id]) => {
  const p = producto(id);
  if (!p) return noEncontrado();
  document.title = `${p.nombre} · ${TIENDA.nombre}`;
  const cat = CATEGORIAS.find(c => c.id === p.categoria);
  const relacionados = disponibles().filter(x => x.id !== p.id).slice(0, 4);
  setTimeout(() => cargarResenasProducto(p.id), 0);
  return `<div class="contenedor pagina">
    <div class="migas"><a href="#/">Inicio</a> / <a href="#/tienda">Tienda</a>${cat ? ` / <a href="#/tienda?cat=${cat.id}">${esc(cat.nombre)}</a>` : ""}</div>
    <div class="prod">
      <div class="galeria">
        <div class="principal" id="foto-grande">${foto(p, false)}${descuento(p) ? `<span class="insignia">-${descuento(p)}%</span>` : ""}
          <button class="corazon${favoritos.includes(p.id) ? " on" : ""}" data-fav="${p.id}" onclick="alternarFavorito('${p.id}',event)" aria-label="Guardar en favoritos">${IC.corazon}</button></div>
        ${p.fotos.length > 1 ? `<div class="miniaturas">${p.fotos.map((f, i) => `<img src="${esc(f)}" alt="" class="${i ? "" : "on"}" onclick="document.querySelector('#foto-grande img').src=this.src;document.querySelectorAll('.miniaturas img').forEach(x=>x.classList.toggle('on',x===this))">`).join("")}</div>` : ""}
      </div>
      <div>
        ${cat ? `<span class="categoria">${esc(cat.nombre)}</span>` : ""}
        <h1>${esc(p.nombre)}</h1>
        <p style="color:var(--suave)">${esc(p.resumen)}</p>
        <div class="precio">${precioHTML(p)}</div>
        <div class="comprar">
          <div class="cant"><button onclick="const s=this.nextElementSibling;s.textContent=Math.max(1,+s.textContent-1)" aria-label="Menos">−</button><span id="cant-prod">1</span><button onclick="const s=this.previousElementSibling;s.textContent=Math.min(20,+s.textContent+1)" aria-label="Más">+</button></div>
          <button class="btn azul" onclick="agregar('${p.id}', +$('cant-prod').textContent)">Agregar al carrito</button>
        </div>
        <button class="btn claro ancho" onclick="agregar('${p.id}', +$('cant-prod').textContent, false); ir('#/checkout')">Comprar ahora · pagas al recibir</button>
        <ul class="puntos">${(p.puntos || []).map(x => `<li>${IC.check}${esc(x)}</li>`).join("")}</ul>
        <div class="caja-info">
          <div>${IC.dinero}<p><b>Pago contra entrega</b><small>Pagas en efectivo cuando el repartidor te lo entrega.</small></p></div>
          <div>${IC.camion}<p><b>${envioTxt()}</b><small>Llega en ${esc(P().entrega)}. Sale directo de la bodega de nuestro proveedor.</small></p></div>
          <div>${IC.chat}<p><b>Confirmamos por WhatsApp</b><small>Te escribimos antes de despachar para confirmar tu dirección.</small></p></div>
        </div>
      </div>
    </div>
    <section style="margin-top:4rem" id="resenas-prod"></section>
    ${relacionados.length ? `<section style="margin-top:4rem"><div class="titulo"><div><h2>También te puede gustar</h2></div></div><div class="grid">${relacionados.map(tarjeta).join("")}</div></section>` : ""}
  </div>`;
};
async function cargarResenasProducto(id) {
  const caja = $("resenas-prod"); if (!caja) return;
  let lista = (RESENAS || []).filter(r => !r.producto || r.producto === id);
  if (sb) {
    const { data } = await sb.from("resenas").select("nombre, estrellas, texto, created_at").eq("producto_id", id).eq("aprobada", true).order("created_at", { ascending: false }).limit(30);
    lista = [...(data || []), ...lista];
  }
  if (!lista.length || !$("resenas-prod")) return;
  const prom = lista.reduce((a, r) => a + (r.estrellas || 5), 0) / lista.length;
  caja.innerHTML = `<div class="titulo"><div><h2>Opiniones</h2><p><span class="estrellas">${"★".repeat(Math.round(prom))}</span> ${prom.toFixed(1)} de 5 · ${lista.length} opinión(es)</p></div></div>
    <div class="resenas">${lista.map(r => `<div class="resena"><div class="estrellas">${"★".repeat(r.estrellas || 5)}</div><p>"${esc(r.texto)}"</p><small><b>${esc(r.nombre)}</b>${r.ciudad ? " · " + esc(r.ciudad) : ""}</small></div>`).join("")}</div>`;
}

// ---------- favoritos ----------
paginas["favoritos"] = () => {
  const lista = disponibles().filter(p => favoritos.includes(p.id));
  return `<div class="contenedor pagina">
    <div class="migas"><a href="#/">Inicio</a> / Favoritos</div>
    <h1>Tus favoritos</h1>
    <p class="sub">${usuario ? "Se guardan en tu cuenta." : `Se guardan en este dispositivo. <a href="#/cuenta" style="color:var(--acento);font-weight:600">Inicia sesión</a> para verlos en cualquier lugar.`}</p>
    ${lista.length ? `<div class="grid">${lista.map(tarjeta).join("")}</div>` : `<div class="vacio">${IC.corazon.replace(/18/g, "56")}<p>Aún no guardas productos. Toca el corazón en los que te gusten.</p><a class="btn claro" href="#/tienda" style="margin-top:1rem">Ver productos</a></div>`}
  </div>`;
};

// ---------- checkout ----------
let direccionElegida = null;
paginas["checkout"] = async () => {
  const ls = lineas(), c = P();
  if (!ls.length) return `<div class="contenedor pagina"><div class="vacio">${IC.bolsa}<p>Tu carrito está vacío.</p><a class="btn azul" href="#/tienda" style="margin-top:1rem">Ver productos</a></div></div>`;
  let dirs = [];
  if (usuario && sb) { const { data } = await sb.from("direcciones").select("*").eq("pais", K()).order("predeterminada", { ascending: false }); dirs = data || []; }
  direccionElegida = dirs[0]?.id || null;
  return `<div class="contenedor pagina">
    <div class="migas"><a href="#/">Inicio</a> / <a href="javascript:abrirCarrito()">Carrito</a> / Finalizar compra</div>
    <h1>Finalizar compra</h1>
    <p class="sub">Pago contra entrega · no pagas nada ahora.</p>
    <div class="dos-col">
      <form class="tarjeta" id="form-pedido" onsubmit="pedir(event)">
        ${!usuario && sb ? `<div class="exito" style="background:var(--fondo);color:var(--texto);border-color:var(--linea)">¿Ya tienes cuenta? <a href="#/cuenta?volver=checkout" style="color:var(--acento);font-weight:600">Inicia sesión</a> para usar tus direcciones guardadas. También puedes comprar como invitado.</div>` : ""}
        ${dirs.length ? `<p class="seccion-form">Tus direcciones</p><div class="lista">${dirs.map(d => `
          <div class="direccion elegible${d.id === direccionElegida ? " on" : ""}" onclick="direccionElegida='${d.id}';document.querySelectorAll('.direccion.elegible').forEach(x=>x.classList.toggle('on',x===this));$('nueva-dir').hidden=true">
            <div><b>${esc(d.nombre)}</b> · ${esc(d.celular)}<br>${esc(d.direccion)}, ${esc(d.ciudad)}, ${esc(d.region)}${d.referencia ? `<br><small style="color:var(--suave)">${esc(d.referencia)}</small>` : ""}</div></div>`).join("")}
          <button type="button" class="enlace" style="justify-self:start" onclick="direccionElegida=null;document.querySelectorAll('.direccion.elegible').forEach(x=>x.classList.remove('on'));$('nueva-dir').hidden=false">+ Usar otra dirección</button></div>` : ""}
        <div id="nueva-dir" ${dirs.length ? "hidden" : ""} style="display:grid;gap:.8rem">
          <p class="seccion-form">Datos de entrega · ${esc(c.nombre)}</p>
          ${camposDireccion(perfil ? { nombre: perfil.nombre, celular: perfil.celular } : {})}
          ${usuario ? `<label style="display:flex;gap:.5rem;align-items:center;font-weight:500"><input type="checkbox" name="guardar" checked style="width:auto"> Guardar esta dirección en mi cuenta</label>` : ""}
        </div>
        ${!usuario ? `<label>Correo (opcional)<input name="email" type="email" autocomplete="email" placeholder="Para enviarte novedades de tu pedido"></label>` : ""}
        <label>Notas para el pedido (opcional)<input name="notas" maxlength="200" placeholder="Ej: entregar en la tarde"></label>
        <div id="error-pedido"></div>
        <button class="btn azul ancho" id="btn-pedir" style="margin-top:.4rem">Confirmar pedido · ${dinero(total())}</button>
        <p class="nota">🔒 Pagas en efectivo cuando recibes el producto.</p>
      </form>
      <div class="tarjeta">
        <p class="seccion-form" style="margin-top:0">Tu pedido</p>
        ${ls.map(({ p, c: n }) => `<div class="item"><div class="mini">${foto(p)}</div><div class="n">${esc(p.nombre)}<span>Cantidad: ${n}</span></div><b style="color:var(--tinta)">${dinero(precio(p) * n)}</b></div>`).join("")}
        <div class="resumen">
          <div><span>Subtotal</span><span>${dinero(subtotal())}</span></div>
          <div><span>Envío</span><span>${envio() ? dinero(envio()) : "Gratis"}</span></div>
          <div class="tot"><span>Total a pagar al recibir</span><span>${dinero(total())}</span></div>
        </div>
        <div class="caja-info" style="border:0;padding:0">
          <div>${IC.camion}<p><b>Entrega en ${esc(c.entrega)}</b><small>Con ${esc(c.transportadoras)}. Sale de la bodega de nuestro proveedor.</small></p></div>
          <div>${IC.chat}<p><b>Te confirmamos por WhatsApp</b><small>Antes de despachar revisamos contigo la dirección.</small></p></div>
        </div>
      </div>
    </div>
  </div>`;
};
const camposDireccion = (d = {}) => {
  const c = P();
  return `<label>Nombre y apellido<input name="nombre" required maxlength="80" autocomplete="name" value="${esc(d.nombre || "")}"></label>
    <label>Celular<input name="celular" required inputmode="tel" pattern="${c.celular.patron}" placeholder="${c.celular.ejemplo}" autocomplete="tel" value="${esc(d.celular || "")}" title="Número celular de ${esc(c.nombre)}, por ejemplo ${c.celular.ejemplo}"></label>
    <div class="fila">
      <label>${c.region}<select name="region" required><option value="">Selecciona</option>${c.regiones.map(x => `<option${d.region === x ? " selected" : ""}>${x}</option>`).join("")}</select></label>
      <label>Ciudad<input name="ciudad" required maxlength="60" autocomplete="address-level2" value="${esc(d.ciudad || "")}"></label>
    </div>
    <label>Dirección<textarea name="direccion" rows="2" required maxlength="200" placeholder="Calle principal, calle secundaria y número" autocomplete="street-address">${esc(d.direccion || "")}</textarea></label>
    <label>Referencia (opcional)<input name="referencia" maxlength="120" placeholder="Ej: casa blanca junto a la farmacia" value="${esc(d.referencia || "")}"></label>`;
};

async function pedir(e) {
  e.preventDefault();
  const f = e.target, d = Object.fromEntries(new FormData(f)), c = P(), btn = $("btn-pedir");
  let dir;
  if (direccionElegida && $("nueva-dir").hidden) {
    const { data } = await sb.from("direcciones").select("*").eq("id", direccionElegida).single();
    dir = data;
  } else {
    for (const k of ["nombre", "celular", "region", "ciudad", "direccion"]) if (!d[k]) { f.querySelector(`[name=${k}]`)?.reportValidity(); return; }
    dir = { nombre: d.nombre, celular: d.celular, region: d.region, ciudad: d.ciudad, direccion: d.direccion, referencia: d.referencia || "" };
  }
  const items = lineas().map(({ p, c: n }) => ({ id: p.id, nombre: p.nombre, cantidad: n, precio: precio(p), dropi: (p.dropi || {})[K()] || null }));
  btn.disabled = true; btn.textContent = "Enviando pedido…"; $("error-pedido").innerHTML = "";
  let numero;
  try {
    if (sb) {
      const { data, error } = await sb.rpc("crear_pedido", {
        p_pais: K(), p_items: items, p_subtotal: subtotal(), p_envio: envio(), p_total: total(),
        p_nombre: dir.nombre, p_celular: dir.celular, p_region: dir.region, p_ciudad: dir.ciudad,
        p_direccion: dir.direccion, p_referencia: dir.referencia || "", p_email: usuario?.email || d.email || "", p_notas: d.notas || "",
      });
      if (error) throw error;
      numero = data;
      if (usuario && d.guardar && !(direccionElegida && $("nueva-dir").hidden)) {
        const { count } = await sb.from("direcciones").select("id", { count: "exact", head: true });
        await sb.from("direcciones").insert({ user_id: usuario.id, pais: K(), ...dir, predeterminada: !count });
      }
    } else {
      numero = "SR-" + Date.now().toString().slice(-6);
    }
  } catch (err) {
    console.error(err);
    btn.disabled = false; btn.textContent = `Confirmar pedido · ${dinero(total())}`;
    $("error-pedido").innerHTML = `<div class="error">No pudimos registrar tu pedido. Inténtalo de nuevo o escríbenos por WhatsApp.</div>`;
    return;
  }
  const texto = [
    `🛒 *Pedido ${numero} - ${TIENDA.nombre}* ${c.nombre}`, "",
    ...items.map(i => `• ${i.cantidad} x ${i.nombre} (${dinero(i.precio * i.cantidad)})`),
    envio() ? `• Envío: ${dinero(envio())}` : "• Envío: gratis",
    `*Total a pagar al recibir: ${dinero(total())}*`, "",
    `👤 ${dir.nombre}`, `📱 ${dir.celular}`, `📍 ${dir.direccion}, ${dir.ciudad}, ${dir.region}, ${c.nombre}`,
    dir.referencia ? `🏠 Referencia: ${dir.referencia}` : "", d.notas ? `📝 ${d.notas}` : "",
  ].filter(Boolean).join("\n").replace("\n\n\n", "\n\n");
  escribir("ultimo_pedido", { numero, texto, total: total(), pais: K() });
  carrito = {}; guardarCarrito();
  ir("#/pedido/" + numero);
}

paginas["pedido"] = ([numero]) => {
  const u = leer("ultimo_pedido", {});
  const texto = u.numero === numero ? u.texto : `Hola, hice el pedido ${numero} en ${TIENDA.nombre}.`;
  return `<div class="contenedor pagina"><div class="confirmado">
    <div class="ok"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg></div>
    <h1>¡Pedido recibido!</h1>
    <p class="sub" style="margin-bottom:.4rem">Tu número de pedido es</p>
    <div class="numero-pedido">${esc(numero)}</div>
    <p style="margin:1rem 0 1.6rem;color:var(--suave)">Para despacharlo más rápido, envíanos la confirmación por WhatsApp. Pagas ${u.numero === numero ? `<b style="color:var(--tinta)">${dinero(u.total, u.pais)}</b>` : ""} en efectivo cuando lo recibas.</p>
    <a class="btn wa ancho" href="${waLink(texto)}" target="_blank" rel="noopener">Enviar confirmación por WhatsApp</a>
    <div style="display:flex;gap:.6rem;margin-top:.7rem">
      <a class="btn claro" style="flex:1" href="${usuario ? "#/cuenta/pedidos" : "#/seguimiento?n=" + encodeURIComponent(numero)}">Ver mi pedido</a>
      <a class="btn claro" style="flex:1" href="#/tienda">Seguir comprando</a>
    </div>
    ${!usuario && sb ? `<p class="nota" style="margin-top:1.4rem">Guarda tu número de pedido. Si <a href="#/cuenta" style="color:var(--acento);font-weight:600">creas una cuenta</a> podrás ver todos tus pedidos.</p>` : ""}
  </div></div>`;
};

// ---------- seguimiento sin cuenta ----------
const PASOS = ["pendiente", "confirmado", "enviado", "entregado"];
const lineaTiempo = e => e === "cancelado" ? `<p class="error" style="margin:1rem 0">Este pedido fue cancelado.</p>` :
  `<div class="linea-tiempo">${PASOS.map((s, i) => `<div class="${PASOS.indexOf(e) >= i ? "hecho" : ""}">${i === 0 ? "Recibido" : ESTADOS[s]}</div>`).join("")}</div>`;
const detallePedido = o => `
  <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap">
    <div><b style="color:var(--tinta);font-size:1.1rem">${esc(o.numero)}</b><br><small style="color:var(--suave)">${fecha(o.created_at)}</small></div>${estadoHTML(o.estado)}</div>
  ${lineaTiempo(o.estado)}
  ${o.guia ? `<div class="exito" style="margin-bottom:1rem">📦 Guía ${o.transportadora ? "de " + esc(o.transportadora) + ": " : ""}<b>${esc(o.guia)}</b></div>` : ""}
  ${(o.items || []).map(i => { const p = PRODUCTOS.find(x => x.id === i.id); return `<div class="item"><div class="mini">${p ? foto(p) : ""}</div><div class="n">${esc(i.nombre)}<span>Cantidad: ${i.cantidad}</span></div><b style="color:var(--tinta)">${dinero(i.precio * i.cantidad, o.pais)}</b></div>`; }).join("")}
  <div class="resumen"><div class="tot" style="border:0;margin:0;padding:0"><span>Total a pagar al recibir</span><span>${dinero(o.total, o.pais)}</span></div></div>`;

paginas["seguimiento"] = (_, q) => {
  setTimeout(() => { if (q.get("n") && $("f-seg")) $("f-seg").numero.value = q.get("n"); }, 0);
  return `<div class="contenedor pagina"><div class="auth">
    <h1>Rastrear pedido</h1>
    <p class="sub">Escribe tu número de pedido y el celular que usaste al comprar.</p>
    ${sb ? `<form class="tarjeta" id="f-seg" onsubmit="buscarPedido(event)">
      <label>Número de pedido<input name="numero" required placeholder="SR-00001" style="text-transform:uppercase"></label>
      <label>Celular<input name="celular" required inputmode="tel" placeholder="${P().celular.ejemplo}"></label>
      <button class="btn azul ancho">Buscar</button>
    </form><div id="res-seg" style="margin-top:1.4rem"></div>` :
    `<div class="tarjeta"><p>Escríbenos por WhatsApp con tu número de pedido y te contamos cómo va.</p><a class="btn wa ancho" style="margin-top:1rem" target="_blank" href="${waLink("Hola, quiero saber cómo va mi pedido")}">Escribir por WhatsApp</a></div>`}
  </div></div>`;
};
async function buscarPedido(e) {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  $("res-seg").innerHTML = `<div class="cargando">Buscando…</div>`;
  const { data, error } = await sb.rpc("seguir_pedido", { p_numero: d.numero.trim().toUpperCase(), p_celular: d.celular });
  $("res-seg").innerHTML = error || !data?.length ? `<div class="error">No encontramos un pedido con esos datos. Revisa el número y el celular.</div>` : `<div class="tarjeta">${detallePedido(data[0])}</div>`;
}

// ---------- cuenta ----------
paginas["cuenta"] = async (partes, q) => {
  if (!sb) return `<div class="contenedor pagina"><div class="auth"><h1>Mi cuenta</h1><p class="sub">Las cuentas estarán disponibles muy pronto. Mientras tanto puedes comprar como invitado.</p><a class="btn azul" href="#/tienda">Ver productos</a></div></div>`;
  if (!usuario) return formAuth(q.get("modo") || "entrar", q.get("volver"));
  const sec = partes[0] || "pedidos";
  const menu = [["pedidos", "Mis pedidos"], ["perfil", "Mis datos"], ["direcciones", "Direcciones"], ["favoritos", "Favoritos", "#/favoritos"]];
  if (esAdmin) menu.push(["admin", "Panel de la tienda", "#/admin"]);
  let cuerpo = "";
  if (sec === "pedidos" && partes[1]) {
    const { data: o } = await sb.from("pedidos").select("*").eq("numero", partes[1]).maybeSingle();
    if (!o) cuerpo = `<p>No encontramos ese pedido.</p>`;
    else {
      const yaOpinados = o.estado === "entregado" ? ((await sb.from("resenas").select("producto_id").eq("pedido_id", o.id)).data || []).map(r => r.producto_id) : [];
      cuerpo = `<a class="enlace" href="#/cuenta/pedidos">← Mis pedidos</a><div class="tarjeta" style="margin-top:1rem">${detallePedido(o)}
        <p style="font-size:.9rem;color:var(--suave)">Entrega: ${esc(o.direccion)}, ${esc(o.ciudad)}, ${esc(o.region)}</p></div>
        ${o.estado === "entregado" ? `<div class="tarjeta" style="margin-top:1rem"><h3 style="margin-bottom:.8rem">Cuéntanos qué te pareció</h3>${(o.items || []).map(i => yaOpinados.includes(i.id) ? `<p style="margin-bottom:.6rem">${IC.check} Gracias por opinar sobre ${esc(i.nombre)}.</p>` : `
          <form class="lista" style="margin-bottom:1.2rem" onsubmit="enviarResena(event,'${esc(i.id)}',${o.id})"><b style="color:var(--tinta)">${esc(i.nombre)}</b>
            <div class="estrellas-input" data-v="5">${[1, 2, 3, 4, 5].map(n => `<span class="on" onclick="const c=this.parentNode;c.dataset.v=${n};[...c.children].forEach((s,j)=>s.classList.toggle('on',j<${n}))">★</span>`).join("")}</div>
            <textarea name="texto" rows="2" required maxlength="400" placeholder="¿Cómo te fue con el producto?"></textarea><button class="btn claro">Enviar opinión</button></form>`).join("")}</div>` : ""}
        <a class="btn wa" style="margin-top:1rem" target="_blank" href="${waLink(`Hola, tengo una consulta sobre mi pedido ${o.numero}`)}">Preguntar por este pedido</a>`;
    }
  } else if (sec === "pedidos") {
    const { data } = await sb.from("pedidos").select("numero, created_at, total, estado, pais, items").order("created_at", { ascending: false });
    cuerpo = `<h2 style="margin-bottom:1rem">Mis pedidos</h2>${data?.length ? `<table class="tabla"><thead><tr><th>Pedido</th><th class="ocultar-movil">Fecha</th><th>Total</th><th>Estado</th></tr></thead><tbody>
      ${data.map(o => `<tr class="click" onclick="ir('#/cuenta/pedidos/${esc(o.numero)}')"><td><b style="color:var(--tinta)">${esc(o.numero)}</b><br><small style="color:var(--suave)">${(o.items || []).reduce((a, i) => a + i.cantidad, 0)} producto(s)</small></td><td class="ocultar-movil">${fecha(o.created_at)}</td><td>${dinero(o.total, o.pais)}</td><td>${estadoHTML(o.estado)}</td></tr>`).join("")}</tbody></table>` :
      `<div class="vacio">${IC.bolsa}<p>Aún no tienes pedidos.</p><a class="btn azul" href="#/tienda" style="margin-top:1rem">Ver productos</a></div>`}`;
  } else if (sec === "perfil") {
    cuerpo = `<h2 style="margin-bottom:1rem">Mis datos</h2>
      <form class="tarjeta" onsubmit="guardarPerfil(event)" style="margin-bottom:1.2rem">
        <label>Correo<input value="${esc(usuario.email)}" disabled></label>
        <label>Nombre y apellido<input name="nombre" maxlength="80" value="${esc(perfil?.nombre || "")}"></label>
        <label>Celular<input name="celular" inputmode="tel" maxlength="15" value="${esc(perfil?.celular || "")}" placeholder="${P().celular.ejemplo}"></label>
        <button class="btn azul">Guardar cambios</button></form>
      <form class="tarjeta" onsubmit="cambiarClave(event)"><b style="color:var(--tinta)">Cambiar contraseña</b>
        <label>Nueva contraseña<input name="clave" type="password" minlength="8" required autocomplete="new-password"></label>
        <button class="btn claro">Cambiar contraseña</button><div id="msg-clave"></div></form>
      <p style="margin-top:1.4rem;font-size:.88rem;color:var(--suave)">¿Quieres borrar tu cuenta y tus datos? Escríbenos por <a target="_blank" style="color:var(--acento)" href="${waLink("Hola, quiero eliminar mi cuenta de " + TIENDA.nombre + " (" + usuario.email + ")")}">WhatsApp</a>.</p>`;
  } else if (sec === "direcciones") {
    const { data } = await sb.from("direcciones").select("*").order("created_at");
    cuerpo = `<h2 style="margin-bottom:1rem">Direcciones</h2><div class="lista">
      ${(data || []).map(d => `<div class="direccion"><div><b>${esc(d.nombre)}</b> · ${esc(d.celular)} ${d.predeterminada ? `<span class="estado e-confirmado">Principal</span>` : ""}<br>${esc(d.direccion)}, ${esc(d.ciudad)}, ${esc(d.region)} · ${esc(PAISES[d.pais]?.nombre || d.pais)}</div>
        <div style="display:grid;gap:.3rem;align-content:start">${d.predeterminada ? "" : `<button class="enlace" onclick="principalDireccion('${d.id}')">Hacer principal</button>`}<button class="enlace" style="color:var(--oferta)" onclick="borrarDireccion('${d.id}')">Eliminar</button></div></div>`).join("") || `<p style="color:var(--suave)">Aún no tienes direcciones guardadas.</p>`}
      </div>
      <form class="tarjeta" style="margin-top:1.4rem" onsubmit="nuevaDireccion(event)"><b style="color:var(--tinta)">Agregar dirección en ${esc(P().nombre)}</b>${camposDireccion({ nombre: perfil?.nombre, celular: perfil?.celular })}<button class="btn azul">Guardar dirección</button></form>`;
  }
  return `<div class="contenedor pagina">
    <div class="migas"><a href="#/">Inicio</a> / Mi cuenta</div>
    <h1>Hola${perfil?.nombre ? ", " + esc(perfil.nombre.split(" ")[0]) : ""} ✨</h1><p class="sub">${esc(usuario.email)}</p>
    <div class="cuenta">
      <div class="menu-cuenta">${menu.map(([k, t, h]) => `<a href="${h || "#/cuenta/" + k}" class="${sec === k ? "on" : ""}">${t}</a>`).join("")}<button onclick="salir()">Cerrar sesión</button></div>
      <div>${cuerpo}</div>
    </div></div>`;
};
const formAuth = (modo, volver) => `<div class="contenedor pagina"><div class="auth">
  <h1 style="text-align:center">${modo === "registro" ? "Crea tu cuenta" : "Bienvenida de nuevo"}</h1>
  <p class="sub" style="text-align:center">Guarda tus direcciones, tus favoritos y sigue tus pedidos.</p>
  <div class="tabs"><button class="${modo !== "registro" ? "on" : ""}" onclick="ir('#/cuenta?modo=entrar${volver ? "&volver=" + volver : ""}')">Iniciar sesión</button><button class="${modo === "registro" ? "on" : ""}" onclick="ir('#/cuenta?modo=registro${volver ? "&volver=" + volver : ""}')">Crear cuenta</button></div>
  <form class="tarjeta" onsubmit="autenticar(event,'${modo}','${esc(volver || "")}')">
    ${modo === "registro" ? `<label>Nombre y apellido<input name="nombre" required maxlength="80" autocomplete="name"></label>` : ""}
    <label>Correo<input name="email" type="email" required autocomplete="email"></label>
    <label>Contraseña<input name="clave" type="password" required minlength="${modo === "registro" ? 8 : 1}" autocomplete="${modo === "registro" ? "new-password" : "current-password"}"${modo === "registro" ? ' placeholder="Mínimo 8 caracteres"' : ""}></label>
    <div id="msg-auth"></div>
    <button class="btn azul ancho">${modo === "registro" ? "Crear cuenta" : "Iniciar sesión"}</button>
    ${modo !== "registro" ? `<button type="button" class="enlace" onclick="ir('#/recuperar')" style="justify-self:center">¿Olvidaste tu contraseña?</button>` : `<p class="nota" style="display:block;text-align:center">Al crear tu cuenta aceptas los <a href="#/ayuda/terminos" style="color:var(--acento)">términos</a> y la <a href="#/ayuda/privacidad" style="color:var(--acento)">política de privacidad</a>.</p>`}
  </form></div></div>`;

const traducir = m => /Invalid login/i.test(m) ? "Correo o contraseña incorrectos." : /already registered/i.test(m) ? "Ese correo ya tiene una cuenta. Inicia sesión." :
  /Email not confirmed/i.test(m) ? "Primero confirma tu correo con el enlace que te enviamos." : /rate limit/i.test(m) ? "Demasiados intentos. Espera unos minutos." :
  /Password should/i.test(m) ? "La contraseña es muy débil. Usa al menos 8 caracteres." : "Algo salió mal. Inténtalo de nuevo.";
async function autenticar(e, modo, volver) {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target)), b = e.target.querySelector("button.btn");
  b.disabled = true; $("msg-auth").innerHTML = "";
  const r = modo === "registro"
    ? await sb.auth.signUp({ email: d.email.trim(), password: d.clave, options: { data: { nombre: d.nombre.trim() }, emailRedirectTo: urlRetorno() } })
    : await sb.auth.signInWithPassword({ email: d.email.trim(), password: d.clave });
  b.disabled = false;
  if (r.error) { $("msg-auth").innerHTML = `<div class="error">${traducir(r.error.message)}</div>`; return; }
  if (modo === "registro" && !r.data.session) { $("msg-auth").innerHTML = `<div class="exito">¡Listo! Te enviamos un correo para confirmar tu cuenta.</div>`; return; }
  await cargarUsuario(r.data.session);
  if (modo === "registro" && d.nombre) await sb.from("perfiles").upsert({ id: usuario.id, nombre: d.nombre.trim() });
  aviso(modo === "registro" ? "Cuenta creada" : "Sesión iniciada");
  ir(volver === "checkout" ? "#/checkout" : "#/cuenta");
}
async function salir() { await sb.auth.signOut(); await cargarUsuario(null); aviso("Sesión cerrada"); ir("#/"); }
async function guardarPerfil(e) {
  e.preventDefault(); const d = Object.fromEntries(new FormData(e.target));
  const { error } = await sb.from("perfiles").upsert({ id: usuario.id, nombre: d.nombre.trim(), celular: d.celular.trim() });
  if (!error) { perfil = { ...perfil, ...d }; aviso("Datos guardados"); render(); }
}
async function cambiarClave(e) {
  e.preventDefault(); const d = Object.fromEntries(new FormData(e.target));
  const { error } = await sb.auth.updateUser({ password: d.clave });
  $("msg-clave").innerHTML = error ? `<div class="error">${traducir(error.message)}</div>` : `<div class="exito">Contraseña actualizada.</div>`;
  if (!error) e.target.reset();
}
async function nuevaDireccion(e) {
  e.preventDefault(); const d = Object.fromEntries(new FormData(e.target));
  const { count } = await sb.from("direcciones").select("id", { count: "exact", head: true });
  await sb.from("direcciones").insert({ user_id: usuario.id, pais: K(), nombre: d.nombre, celular: d.celular, region: d.region, ciudad: d.ciudad, direccion: d.direccion, referencia: d.referencia || "", predeterminada: !count });
  aviso("Dirección guardada"); render();
}
async function borrarDireccion(id) { if (!confirm("¿Eliminar esta dirección?")) return; await sb.from("direcciones").delete().eq("id", id); render(); }
async function principalDireccion(id) {
  await sb.from("direcciones").update({ predeterminada: false }).eq("user_id", usuario.id);
  await sb.from("direcciones").update({ predeterminada: true }).eq("id", id); render();
}
async function enviarResena(e, productoId, pedidoId) {
  e.preventDefault(); const f = e.target;
  const { error } = await sb.from("resenas").insert({ user_id: usuario.id, pedido_id: pedidoId, producto_id: productoId, estrellas: +f.querySelector(".estrellas-input").dataset.v, texto: f.texto.value.trim(), nombre: (perfil?.nombre || "Cliente").split(" ").slice(0, 2).map((x, i) => i ? x[0] + "." : x).join(" ") });
  if (!error) { aviso("¡Gracias por tu opinión!"); render(); }
}

paginas["recuperar"] = () => `<div class="contenedor pagina"><div class="auth">
  <h1>Recuperar contraseña</h1><p class="sub">Te enviaremos un enlace a tu correo para crear una nueva.</p>
  <form class="tarjeta" onsubmit="recuperar(event)"><label>Correo<input name="email" type="email" required></label><div id="msg-rec"></div><button class="btn azul ancho">Enviar enlace</button></form>
  <p class="nota" style="margin-top:1rem">¿No te llega? Escríbenos por <a target="_blank" style="color:var(--acento)" href="${waLink("Hola, no puedo entrar a mi cuenta de " + TIENDA.nombre)}">WhatsApp</a>.</p></div></div>`;
async function recuperar(e) {
  e.preventDefault(); const d = Object.fromEntries(new FormData(e.target));
  const { error } = await sb.auth.resetPasswordForEmail(d.email.trim(), { redirectTo: urlRetorno() });
  $("msg-rec").innerHTML = error ? `<div class="error">${traducir(error.message)}</div>` : `<div class="exito">Si el correo tiene una cuenta, te llegará el enlace en unos minutos.</div>`;
}
paginas["nueva-clave"] = () => `<div class="contenedor pagina"><div class="auth">
  <h1>Nueva contraseña</h1>
  <form class="tarjeta" onsubmit="cambiarClave(event).then(()=>setTimeout(()=>ir('#/cuenta'),1200))"><label>Nueva contraseña<input name="clave" type="password" minlength="8" required autocomplete="new-password"></label><div id="msg-clave"></div><button class="btn azul ancho">Guardar</button></form></div></div>`;

// ---------- panel de administración ----------
paginas["admin"] = async (partes, q) => {
  if (!sb || !usuario) return formAuth("entrar");
  if (!esAdmin) return noEncontrado();
  if (partes[0] === "opiniones") {
    const { data } = await sb.from("resenas").select("*").order("created_at", { ascending: false }).limit(100);
    return marcoAdmin("opiniones", `<h2 style="margin-bottom:1rem">Opiniones de clientes</h2><div class="lista">${(data || []).map(r => `
      <div class="direccion"><div><span class="estrellas">${"★".repeat(r.estrellas)}</span> · <b>${esc(r.nombre)}</b> · ${esc(PRODUCTOS.find(p => p.id === r.producto_id)?.nombre || r.producto_id)}<br>"${esc(r.texto)}"<br><small style="color:var(--suave)">${fecha(r.created_at)}</small></div>
      <div style="display:grid;gap:.3rem;align-content:start">${r.aprobada ? `<span class="estado e-entregado">Publicada</span>` : `<button class="enlace" onclick="moderar(${r.id},true)">Publicar</button>`}<button class="enlace" style="color:var(--oferta)" onclick="moderar(${r.id},false)">Borrar</button></div></div>`).join("") || `<p style="color:var(--suave)">Aún no hay opiniones.</p>`}</div>`);
  }
  if (partes[0] === "pedido") {
    const { data: o } = await sb.from("pedidos").select("*").eq("numero", partes[1]).maybeSingle();
    if (!o) return marcoAdmin("pedidos", "<p>No existe ese pedido.</p>");
    const dig = o.celular.replace(/\D/g, ""), wa = PAISES[o.pais]?.whatsapp || "593";
    const codigo = o.pais === "co" ? "57" : wa.slice(0, wa.length - 9);
    const tel = dig.length <= 10 ? codigo + dig.replace(/^0/, "") : dig;
    const dropi = [`${o.nombre}`, `${o.celular}`, `${o.region} - ${o.ciudad}`, `${o.direccion}`, o.referencia ? `Ref: ${o.referencia}` : "", "", ...(o.items || []).map(i => `${i.cantidad} x ${i.nombre} (ID Dropi ${i.dropi || "-"}) a ${dinero(i.precio, o.pais)}`), `Total a cobrar: ${dinero(o.total, o.pais)}`].filter((x, i) => x !== "" || i === 5).join("\n");
    window._dropi = dropi; window._ped = { id: o.id, tel, o };
    const pasoN = { pendiente: 1, confirmado: 2, enviado: 4, entregado: 5, cancelado: 0 }[o.estado];
    const paso = (n, titulo, texto, boton, clase = "azul") => `<div class="tarjeta lista paso-admin${pasoN === n ? " actual" : pasoN > n ? " hecho" : ""}">
      <b style="color:var(--tinta)">${pasoN > n ? "✅" : n + "."} ${titulo}</b><small style="color:var(--suave)">${texto}</small>${pasoN === n ? boton.replace("CLASE", clase) : ""}</div>`;
    return marcoAdmin("pedidos", `<a class="enlace" href="#/admin">← Todos los pedidos</a>
      <div class="dos-col" style="margin-top:1rem">
        <div class="lista">
          ${o.estado === "cancelado" ? `<div class="tarjeta"><b>Pedido cancelado.</b></div>` : o.estado === "entregado" ? `<div class="exito">🎉 ¡Pedido terminado! Ya está entregado.</div>` : ""}
          ${paso(1, "Confirmar con el cliente", "Se abre WhatsApp con el mensaje listo. Envíalo y espera que te responda que sí.", `<button class="btn wa" onclick="pasoPedido('confirmar')">Confirmar por WhatsApp</button>`)}
          ${paso(2, "Crear el pedido en Dropi", "Copia los datos, se abre Dropi: toca «Crear nueva orden» y pega.", `<button class="btn CLASE" onclick="pasoPedido('dropi')">Copiar datos y abrir Dropi</button>`)}
          ${paso(2, "Poner la guía cuando salga", "Cuando Dropi te dé el número de guía, pégalo aquí. Se le avisa al cliente.", `<input id="guia-rapida" placeholder="Número de guía" value="${esc(o.guia || "")}"><button class="btn azul" onclick="pasoPedido('enviado')">Ya salió · avisar al cliente</button>`).replace("2.", "3.")}
          ${paso(4, "Marcar como entregado", "Cuando el cliente lo reciba. Se le pide una opinión por WhatsApp.", `<button class="btn azul" onclick="pasoPedido('entregado')">Ya lo recibió</button>`)}
          ${["pendiente", "confirmado"].includes(o.estado) ? `<button class="enlace" style="color:var(--oferta);justify-self:start" onclick="pasoPedido('cancelar')">Cancelar este pedido</button>` : ""}
        </div>
        <div class="tarjeta">${detallePedido(o)}
          <p class="seccion-form">Cliente</p>
          <p><b style="color:var(--tinta)">${esc(o.nombre)}</b> · ${esc(o.celular)}${o.email ? " · " + esc(o.email) : ""}<br>${esc(o.direccion)}, ${esc(o.ciudad)}, ${esc(o.region)} · ${esc(PAISES[o.pais]?.nombre || o.pais)}${o.referencia ? `<br><small style="color:var(--suave)">Ref: ${esc(o.referencia)}</small>` : ""}${o.notas ? `<br><small>📝 ${esc(o.notas)}</small>` : ""}</p>
          <details style="margin-top:1rem"><summary style="cursor:pointer;color:var(--suave);font-size:.88rem">Editar a mano</summary>
          <form class="lista" style="margin-top:.8rem" onsubmit="actualizarPedido(event,${o.id})">
            <label>Estado<select name="estado">${Object.entries(ESTADOS).map(([k, v]) => `<option value="${k}"${o.estado === k ? " selected" : ""}>${v}</option>`).join("")}</select></label>
            <label>Transportadora<input name="transportadora" value="${esc(o.transportadora || "")}"></label>
            <label>Número de guía<input name="guia" value="${esc(o.guia || "")}"></label>
            <label>Notas internas (solo tú las ves)<textarea name="nota_interna" rows="2">${esc(o.nota_interna || "")}</textarea></label>
            <button class="btn claro">Guardar</button></form></details>
        </div></div>`);
  }
  const filtro = q.get("estado") || "";
  let consulta = sb.from("pedidos").select("*").order("created_at", { ascending: false }).limit(300);
  if (filtro) consulta = consulta.eq("estado", filtro);
  const [{ data }, { data: todos }] = await Promise.all([consulta, sb.from("pedidos").select("estado,total,pais")]);
  const cuenta = s => (todos || []).filter(o => o.estado === s).length;
  const vendido = (todos || []).filter(o => o.estado === "entregado").reduce((a, o) => a + +o.total, 0);
  return marcoAdmin("pedidos", `
    <div class="estadisticas">
      <div><small>Por confirmar</small><b>${cuenta("pendiente")}</b></div><div><small>Confirmados</small><b>${cuenta("confirmado")}</b></div>
      <div><small>En camino</small><b>${cuenta("enviado")}</b></div><div><small>Entregados</small><b>${cuenta("entregado")}</b></div>
      <div><small>Vendido (entregado)</small><b>${dinero(vendido)}</b></div></div>
    <div class="chips" style="margin-bottom:1rem"><a class="chip${!filtro ? " on" : ""}" href="#/admin">Todos</a>${Object.entries(ESTADOS).map(([k, v]) => `<a class="chip${filtro === k ? " on" : ""}" href="#/admin?estado=${k}">${v}</a>`).join("")}</div>
    ${data?.length ? `<table class="tabla"><thead><tr><th>Pedido</th><th>Cliente</th><th class="ocultar-movil">Fecha</th><th>Total</th><th>Estado</th></tr></thead><tbody>
      ${data.map(o => `<tr class="click" onclick="ir('#/admin/pedido/${esc(o.numero)}')"><td><b style="color:var(--tinta)">${esc(o.numero)}</b></td><td>${esc(o.nombre)}<br><small style="color:var(--suave)">${esc(o.ciudad)}</small></td><td class="ocultar-movil">${fecha(o.created_at)}</td><td>${dinero(o.total, o.pais)}</td><td>${estadoHTML(o.estado)}</td></tr>`).join("")}</tbody></table>` : `<p style="color:var(--suave)">No hay pedidos${filtro ? " en este estado" : " todavía"}.</p>`}`);
};
const marcoAdmin = (sec, html) => `<div class="contenedor pagina">
  <div class="migas"><a href="#/">Inicio</a> / Panel de la tienda</div><h1>Panel de la tienda</h1><p class="sub">Solo tú puedes ver esta página.</p>
  <div class="cuenta"><div class="menu-cuenta"><a href="#/admin" class="${sec === "pedidos" ? "on" : ""}">Pedidos</a><a href="#/admin/opiniones" class="${sec === "opiniones" ? "on" : ""}">Opiniones</a><a href="#/cuenta">Mi cuenta</a></div><div>${html}</div></div></div>`;
async function pasoPedido(accion) {
  const { id, tel, o } = window._ped, nom = o.nombre.split(" ")[0];
  const abrir = (t) => window.open(waLink(t, tel), "_blank");
  let cambio = null;
  if (accion === "confirmar") {
    abrir(`Hola ${nom} 👋 Te escribimos de ${TIENDA.nombre} por tu pedido ${o.numero}:\n${(o.items || []).map(i => `• ${i.cantidad} x ${i.nombre}`).join("\n")}\nTotal a pagar al recibir: ${dinero(o.total, o.pais)}\n📍 ${o.direccion}, ${o.ciudad}\n¿Nos confirmas que los datos están bien para despacharlo? ✨`);
    cambio = { estado: "confirmado" };
  } else if (accion === "dropi") {
    try { await navigator.clipboard.writeText(window._dropi); aviso("Datos copiados"); } catch (e) { prompt("Copia estos datos:", window._dropi); }
    window.open("https://app.dropi.ec/dashboard/orders", "_blank");
    return;
  } else if (accion === "enviado") {
    const guia = ($("guia-rapida")?.value || "").trim();
    if (!guia && !confirm("¿Marcar como enviado sin número de guía?")) return;
    abrir(`¡Hola ${nom}! 🚚 Tu pedido ${o.numero} ya salió.${guia ? " Tu número de guía es " + guia + "." : ""} Recuerda tener listo ${dinero(o.total, o.pais)} en efectivo para el repartidor.`);
    cambio = { estado: "enviado", guia: guia || null };
  } else if (accion === "entregado") {
    abrir(`¡Hola ${nom}! Esperamos que te encante tu pedido ✨ Si puedes, déjanos tu opinión en tu cuenta de ${TIENDA.nombre} o mándanos una foto 💖`);
    cambio = { estado: "entregado" };
  } else if (accion === "cancelar") {
    if (!confirm("¿Cancelar el pedido " + o.numero + "?")) return;
    cambio = { estado: "cancelado" };
  }
  const { error } = await sb.from("pedidos").update(cambio).eq("id", id);
  aviso(error ? "No se pudo guardar" : "Listo"); if (!error) render();
}
async function actualizarPedido(e, id) {
  e.preventDefault(); const d = Object.fromEntries(new FormData(e.target));
  const { error } = await sb.from("pedidos").update({ estado: d.estado, guia: d.guia.trim() || null, transportadora: d.transportadora.trim() || null, nota_interna: d.nota_interna.trim() || null }).eq("id", id);
  aviso(error ? "No se pudo guardar" : "Pedido actualizado"); if (!error) render();
}
async function moderar(id, aprobar) {
  if (aprobar) await sb.from("resenas").update({ aprobada: true }).eq("id", id);
  else { if (!confirm("¿Borrar esta opinión?")) return; await sb.from("resenas").delete().eq("id", id); }
  render();
}

// ---------- ayuda y legales ----------
const AYUDA = {
  envios: ["Envíos y entregas", () => `
    <p>Trabajamos con <b>pago contra entrega</b>: no pagas nada al hacer tu pedido. Pagas en efectivo cuando el repartidor te entrega el paquete.</p>
    <h2>¿Cómo funciona?</h2>
    <ul><li>Haces tu pedido en la tienda y recibes un número de pedido.</li>
      <li>Te escribimos por WhatsApp para confirmar tus datos.</li>
      <li>Tu producto sale directamente desde la bodega de nuestro proveedor en ${esc(P().nombre)}, con transportadoras como ${esc(P().transportadoras)}.</li>
      <li>Cuando sale, te pasamos el número de guía. También lo ves en <a href="#/seguimiento" style="color:var(--acento)">Rastrear pedido</a> o en tu cuenta.</li></ul>
    <h2>¿Cuánto tarda?</h2><p>Normalmente ${esc(P().entrega)}, según tu ciudad. En zonas rurales o lejanas puede tardar un poco más.</p>
    <h2>¿Cuánto cuesta el envío?</h2><p>${P().envio ? `El envío cuesta ${dinero(P().envio)}.` : "El envío es gratis: ya está incluido en el precio."}</p>
    <h2>Si no estás cuando llega</h2><p>La transportadora suele intentar la entrega de nuevo o llamarte. Si sabes que no vas a estar, escríbenos y coordinamos.</p>`],
  cambios: ["Cambios y garantía", () => `
    <p>Queremos que recibas tu pedido en perfecto estado. Como pagas al recibir, puedes ver el paquete antes de pagar.</p>
    <h2>Si llega dañado o no es lo que pediste</h2>
    <ul><li>Escríbenos por WhatsApp dentro de las <b>48 horas</b> después de recibirlo.</li>
      <li>Envíanos fotos o un video del producto y del empaque.</li>
      <li>Revisamos tu caso con nuestro proveedor y coordinamos el cambio del producto.</li></ul>
    <h2>Si el producto falla</h2><p>Si deja de funcionar por un defecto de fábrica en los primeros días de uso, escríbenos con un video mostrando la falla y te ayudamos con la garantía del proveedor.</p>
    <h2>Qué no cubre</h2><p>Daños por mal uso, golpes, humedad o por conectarlo a un voltaje distinto al indicado.</p>`],
  terminos: ["Términos y condiciones", () => `
    <p>Al comprar en ${esc(TIENDA.nombre)} aceptas estas condiciones.</p>
    <h2>Cómo vendemos</h2><p>${esc(TIENDA.nombre)} es una tienda en línea. Los productos se despachan desde la bodega de nuestros proveedores directamente a tu dirección.</p>
    <h2>Precios y pago</h2><p>Los precios están en ${esc(P().moneda)} e incluyen el envío salvo que se indique otra cosa. El pago es en efectivo al recibir el producto. Los precios y la disponibilidad pueden cambiar sin aviso; el precio que vale es el de tu pedido confirmado.</p>
    <h2>Confirmación del pedido</h2><p>Un pedido se despacha después de confirmarlo contigo por WhatsApp. Podemos cancelar pedidos con datos incompletos o falsos, o si el producto se agota; en ese caso te avisamos.</p>
    <h2>Recepción</h2><p>Al hacer un pedido te comprometes a recibirlo y pagarlo. Si cambias de opinión, avísanos antes de que salga para cancelarlo sin problema.</p>
    <h2>Cuentas</h2><p>Eres responsable de mantener segura tu contraseña. Podemos suspender cuentas que se usen para hacer pedidos falsos.</p>
    <h2>Contacto</h2><p>Para cualquier duda escríbenos por <a target="_blank" style="color:var(--acento)" href="${waLink("Hola, tengo una consulta")}">WhatsApp</a>.</p>`],
  privacidad: ["Política de privacidad", () => `
    <h2>Qué datos pedimos</h2><p>Tu nombre, celular, dirección de entrega y, si creas una cuenta, tu correo y una contraseña (guardada cifrada; nosotros no podemos verla).</p>
    <h2>Para qué los usamos</h2><ul><li>Para entregar tu pedido y contactarte sobre él.</li><li>Para que veas tus pedidos, direcciones y favoritos en tu cuenta.</li></ul>
    <h2>Con quién los compartimos</h2><p>Solo con el proveedor y la transportadora que entregan tu pedido, y únicamente los datos necesarios para la entrega. No vendemos tus datos.</p>
    <h2>Dónde se guardan</h2><p>En nuestra base de datos en la nube (Supabase), protegida para que cada cliente vea solo su información.</p>
    <h2>Tus derechos</h2><p>Puedes pedirnos ver, corregir o borrar tus datos en cualquier momento escribiéndonos por <a target="_blank" style="color:var(--acento)" href="${waLink("Hola, quiero consultar sobre mis datos personales")}">WhatsApp</a>. Tus datos de cuenta también los puedes cambiar en <a href="#/cuenta/perfil" style="color:var(--acento)">Mis datos</a>.</p>`],
  contacto: ["Contacto", () => `
    <p>Te atendemos por WhatsApp, normalmente el mismo día.</p>
    <a class="btn wa" style="margin:1rem 0" target="_blank" href="${waLink("Hola, tengo una consulta sobre " + TIENDA.nombre)}">Escribir por WhatsApp</a>
    <h2>Antes de escribir</h2><ul><li>Si ya hiciste un pedido, ten a mano tu número de pedido (empieza con SR-).</li><li>Puedes ver el estado de tu pedido en <a href="#/seguimiento" style="color:var(--acento)">Rastrear pedido</a>.</li></ul>
    <h2>Preguntas frecuentes</h2><div class="faq">${faq()}</div>`],
};
paginas["ayuda"] = ([k]) => {
  const a = AYUDA[k] || AYUDA.envios;
  return `<div class="contenedor pagina"><div class="migas"><a href="#/">Inicio</a> / Ayuda</div>
    <div class="cuenta"><div class="menu-cuenta">${Object.entries(AYUDA).map(([id, [t]]) => `<a href="#/ayuda/${id}" class="${id === (AYUDA[k] ? k : "envios") ? "on" : ""}">${t}</a>`).join("")}</div>
    <div class="texto-legal"><h1>${a[0]}</h1>${a[1]()}</div></div></div>`;
};
const noEncontrado = () => `<div class="contenedor pagina"><div class="vacio"><h1>No encontramos esta página</h1><a class="btn azul" href="#/" style="margin-top:1rem">Ir al inicio</a></div></div>`;

// =============================================================
//  ENRUTADOR
// =============================================================
let renderId = 0;
async function render() {
  const id = ++renderId;
  const h = location.hash.replace(/^#\/?/, "");
  const [ruta, qs] = h.split("?");
  const partes = ruta.split("/").filter(Boolean).map(decodeURIComponent);
  const nombre = partes.shift() || "";
  const q = new URLSearchParams(qs || "");
  document.title = `${TIENDA.nombre} · Pago contra entrega en ${P().nombre}`;
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#/" + nombre));
  const fn = paginas[nombre] || noEncontrado;
  let html;
  try { html = await fn(partes, q); } catch (e) { console.error(e); html = `<div class="contenedor pagina"><div class="error">Algo salió mal al cargar esta página. Recarga e inténtalo de nuevo.</div></div>`; }
  if (id !== renderId) return;
  $("app").innerHTML = html;
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", render);

(async function iniciar() {
  marco();
  if (sb) {
    sb.auth.onAuthStateChange((ev, session) => {
      if (ev === "PASSWORD_RECOVERY") { usuario = session?.user || null; ir("#/nueva-clave"); }
      else if (ev === "SIGNED_OUT") cargarUsuario(null);
    });
    const { data } = await sb.auth.getSession();
    await cargarUsuario(data.session);
    if (new URLSearchParams(location.search).has("code")) {
      history.replaceState(null, "", location.pathname + (location.hash || "#/cuenta"));
      if (usuario && location.hash !== "#/nueva-clave") { aviso("¡Correo confirmado!"); location.hash = "#/cuenta"; }
    }
  }
  render();
  if (!pais && CODIGOS.length > 1) elegirPais(false);
})();

// ============================================================
//  AQUÍ CAMBIAS TODO LO DE TU TIENDA (no hace falta tocar index.html)
// ============================================================

const TIENDA = {
  nombre: "Sirius",
  // Título grande de la portada (lo que va entre <em> sale en azul)
  titular: "Lleva las <em>estrellas</em> a tu cuarto",
  lema: "Proyectores, lámparas y luces que transforman tu espacio. Pagas en efectivo cuando te llega.",
};

// ------------------------------------------------------------
//  PAÍSES: cada uno con su moneda, su WhatsApp y su envío.
//  Si hay un solo país, el selector no aparece.
// ------------------------------------------------------------
const PAISES = {
  ec: {
    nombre: "Ecuador",
    bandera: "🇪🇨",
    moneda: "USD",
    // TU WhatsApp (tú atiendes Ecuador), sin + ni espacios. Ej: 593991234567
    whatsapp: "593967803025",
    envio: 0,                       // 0 = envío gratis (ya está incluido en el precio)
    entrega: "2 a 4 días hábiles",
    transportadoras: "Servientrega",
    region: "Provincia",
    regiones: ["Azuay","Bolívar","Cañar","Carchi","Chimborazo","Cotopaxi","El Oro","Esmeraldas","Guayas","Imbabura","Loja","Los Ríos","Manabí","Morona Santiago","Napo","Orellana","Pastaza","Pichincha","Santa Elena","Santo Domingo de los Tsáchilas","Sucumbíos","Tungurahua","Zamora Chinchipe"],
    celular: { ejemplo: "0991234567", patron: "0?9[0-9]{8}" },
  },
  // COLOMBIA: quita las barras // de las líneas de abajo cuando tu novio
  // tenga su cuenta de Dropi Colombia y sus productos con precio en pesos.
  // co: {
  //   nombre: "Colombia",
  //   bandera: "🇨🇴",
  //   moneda: "COP",
  //   whatsapp: "57XXXXXXXXXX",     // WhatsApp de tu novio, con 57 al inicio
  //   envio: 0,
  //   entrega: "2 a 5 días hábiles",
  //   transportadoras: "Interrapidísimo, Servientrega y Coordinadora",
  //   region: "Departamento",
  //   regiones: ["Amazonas","Antioquia","Arauca","Atlántico","Bogotá D.C.","Bolívar","Boyacá","Caldas","Caquetá","Casanare","Cauca","Cesar","Chocó","Córdoba","Cundinamarca","Guainía","Guaviare","Huila","La Guajira","Magdalena","Meta","Nariño","Norte de Santander","Putumayo","Quindío","Risaralda","San Andrés y Providencia","Santander","Sucre","Tolima","Valle del Cauca","Vaupés","Vichada"],
  //   celular: { ejemplo: "3001234567", patron: "3[0-9]{9}" },
  // },
};

// ------------------------------------------------------------
//  PRODUCTOS (de tu catálogo de Dropi Ecuador)
//  - precio / antes: uno por país. Ej: precio: { ec: 29.99, co: 119900 }
//    Si un producto no se vende en un país, no le pongas precio ahí.
//  - dropi: el ID del producto en Dropi (para crear el pedido rápido)
// ------------------------------------------------------------
// Categorías de la tienda (el id se usa en "categoria" de cada producto)
const CATEGORIAS = [
  { id: "proyectores", nombre: "Proyectores" },
  { id: "lamparas", nombre: "Lámparas" },
  { id: "luces", nombre: "Luces LED" },
];

const PRODUCTOS = [
  {
    id: "proyector-astronauta",
    dropi: { ec: "143649" },        // ALTA HUB · cuesta $11,00
    nombre: "Proyector Astronauta Galaxia",
    categoria: "proyectores",
    precio: { ec: 29.99 },
    antes:  { ec: 39.99 },
    fotos: ["fotos/astronauta-1.jpg", "fotos/astronauta-2.jpg", "fotos/astronauta-3.jpg", "fotos/astronauta-4.jpg", "fotos/astronauta-5.jpg"],
    resumen: "Llena tu techo de estrellas y nebulosas, y pon tu música con su parlante Bluetooth.",
    puntos: ["Proyecta estrellas y nebulosa de colores", "Parlante Bluetooth incorporado", "Cabeza que gira 360° para apuntar donde quieras", "Control remoto y temporizador", "Ideal para dormir, relajarte o decorar"],
    destacado: true,
  },
  {
    id: "lampara-luna",
    dropi: { ec: "19861" },         // ALTA HUB · cuesta $6,25
    nombre: "Lámpara Luna 3D de Cristal",
    categoria: "lamparas",
    precio: { ec: 22.99 },
    antes:  { ec: 29.99 },
    fotos: ["fotos/luna-1.jpg", "fotos/luna-2.jpg", "fotos/luna-3.jpg", "fotos/luna-4.jpg", "fotos/luna-5.jpg"],
    resumen: "Una luna grabada en 3D dentro de una esfera de cristal, con base de madera iluminada.",
    puntos: ["Luna grabada en 3D dentro del cristal", "Base de madera con luz cálida", "Luz suave, perfecta para la mesa de noche", "Un regalo bonito y diferente"],
  },
  {
    id: "luces-led",
    dropi: { ec: "144318" },        // AVENTIS FAST · cuesta $8,00
    nombre: "Tira de Luces LED RGB",
    categoria: "luces",
    precio: { ec: 19.99 },
    antes:  { ec: 26.99 },
    fotos: ["fotos/luces-1.jpg", "fotos/luces-2.jpg", "fotos/luces-3.jpg"],
    resumen: "Ilumina tu cuarto con el color que quieras y cámbialo desde el control.",
    puntos: ["Muchos colores y efectos", "Incluye control remoto", "Se pega fácil detrás de la cama, el escritorio o la TV", "Incluye adaptador de corriente"],
  },
];

// Opiniones de clientes: pon SOLO opiniones reales (por ejemplo, las que te manden por WhatsApp).
// También se muestran las que dejan los clientes desde su cuenta y tú apruebas en el panel.
// Mientras no haya ninguna, la sección no aparece en la tienda.
// Ejemplo: { nombre: "María G.", ciudad: "Quito", estrellas: 5, texto: "Llegó rapidísimo y es hermoso." },
const RESENAS = [
];

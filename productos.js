/* =====================================================================
   1. CONFIGURACIÓN DE MARCAS (TARJETAS PRINCIPALES)
   ===================================================================== */
const marcas = [
    { id: "gymshark", nombre: "Gymshark", imagen: "img/Gymshark_logo.jpeg" },
    { id: "youngla", nombre: "YoungLA", imagen: "img/Youngla_logo.jpeg" },
    { id: "breathedivinity", nombre: "Breathedivinity", imagen: "img/Breathedivinity_logo.jpeg" },
    { id: "civil_regime", nombre: "Civil Regime", imagen: "img/Civilregime_logo.jpeg" },
    { id: "darcsport", nombre: "Darc Sport", imagen: "img/Darcsport_logo.jpeg" },
    { id: "controlled_insanity", nombre: "Controlled Insanity", imagen: "img/Kontrolledinsanity_logo.jpeg" },
    { id: "berserk", nombre: "Berserk", imagen: "img/Berserker_logo.jpeg" },
    { id: "extras", nombre: "Extras", imagen: "img/rawssport_logo.jpeg" }
];

/* =====================================================================
   2. LISTA DE PRODUCTOS
   =====================================================================
   - Para meter un producto en Extras, pon: marca: "extras"
*/
const productos = [
    {
        id: 1,
        nombre: "Ónix 5.0 roja Talla M ",
        categoria: "ropa",
        marca: "gymshark",
        imagen: "img/shark.jpeg",
        imagenes: [
            "img/shark.jpeg",
            "img/shark_lado.jpeg",
            "img/shark_espalda.jpeg"
        ],
        nuevo: true
    },
    {
        id: 2,
        nombre: "Sephiroth Oversized T-Shirt. Void black Talla M ",
        categoria: "ropa",
        marca: "breathedivinity",
        imagen: "img/Sephiroth.jpeg",
        imagenes: [
            "img/Sephiroth.jpeg",
            "img/Sephiroth_espalda.jpeg"
        ],
        nuevo: false
    },
    {
        id: 3,
        nombre: "Venom Infierno",
        categoria: "suplementos",
        marca: "otras",
        imagen: "img/venom.jpeg"
    },
    // Ejemplo de un producto dentro de "Extras":
    {
        id: 4,
        nombre: "Ejemplo Producto Extra",
        categoria: "ropa",
        marca: "extras",
        imagen: "img/extra_ejemplo.jpeg",
        nuevo: false
    }
];

/* =====================================================================
   3. RESEÑAS DE CLIENTES (VISIBLES PARA TODOS)
   ===================================================================== */
const resenasIniciales = [
    {
        id: 1,
        nombre: "Carlos M.",
        calificacion: 10,
        comentario: "Excelente calidad en la tela, la playera de Gymshark llegó súper rápido y bien empacada.",
        fecha: "Hace 2 días",
        imagen: "img/shark.jpeg"
    },
    {
        id: 2,
        nombre: "Andrea R.",
        calificacion: 9,
        comentario: "Todo original y muy buena atención. Volveré a pedir suplementos.",
        fecha: "Hace 1 semana",
        imagen: ""
    }
];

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
    { id: "berserk", nombre: "Berserk", imagen: "img/Berserker_logo.jpeg" }
];

/* =====================================================================
   2. LISTA DE PRODUCTOS
   =====================================================================
   - Para una sola foto: usa "imagen": "img/foto.jpeg"
   - Para varias fotos: agrega "imagenes": ["img/foto1.jpeg", "img/foto2.jpeg"]
*/
const productos = [
    {
        id: 1,
        nombre: "Ónix 5.0 roja Talla M ",
        categoria: "ropa",
        marca: "gymshark",
        imagen: "img/shark.jpeg",
        // Ejemplo con varias fotos para probar el carrusel en zoom:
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
    }
];

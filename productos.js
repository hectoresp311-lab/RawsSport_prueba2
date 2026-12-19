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
        tipo: "playera", // <--- NUEVO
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
        tipo: "playera", // <--- NUEVO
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
    },
    {
        id: 5,
        nombre: "",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "pantalon", // <--- NUEVO
        imagen: "img/PsharkN.jpeg",
        imagenes: [
            "img/PsharkN.jpeg",
            "img/PsharkN2.jpeg",
            "img/PsharkN3.jpeg"
        ],
        nuevo: false
    },
    {
        id: 6,
        nombre: "",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "pantalon", // <--- NUEVO
        imagen: "img/PsharkA.jpeg",
        imagenes: [
            "img/PsharkA.jpeg",
            "img/PsharkA2.jpeg",
            "img/PsharkA3.jpeg"
        ],
        nuevo: false
    },
    {
        id: 7,
        nombre: "",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "pantalon", // <--- NUEVO
        imagen: "img/PsharkLN.jpeg",
        imagenes: [
            "img/PsharkLN.jpeg",
            "img/PsharkLN2.jpeg",
            "img/PsharkLN3.jpeg"
        ],
        nuevo: false
    },
    {
        id: 8,
        nombre: "",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "pantalon", // <--- NUEVO
        imagen: "img/PsharkR.jpeg",
        imagenes: [
            "img/PsharkR.jpeg",
            "img/PsharkR2.jpeg",
            "img/PsharkR3.jpeg"
        ],
        nuevo: false
    },
    {
        id: 9,
        nombre: "",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "pantalon", // <--- NUEVO
        imagen: "img/PsharkSN.jpeg",
        imagenes: [
            "img/PsharkSN.jpeg",
            "img/PsharkSN2.jpeg",
            "img/PsharkSN3.jpeg"
        ],
        nuevo: false
    },
    {
        id: 10,
        nombre: "",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "pantalon", // <--- NUEVO
        imagen: "img/Pshark2N.jpeg",
        imagenes: [
            "img/Pshark2N.jpeg",
            "img/Pshark2N2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 11,
        nombre: "",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "sudadera", // <--- NUEVO
        imagen: "img/SsharkN.jpeg",
        imagenes: [
            "img/SsharkN.jpeg",
            "img/SsharkN2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 12,
        nombre: "",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "playera", // <--- NUEVO
        imagen: "img/CsharkG.jpeg",
        imagenes: [
            "img/CsharkG.jpeg",
            "img/CsharkG2.jpeg",
            "img/CsharkG3.jpeg"
        ],
        nuevo: false
    },
    {
        id: 13,
        nombre: "",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "sudadera", // <--- NUEVO
        imagen: "img/SsharkA.jpeg",
        imagenes: [
            "img/SsharkA.jpeg",
            "img/SsharkA2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 14,
        nombre: "",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "playera", // <--- NUEVO
        imagen: "img/CsharkN.jpeg",
        imagenes: [
            "img/CsharkN.jpeg",
            "img/CsharkN2.jpeg",
            "img/CsharkN3.jpeg"
        ],
        nuevo: false
    },
    {
        id: 15,
        nombre: "",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "pantalon", // <--- NUEVO
        imagen: "img/PsharkG.jpeg",
        imagenes: [
            "img/PsharG.jpeg",
            "img/PsharG2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 16,
        nombre: "",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "pantalon", // <--- NUEVO
        imagen: "img/Pshark3N.jpeg",
        nuevo: false
    },
    {
        id: 17,
        nombre: "",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "pantalon", // <--- NUEVO
        imagen: "img/Pshark2A.jpeg",
        imagenes: [
            "img/Pshark2A.jpeg",
            "img/Pshark2A2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 18,
        nombre: "",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "sudadera", // <--- NUEVO
        imagen: "img/Sshark2N.jpeg",
        imagenes: [
            "img/Sshark2N.jpeg",
            "img/Sshark2N2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 19,
        nombre: "",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "sudadera", // <--- NUEVO
        imagen: "img/SsharkG.jpeg",
        imagenes: [
            "img/SsharkG.jpeg",
            "img/SsharkG2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 20,
        nombre: "",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "sudadera", // <--- NUEVO
        imagen: "img/Sshark2G.jpeg",
        imagenes: [
            "img/Sshark2G.jpeg",
            "img/Sshark2G2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 21,
        nombre: "",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "playera", // <--- NUEVO
        imagen: "img/Cshark2G.jpeg",
        imagenes: [
            "img/Cshark2G.jpeg",
            "img/Cshark2G2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 22,
        nombre: "",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "playera", // <--- NUEVO
        imagen: "img/CsharkR.jpeg",
        imagenes: [
            "img/CsharkR.jpeg",
            "img/CsharkR2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 23,
        nombre: "",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "playera", // <--- NUEVO
        imagen: "img/CsharkGA.jpeg",
        imagenes: [
            "img/CsharkGA.jpeg",
            "img/CsharkGA2.jpeg",
            "img/CsharkGA3.jpeg"
        ],
        nuevo: false
    },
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

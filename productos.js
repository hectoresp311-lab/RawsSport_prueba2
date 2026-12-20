/* =====================================================================
   1. CONFIGURACIÓN DE MARCAS (TARJETAS PRINCIPALES)
   ===================================================================== */
const marcas = [
    { id: "gymshark", nombre: "Gymshark", imagen: "img/Gymshark_logo.jpeg" },
    { id: "youngla", nombre: "YoungLA", imagen: "img/Youngla_logo.jpeg" },
    { id: "breathedivinity", nombre: "Breathedivinity", imagen: "img/Breathedivinity_logo.jpeg" },
    { id: "civil", nombre: "Civil Regime", imagen: "img/Civilregime_logo.jpeg" },
    { id: "darcsport", nombre: "Darc Sport", imagen: "img/Darcsport_logo.jpeg" },
    { id: "control", nombre: "Controlled Insanity", imagen: "img/Kontrolledinsanity_logo.jpeg" },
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
        nombre: "Ónix 5.0 roja Talla M |Edición Limitada|",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "playera",
        imagen: "img/shark/shark.jpeg",
        imagenes: [
            "img/shark/shark.jpeg",
            "img/shark/shark_lado.jpeg",
            "img/shark/shark_espalda.jpeg"
        ],
        nuevo: false
    },
    {
        id: 2,
        nombre: "Sephiroth Oversized T-Shirt. Void black Talla M ",
        categoria: "ropa",
        marca: "breathedivinity",
        tipo: "playera",
        imagen: "img/breathedivinity/Sephiroth.jpeg",
        imagenes: [
            "img/breathedivinity/Sephiroth.jpeg",
            "img/breathedivinity/Sephiroth_espalda.jpeg"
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
        nombre: "Everyday seamless leggings black",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "pantalon",
        imagen: "img/shark/PsharkN.jpeg",
        imagenes: [
            "img/shark/PsharkN.jpeg",
            "img/shark/PsharkN2.jpeg",
            "img/shark/PsharkN3.jpeg"
        ],
        nuevo: false
    },
    {
        id: 6,
        nombre: "Everyday seamless leggings blue",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "pantalon",
        imagen: "img/shark/PsharkA.jpeg",
        imagenes: [
            "img/shark/PsharkA.jpeg",
            "img/shark/PsharkA2.jpeg",
            "img/shark/PsharkA3.jpeg"
        ],
        nuevo: false
    },
    {
        id: 7,
        nombre: "Weekend seamless leggings black",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "pantalon",
        imagen: "img/shark/PsharkLN.jpeg",
        imagenes: [
            "img/shark/PsharkLN.jpeg",
            "img/shark/PsharkLN2.jpeg",
            "img/shark/Pshark2N2.jpeg",
            "img/shark/PsharkLN3.jpeg"
        ],
        nuevo: false
    },
    {
        id: 8,
        nombre: "Poise seamless leggings Purple",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "pantalon",
        imagen: "img/shark/PsharkR.jpeg",
        imagenes: [
            "img/shark/PsharkR.jpeg",
            "img/shark/PsharkR2.jpeg",
            "img/shark/PsharkR3.jpeg"
        ],
        nuevo: false
    },
    {
        id: 9,
        nombre: "Whitney short black",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "pantalon",
        imagen: "img/shark/PsharkSN.jpeg",
        imagenes: [
            "img/shark/PsharkSN.jpeg",
            "img/shark/PsharkSN2.jpeg",
            "img/shark/PsharkSN3.jpeg"
        ],
        nuevo: false
    },
    {
        id: 11,
        nombre: "Campus Crest sweatshirt black",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "sudadera",
        imagen: "img/shark/SsharkN.jpeg",
        imagenes: [
            "img/shark/SsharkN.jpeg",
            "img/shark/SsharkN2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 12,
        nombre: "Power T-shirt gray",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "playera",
        imagen: "img/shark/CsharkG.jpeg",
        imagenes: [
            "img/shark/CsharkG.jpeg",
            "img/shark/CsharkG2.jpeg",
            "img/shark/CsharkG3.jpeg"
        ],
        nuevo: false
    },
    {
        id: 13,
        nombre: "Crest oversized crew blue",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "sudadera",
        imagen: "img/shark/SsharkA.jpeg",
        imagenes: [
            "img/shark/SsharkA.jpeg",
            "img/shark/SsharkA2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 14,
        nombre: "Power washed oversized boxy T-shirt",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "playera",
        imagen: "img/shark/CsharkN.jpeg",
        imagenes: [
            "img/shark/CsharkN.jpeg",
            "img/shark/CsharkN2.jpeg",
            "img/shark/CsharkN3.jpeg"
        ],
        nuevo: false
    },
    {
        id: 15,
        nombre: "Crest oversized jogger grey",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "pantalon",
        imagen: "img/shark/PsharkG.jpeg",
        imagenes: [
            "img/shark/PsharkG.jpeg",
            "img/shark/PsharkG2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 16,
        nombre: "Crest oversized jogger black",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "pantalon",
        imagen: "img/shark/Pshark3N.jpeg",
        nuevo: false
    },
    {
        id: 17,
        nombre: "Crest oversized jogger blue",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "pantalon",
        imagen: "img/shark/Pshark2A.jpeg",
        imagenes: [
            "img/shark/Pshark2A.jpeg",
            "img/shark/Pshark2A2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 18,
        nombre: "Crest oversized zip up hoddie black",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "sudadera",
        imagen: "img/shark/Sshark2N.jpeg",
        imagenes: [
            "img/shark/Sshark2N.jpeg",
            "img/shark/Sshark2N2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 19,
        nombre: "Campus crest sweatshirt grey",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "sudadera",
        imagen: "img/shark/SsharkG.jpeg",
        imagenes: [
            "img/shark/SsharkG.jpeg",
            "img/shark/SsharkG2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 20,
        nombre: "Crest hoddie ligth grey marl",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "sudadera",
        imagen: "img/shark/Sshark2G.jpeg",
        imagenes: [
            "img/shark/Sshark2G.jpeg",
            "img/shark/Sshark2G2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 21,
        nombre: "Shadow seamless T-shirt grey",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "playera",
        imagen: "img/shark/Cshark2G.jpeg",
        imagenes: [
            "img/shark/Cshark2G.jpeg",
            "img/shark/Cshark2G2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 22,
        nombre: "Shadow seamless T-shirt red",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "playera",
        imagen: "img/shark/CsharkR.jpeg",
        imagenes: [
            "img/shark/CsharkR.jpeg",
            "img/shark/CsharkR2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 23,
        nombre: "Ónix 5.0 Manga Larga |Edición Limitada|",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "playera",
        imagen: "img/shark/CsharkGA.jpeg",
        imagenes: [
            "img/shark/CsharkGA.jpeg",
            "img/shark/CsharkGA2.jpeg",
            "img/shark/CsharkGA3.jpeg"
        ],
        nuevo: false
    },
    {
        id: 24,
        nombre: "Tarnished uncuffed luxury cargo [vintage ver1]",
        categoria: "ropa",
        marca: "breathedivinity",
        tipo: "pantalon",
        imagen: "img/breathedivinity/PbreathG.jpeg",
        imagenes: [
            "img/breathedivinity/PbreathG.jpeg",
            "img/breathedivinity/PbreathG2.jpeg",
            "img/breathedivinity/PbreathG3.jpeg",
            "img/breathedivinity/PbreathG4.jpeg"
        ],
        nuevo: false
    },
    {
        id: 25,
        nombre: "Tarnished uncuffed luxury cargos [void black]",
        categoria: "ropa",
        marca: "breathedivinity",
        tipo: "pantalon",
        imagen: "img/breathedivinity/PbreathN.jpeg",
        imagenes: [
            "img/breathedivinity/PbreathN.jpeg",
            "img/breathedivinity/PbreathN2.jpeg",
            "img/breathedivinity/PbreathN3.jpeg",
            "img/breathedivinity/PbreathN4.jpeg"
        ],
        nuevo: false
    },
    {
        id: 26,
        nombre: "Tarnished uncuffed luxury cargo [vintage ver2]",
        categoria: "ropa",
        marca: "breathedivinity",
        tipo: "pantalon",
        imagen: "img/breathedivinity/Pbreath2G.jpeg",
        imagenes: [
            "img/breathedivinity/Pbreath2G.jpeg",
            "img/breathedivinity/Pbreath2G2.jpeg",
            "img/breathedivinity/Pbreath2G3.jpeg",
            "img/breathedivinity/Pbreath2G4.jpeg"
        ],
        nuevo: false
    },
    {
        id: 27,
        nombre: "Sephiroth oversized T-shirt [nigthmare]",
        categoria: "ropa",
        marca: "breathedivinity",
        tipo: "playera",
        imagen: "img/breathedivinity/CbreathNR.jpeg",
        imagenes: [
            "img/breathedivinity/CbreathNR.jpeg",
            "img/breathedivinity/CbreathNR2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 28,
        nombre: "Sephiroth oversized T-shirt [Blood metal]",
        categoria: "ropa",
        marca: "breathedivinity",
        tipo: "playera",
        imagen: "img/breathedivinity/CbreathN.jpeg",
        imagenes: [
            "img/breathedivinity/CbreathN.jpeg",
            "img/breathedivinity/CbreathN2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 29,
        nombre: "Void tech Venom texture short-sleeve compression [Divine white]",
        categoria: "ropa",
        marca: "breathedivinity",
        tipo: "playera",
        imagen: "img/breathedivinity/CbreathB.jpeg",
        imagenes: [
            "img/breathedivinity/CbreathB.jpeg",
            "img/breathedivinity/CbreathB2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 30,
        nombre: "Void tech Arachnid Venom texture SS compression [nightmare]",
        categoria: "ropa",
        marca: "breathedivinity",
        tipo: "playera",
        imagen: "img/breathedivinity/Cbreath2NR.jpeg",
        imagenes: [
            "img/breathedivinity/Cbreath2NR.jpeg",
            "img/breathedivinity/Cbreath2NR2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 31,
        nombre: "Doom Tech Spider-Corpse Venom Texture Short Sleeve Compression",
        categoria: "ropa",
        marca: "breathedivinity",
        tipo: "playera",
        imagen: "img/breathedivinity/Cbreath2B.jpeg",
        imagenes: [
            "img/breathedivinity/Cbreath2B.jpeg",
            "img/breathedivinity/Cbreath2B2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 32,
        nombre: "Hoddie black Talla L",
        categoria: "ropa",
        marca: "berserk",
        tipo: "sudadera",
        imagen: "img/berserk/Sberserk.jpeg",
        imagenes: [
            "img/berserk/Sberserk.jpeg",
            "img/berserk/Sberserk2.jpeg",
            "img/berserk/Sberserk3.jpeg"
        ],
        nuevo: false
    },
    {
        id: 33,
        nombre: "Batman zombie Talla S",
        categoria: "ropa",
        marca: "civil",
        tipo: "playera",
        imagen: "img/civil/CcivilBat.jpeg",
        imagenes: [
            "img/civil/CcivilBat.jpeg",
            "img/civil/CcivilBat2.jpeg",
            "img/civil/CcivilBat3.jpeg"
        ],
        nuevo: false
    },
    {
        id: 34,
        nombre: "Leggend killer oversized Talla S",
        categoria: "ropa",
        marca: "civil",
        tipo: "playera",
        imagen: "img/civil/CcivilLK.jpeg",
        imagenes: [
            "img/civil/CcivilLK.jpeg",
            "img/civil/CcivilLK2.jpeg",
            "img/civil/CcivilLK3.jpeg",
            "img/civil/CcivilLK4.jpeg"
        ],
        nuevo: false
    },
    {
        id: 35,
        nombre: "Gorra Dark metal",
        categoria: "ropa",
        marca: "civil",
        tipo: "",
        imagen: "img/civil/GcivilN.jpeg",
        imagenes: [
            "img/civil/GcivilN.jpeg",
            "img/civil/GcivilN2.jpeg",
            "img/civil/GcivilN3.jpeg"
        ],
        nuevo: false
    },
    {
        id: 36,
        nombre: "Inferno pump cover Talla S",
        categoria: "ropa",
        marca: "control",
        tipo: "playera",
        imagen: "img/control/CcontrolNA.jpeg",
        imagenes: [
            "img/control/CcontrolNA.jpeg",
            "img/control/CcontrolNA2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 37,
        nombre: "Dusk Lightweight Tee Talla S",
        categoria: "ropa",
        marca: "control",
        tipo: "playera",
        imagen: "img/control/CcontrolB.jpeg",
        imagenes: [
            "img/control/CcontrolB.jpeg",
            "img/control/CcontrolB2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 38,
        nombre: "Supercharged Lightweight Talla S",
        categoria: "ropa",
        marca: "control",
        tipo: "playera",
        imagen: "img/control/Ccontrol2NA.jpeg",
        imagenes: [
            "img/control/Ccontrol2NA.jpeg",
            "img/control/Ccontrol2NA2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 39,
        nombre: "Three pack Tank smoked (Blanca y Gris) Talla S",
        categoria: "ropa",
        marca: "control",
        tipo: "playera",
        imagen: "img/control/CcontrolPack.jpeg",
        imagenes: [
            "img/control/CcontrolPack.jpeg",
            "img/control/CcontrolPackB.jpeg",
            "img/control/CcontrolPackG.jpeg"
        ],
        nuevo: false
    },
    {
        id: 40,
        nombre: "Demon slayer Talla M",
        categoria: "ropa",
        marca: "darcsport",
        tipo: "playera",
        imagen: "img/darc/CdarcDV.jpeg",
        imagenes: [
            "img/darc/CdarcDV.jpeg",
            "img/darc/CdarcDA.jpeg",
            "img/darc/CdarcDM.jpeg"
        ],
        nuevo: false
    },
    {
        id: 41,
        nombre: "Dragon ball Z Talla M",
        categoria: "ropa",
        marca: "darcsport",
        tipo: "playera",
        imagen: "img/darc/CdarcDB.jpeg",
        imagenes: [
            "img/darc/CdarcDB.jpeg"
        ],
        nuevo: false
    },
    {
        id: 42,
        nombre: "Dragon ball súper Talla M",
        categoria: "ropa",
        marca: "darcsport",
        tipo: "playera",
        imagen: "img/darc/Cdarc2DB.jpeg",
        imagenes: [
            "img/darc/Cdarc2DB.jpeg",
            "img/darc/Cdarc2DB2.jpeg"
        ],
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
        imagen: "img/shark/shark.jpeg"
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

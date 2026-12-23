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
   - Usa tallas: ["S", "M", "L"] para mostrar etiquetas debajo del nombre
*/
const productos = [
    {
        id: 1,
        nombre: "Ónix 5.0 roja |Edición Limitada|",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "playera",
        tallas: ["M"],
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
        nombre: "Sephiroth Oversized T-Shirt. Void black",
        categoria: "ropa",
        marca: "breathedivinity",
        tipo: "playera",
        tallas: ["M"],
        imagen: "img/breathedivinity/Sephiroth.jpeg",
        imagenes: [
            "img/breathedivinity/Sephiroth.jpeg",
            "img/breathedivinity/Sephiroth_espalda.jpeg"
        ],
        nuevo: false
    },
    {
        id: 5,
        nombre: "Everyday seamless leggings black",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "pantalon",
        tallas: ["S", "M"],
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
        tallas: ["S", "M"],
        imagen: "img/shark/PsharkA.jpeg",
        imagenes: [
            "img/shark/PsharkA.jpeg",
            "img/shark/PsharkA2.jpeg",
            "img/shark/PsharkA3.jpeg"
        ],
        nuevo: false
    },
    {
        id: 10,
        nombre: "Poise seamless leggings Purple",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "pantalon",
        tallas: ["S", "M"],
        imagen: "img/shark/Pshark2N3.jpeg",
        imagenes: [
            "img/shark/Pshark2N3.jpeg",
            "img/shark/Pshark2N2.jpeg",
            "img/shark/Pshark2N4.jpeg"
        ],
        nuevo: false
    },
    {
        id: 7,
        nombre: "Weekend seamless leggings black",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "pantalon",
        tallas: ["S", "M"],
        imagen: "img/shark/PsharkLN.jpeg",
        imagenes: [
            "img/shark/PsharkLN.jpeg",
            "img/shark/PsharkLN2.jpeg",
            //"img/shark/Pshark2N2.jpeg",
            "img/shark/PsharkLN3.jpeg"
        ],
        nuevo: false
    },
    {
        id: 8,
        nombre: "Poise seamless leggings Cafe",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "pantalon",
        tallas: ["S", "M"],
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
        tallas: ["S"],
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
        tallas: ["L"],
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
        tallas: ["M", "L"],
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
        tallas: ["M", "L"],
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
        tallas: ["M", "L"],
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
        tallas: ["M", "L"],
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
        tallas: ["M"],
        imagen: "img/shark/Pshark3N.jpeg",
        nuevo: false
    },
    {
        id: 17,
        nombre: "Crest oversized jogger blue",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "pantalon",
        tallas: ["M", "L"],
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
        tallas: ["M"],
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
        tallas: ["M", "L"],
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
        tallas: ["M", "L"],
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
        tallas: ["M", "L"],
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
        tallas: ["M"],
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
        tallas: ["S","M"],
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
        tallas: ["M"],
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
        tallas: ["S", "M"],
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
        tallas: ["S"],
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
        tallas: ["M", "L"],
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
        tallas: ["M", "L"],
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
        tallas: ["S", "M", "L"],
        imagen: "img/breathedivinity/CbreathB.jpeg",
        imagenes: [
            "img/breathedivinity/CbreathB.jpeg",
            "img/breathedivinity/CbreathB2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 30,
        nombre: "Void tech Arachnid Venom texture SS compression [nightmare] (Ultima pieza)",
        categoria: "ropa",
        marca: "breathedivinity",
        tipo: "playera",
        tallas: ["L"],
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
        tallas: ["M"],
        imagen: "img/breathedivinity/Cbreath2B.jpeg",
        imagenes: [
            "img/breathedivinity/Cbreath2B.jpeg",
            "img/breathedivinity/Cbreath2B2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 32,
        nombre: "Hoddie black",
        categoria: "ropa",
        marca: "berserk",
        tipo: "sudadera",
        tallas: ["L"],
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
        nombre: "Batman zombie",
        categoria: "ropa",
        marca: "civil",
        tipo: "playera",
        tallas: ["S"],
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
        nombre: "Leggend killer oversized",
        categoria: "ropa",
        marca: "civil",
        tipo: "playera",
        tallas: ["S"],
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
        nombre: "Inferno pump cover",
        categoria: "ropa",
        marca: "control",
        tipo: "playera",
        tallas: ["S"],
        imagen: "img/control/CcontrolNA.jpeg",
        imagenes: [
            "img/control/CcontrolNA.jpeg",
            "img/control/CcontrolNA2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 37,
        nombre: "Dusk Lightweight Tee",
        categoria: "ropa",
        marca: "control",
        tipo: "playera",
        tallas: ["S"],
        imagen: "img/control/CcontrolB.jpeg",
        imagenes: [
            "img/control/CcontrolB.jpeg",
            "img/control/CcontrolB2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 38,
        nombre: "Supercharged Lightweight",
        categoria: "ropa",
        marca: "control",
        tipo: "playera",
        tallas: ["S"],
        imagen: "img/control/Ccontrol2NA.jpeg",
        imagenes: [
            "img/control/Ccontrol2NA.jpeg",
            "img/control/Ccontrol2NA2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 39,
        nombre: "Three pack Tank smoked (Blanca y Gris)",
        categoria: "ropa",
        marca: "control",
        tipo: "playera",
        tallas: ["S"],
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
        nombre: "Demon slayer",
        categoria: "ropa",
        marca: "darcsport",
        tipo: "playera",
        tallas: ["M"],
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
        nombre: "Dragon ball Z",
        categoria: "ropa",
        marca: "darcsport",
        tipo: "playera",
        tallas: ["M"],
        imagen: "img/darc/CdarcDB.jpeg",
        imagenes: [
            "img/darc/CdarcDB.jpeg"
        ],
        nuevo: false
    },
    {
        id: 42,
        nombre: "Dragon ball súper",
        categoria: "ropa",
        marca: "darcsport",
        tipo: "playera",
        tallas: ["M"],
        imagen: "img/darc/Cdarc2DB.jpeg",
        imagenes: [
            "img/darc/Cdarc2DB.jpeg",
            "img/darc/Cdarc2DB2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 43,
        nombre: "Vengeance T-shirt blue",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "playera",
        tallas: ["S","M"],
        imagen: "img/shark/CsharkAN.jpeg",
        imagenes: [
            "img/shark/CsharkAN.jpeg",
            "img/shark/CsharkAN2.jpeg",
            "img/shark/CsharkAN3.jpeg"
        ],
        nuevo: true
    },
    {
        id: 44,
        nombre: "Vengeance T-shirt red",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "playera",
        tallas: ["M","L"],
        imagen: "img/shark/CsharkRN.jpeg",
        imagenes: [
            "img/shark/CsharkRN.jpeg",
            "img/shark/CsharkRN2.jpeg",
            "img/shark/CsharkRN3.jpeg"
        ],
        nuevo: true
    },
    {
        id: 45,
        nombre: "Vengeance T-shirt purple",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "playera",
        tallas: ["M"],
        imagen: "img/shark/CsharkPN.jpeg",
        imagenes: [
            "img/shark/CsharkPN.jpeg",
            "img/shark/CsharkPN2.jpeg",
            "img/shark/CsharkPN3.jpeg"
        ],
        nuevo: true
    },
    {
        id: 46,
        nombre: "1/4 zip hoddie Black ",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "playera",
        tallas: ["S"],
        imagen: "img/shark/Sshark3N.jpeg",
        imagenes: [
            "img/shark/Sshark3N.jpeg",
            "img/shark/Sshark3N2.jpeg"
        ],
        nuevo: true
    },
    {
        id: 47,
        nombre: "Shirt black and gray",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "playera",
        tallas: ["M"],
        imagen: "img/shark/CsharkNG.jpeg",
        imagenes: [
            "img/shark/CsharkNG.jpeg",
            "img/shark/CsharkNG2.jpeg"
        ],
        nuevo: true
    },
    {
        id: 48,
        nombre: "Gymshark x Carlos Belcast",
        categoria: "ropa",
        marca: "gymshark",
        tipo: "playera",
        tallas: ["L"],
        imagen: "img/shark/CsharkNR.jpeg",
        imagenes: [
            "img/shark/CsharkNR.jpeg",
            "img/shark/CsharkNR2.jpeg",
            "img/shark/CsharkNR3.jpeg"
        ],
        nuevo: true
    },
    {
        id: 49,
        nombre: "Tennis darcs sport",
        categoria: "ropa",
        marca: "darcsport",
        tipo: "",
        tallas: ["8-8.5 mx"],
        imagen: "img/darc/ZdarcNR.jpeg",
        imagenes: [
            "img/darc/ZdarcNR.jpeg",
            "img/darc/ZdarcNR2.jpeg",
            "img/darc/ZdarcNR3.jpeg",
            "img/darc/ZdarcNR4.jpeg"
        ],
        nuevo: false
    },
    {
        id: 50,
        nombre: "Silicone lifting straps Red",
        categoria: "ropa",
        marca: "extras",
        tipo: "",
        imagen: "img/extras/SsharkR.jpeg",
        imagenes: [
            "img/extras/SsharkR.jpeg",
            "img/extras/SsharkR2.jpeg",
            "img/extras/SsharkR3.jpeg",
            "img/extras/SsharkR4.jpeg"
        ],
        nuevo: false
    },
    {
        id: 51,
        nombre: "Silicone lifting straps Blue",
        categoria: "ropa",
        marca: "extras",
        tipo: "",
        imagen: "img/extras/SsharkA.jpeg",
        imagenes: [
            "img/extras/SsharkA.jpeg",
            "img/extras/SsharkA2.jpeg",
            "img/extras/SsharkA3.jpeg",
            "img/extras/SsharkA4.jpeg"
        ],
        nuevo: false
    },
    {
        id: 52,
        nombre: "Silicone lifting straps Black",
        categoria: "ropa",
        marca: "extras",
        tipo: "",
        imagen: "img/extras/SsharkN.jpeg",
        imagenes: [
            "img/extras/SsharkN.jpeg",
            "img/extras/SsharkN2.jpeg",
            "img/extras/SsharkN3.jpeg",
            "img/extras/SsharkN4.jpeg"
        ],
        nuevo: false
    },
    {
        id: 53,
        nombre: "Youngla Keychains White",
        categoria: "ropa",
        marca: "extras",
        tipo: "",
        imagen: "img/extras/YyounglaB.jpeg",
        imagenes: [
            "img/extras/YyounglaB.jpeg"
        ],
        nuevo: false
    },
    {
        id: 54,
        nombre: "Youngla Keychains Red",
        categoria: "ropa",
        marca: "extras",
        tipo: "",
        imagen: "img/extras/YyounglaR.jpeg",
        imagenes: [
            "img/extras/YyounglaR.jpeg"
        ],
        nuevo: false
    },
    {
        id: 55,
        nombre: "Youngla Keychains",
        categoria: "ropa",
        marca: "extras",
        tipo: "",
        imagen: "img/extras/YyounglaS.jpeg",
        imagenes: [
            "img/extras/YyounglaS.jpeg",
            "img/extras/YyounglaS2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 56,
        nombre: "Vengeance Embroidered Oversized Crewneck. Porcelain",
        categoria: "ropa",
        marca: "breathedivinity",
        tipo: "sudadera",
        tallas: ["M"],
        imagen: "img/breathedivinity/SbreathG.jpeg",
        imagenes: [
            "img/breathedivinity/SbreathG.jpeg",
            "img/breathedivinity/SbreathG2.jpeg",
            "img/breathedivinity/SbreathG3.jpeg",
            "img/breathedivinity/SbreathG4.jpeg"
        ],
        nuevo: true
    },
    {
        id: 57,
        nombre: "Vengeance Embroidered Oversized Crewneck. Shadow",
        categoria: "ropa",
        marca: "breathedivinity",
        tipo: "sudadera",
        tallas: ["S","M"],
        imagen: "img/breathedivinity/SbreathN.jpeg",
        imagenes: [
            "img/breathedivinity/SbreathN.jpeg",
            "img/breathedivinity/SbreathN2.jpeg",
            "img/breathedivinity/SbreathN3.jpeg",
            "img/breathedivinity/SbreathN4.jpeg"
        ],
        nuevo: true
    },
    {
        id: 58,
        nombre: "Doom Tech Spider-Corpse Longsleeve Compression. Divine white",
        categoria: "ropa",
        marca: "breathedivinity",
        tipo: "playera",
        tallas: ["M"],
        imagen: "img/breathedivinity/CbreathBG.jpeg",
        imagenes: [
            "img/breathedivinity/CbreathBG.jpeg",
            "img/breathedivinity/CbreathBG2.jpeg",
            "img/breathedivinity/CbreathBG3.jpeg"
        ],
        nuevo: true
    },
    {
        id: 59,
        nombre: "Essential embroidered uncuffed sweatphants bone",
        categoria: "ropa",
        marca: "breathedivinity",
        tipo: "pantalon",
        tallas: ["M"],
        imagen: "img/breathedivinity/PbreathBG.jpeg",
        imagenes: [
            "img/breathedivinity/PbreathBG.jpeg",
            "img/breathedivinity/PbreathBG2.jpeg",
            "img/breathedivinity/PbreathBG3.jpeg"
        ],
        nuevo: true
    },
    {
        id: 60,
        nombre: "Doom tech armored shortsleeve compression. Nightmare",
        categoria: "ropa",
        marca: "breathedivinity",
        tipo: "playera",
        tallas: ["L"],
        imagen: "img/breathedivinity/Cbreath3NR.jpeg",
        imagenes: [
            "img/breathedivinity/Cbreath3NR.jpeg",
            "img/breathedivinity/Cbreath3NR2.jpeg",
            "img/breathedivinity/Cbreath3NR3.jpeg"
        ],
        nuevo: true
    },
    {
        id: 61,
        nombre: "Jogger midnight",
        categoria: "ropa",
        marca: "breathedivinity",
        tipo: "pantalon",
        tallas: ["L"],
        imagen: "img/breathedivinity/Pbreath2N.jpeg",
        imagenes: [
            "img/breathedivinity/Pbreath2N.jpeg",
            "img/breathedivinity/Pbreath2N2.jpeg",
            "img/breathedivinity/Pbreath2N3.jpeg"
        ],
        nuevo: true
    },
    {
        id: 62,
        nombre: "Doom tech armored shortsleeve compression. Void black",
        categoria: "ropa",
        marca: "breathedivinity",
        tipo: "playera",
        tallas: ["L"],
        imagen: "img/breathedivinity/Cbreath2N.jpeg",
        imagenes: [
            "img/breathedivinity/Cbreath2N.jpeg",
            "img/breathedivinity/Cbreath2N2.jpeg",
            "img/breathedivinity/Cbreath2N3.jpeg"
        ],
        nuevo: true
    },
    {
        id: 63,
        nombre: "Doom tech armored cut off compression. Shadow",
        categoria: "ropa",
        marca: "breathedivinity",
        tipo: "playera",
        tallas: ["M"],
        imagen: "img/breathedivinity/CbreathNG.jpeg",
        imagenes: [
            "img/breathedivinity/CbreathNG.jpeg",
            "img/breathedivinity/CbreathNG2.jpeg"
        ],
        nuevo: true
    },
    {
        id: 64,
        nombre: "Condemned Oversized Tunic Tee. ghost",
        categoria: "ropa",
        marca: "breathedivinity",
        tipo: "playera",
        tallas: ["S"],
        imagen: "img/breathedivinity/Cbreath2NG.jpeg",
        imagenes: [
            "img/breathedivinity/Cbreath2NG.jpeg",
            "img/breathedivinity/Cbreath2NG2.jpeg",
            "img/breathedivinity/Cbreath2NG3.jpeg"
        ],
        nuevo: true
    },
    {
        id: 65,
        nombre: "Doom Tech Spider Corpse Short Sleeve Compression. amethyst",
        categoria: "ropa",
        marca: "breathedivinity",
        tipo: "playera",
        tallas: ["M"],
        imagen: "img/breathedivinity/CbreathMN.jpeg",
        imagenes: [
            "img/breathedivinity/CbreathMN.jpeg",
            "img/breathedivinity/CbreathMN2.jpeg",
            "img/breathedivinity/CbreathMN3.jpeg"
        ],
        nuevo: true
    },
    {
        id: 66,
        nombre: "Doom Tech Spider Corpse Short Sleeve Compression. nocturne",
        categoria: "ropa",
        marca: "breathedivinity",
        tipo: "playera",
        tallas: ["M"],
        imagen: "img/breathedivinity/CbreathAN.jpeg",
        imagenes: [
            "img/breathedivinity/CbreathAN.jpeg",
            "img/breathedivinity/CbreathAN2.jpeg",
            "img/breathedivinity/CbreathAN3.jpeg"
        ],
        nuevo: true
    },
    {
        id: 67,
        nombre: "Gorra caw boy",
        categoria: "ropa",
        marca: "youngla",
        tipo: "",
        imagen: "img/youngla/GyoungN.jpeg",
        imagenes: [
            "img/youngla/GyoungN.jpeg",
            "img/youngla/GyoungN2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 68,
        nombre: "Compresión Tank top",
        categoria: "ropa",
        marca: "youngla",
        tipo: "playera",
        tallas: ["S"],
        imagen: "img/youngla/CyoungA.jpeg",
        imagenes: [
            "img/youngla/CyoungA.jpeg",
            "img/youngla/CyoungA2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 69,
        nombre: "Over pegaso",
        categoria: "ropa",
        marca: "youngla",
        tipo: "playera",
        tallas: ["M","L","XL"],
        imagen: "img/youngla/CyoungPega.jpeg",
        imagenes: [
            "img/youngla/CyoungPega.jpeg",
            "img/youngla/CyoungPega2.jpeg",
            "img/youngla/CyoungPega3.jpeg",
            "img/youngla/CyoungPega4.jpeg"
        ],
        nuevo: false
    },
    {
        id: 70,
        nombre: "Over pegaso",
        categoria: "ropa",
        marca: "youngla",
        tipo: "playera",
        tallas: ["M"],
        imagen: "img/youngla/Cyoung2Pega.jpeg",
        imagenes: [
            "img/youngla/Cyoung2Pega.jpeg",
            "img/youngla/Cyoung2Pega2.jpeg",
            "img/youngla/Cyoung2Pega3.jpeg",
            "img/youngla/Cyoung2Pega4.jpeg"
        ],
        nuevo: false
    },
    {
        id: 71,
        nombre: "Jogger Youngla black",
        categoria: "ropa",
        marca: "youngla",
        tipo: "pantalon",
        tallas: ["S"],
        imagen: "img/youngla/PyoungN.jpeg",
        imagenes: [
            "img/youngla/PyoungN.jpeg",
            "img/youngla/PyoungN2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 72,
        nombre: "Over white",
        categoria: "ropa",
        marca: "youngla",
        tipo: "playera",
        tallas: ["XL"],
        imagen: "img/youngla/CyoungB.jpeg",
        imagenes: [
            "img/youngla/CyoungB.jpeg",
            "img/youngla/CyoungB2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 73,
        nombre: "Compression Batman manga corta",
        categoria: "ropa",
        marca: "youngla",
        tipo: "playera",
        tallas: ["S","L"],
        imagen: "img/youngla/CyoungBatR.jpeg",
        imagenes: [
            "img/youngla/CyoungBatR.jpeg",
            "img/youngla/CyoungBatR2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 74,
        nombre: "Compresión Batman manga larga",
        categoria: "ropa",
        marca: "youngla",
        tipo: "playera",
        tallas: ["M","L"],
        imagen: "img/youngla/Cyoung2BatR.jpeg",
        imagenes: [
            "img/youngla/Cyoung2BatR.jpeg",
            "img/youngla/Cyoung2BatR2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 75,
        nombre: "Compresión Batman manga larga",
        categoria: "ropa",
        marca: "youngla",
        tipo: "playera",
        tallas: ["S"],
        imagen: "img/youngla/CyoungBatN.jpeg",
        imagenes: [
            "img/youngla/CyoungBatN.jpeg",
            "img/youngla/CyoungBatN2.jpeg"
        ],
        nuevo: false
    },
    {
        id: 76,
        nombre: "Sport bra black",
        categoria: "ropa",
        marca: "youngla",
        tipo: "playera",
        tallas: ["M"],
        imagen: "img/youngla/ByoungN.jpeg",
        imagenes: [
            "img/youngla/ByoungN.jpeg"
        ],
        nuevo: false
    },
    {
        id: 77,
        nombre: "Sport bra pink",
        categoria: "ropa",
        marca: "youngla",
        tipo: "playera",
        tallas: ["S"],
        imagen: "img/youngla/ByoungR.jpeg",
        imagenes: [
            "img/youngla/ByoungR.jpeg"
        ],
        nuevo: false
    },
    {
        id: 78,
        nombre: "Cropped hoddie black",
        categoria: "ropa",
        marca: "youngla",
        tipo: "sudadera",
        tallas: ["XS","L"],
        imagen: "img/youngla/SyoungN.jpeg",
        imagenes: [
            "img/youngla/SyoungN.jpeg"
        ],
        nuevo: false
    },


    {
        id: 3,
        nombre: "Pre Entreno Venom Infierno",
        categoria: "suplementos",
        tipo: "pre-entrenos",
        imagen: "img/suplementos/venom.jpeg",
        imagenes: [
            "img/suplementos/venom.jpeg",
            "img/suplementos/venom2.jpeg",
            "img/suplementos/venom3.jpeg"
        ]
    },
    {
        id: 79,
        nombre: "Ghost Energy Original",
        categoria: "suplementos",
        tipo: "bebidas",
        imagen: "img/suplementos/ghostOriginal.jpeg",
        nuevo: false
    },
    {
        id: 80,
        nombre: "Ghost Energy Peaches",
        categoria: "suplementos",
        tipo: "bebidas",
        imagen: "img/suplementos/ghostPeache.jpeg",
        nuevo: false
    },
    {
        id: 81,
        nombre: "Proteina Ghost",
        categoria: "suplementos",
        tipo: "proteinas",
        imagen: "img/suplementos/ghostProteina.jpeg",
        nuevo: false
    },
    {
        id: 82,
        nombre: "Proteina Dymatize",
        categoria: "suplementos",
        tipo: "proteinas",
        imagen: "img/suplementos/dymatizeProte.jpeg",
        nuevo: false
    },
    {
        id: 83,
        nombre: "Creatina Micronized",
        categoria: "suplementos",
        tipo: "creatina",
        imagen: "img/suplementos/micronizedCreatina.jpeg",
        nuevo: false
    },
    {
        id: 84,
        nombre: "Pastillas de Cafeina",
        categoria: "suplementos",
        tipo: "cafeina",
        imagen: "img/suplementos/PastillaCafeina.jpeg",
        nuevo: false
    },
    {
        id: 85,
        nombre: "Pre Entreno Bum Thuper",
        categoria: "suplementos",
        tipo: "pre-entreno",
        imagen: "img/suplementos/preBum.jpeg",
        nuevo: false
    },
    {
        id: 86,
        nombre: "Pre Entreno Bum Thavage",
        categoria: "suplementos",
        tipo: "pre-entreno",
        imagen: "img/suplementos/preBum2.jpeg",
        nuevo: false
    },
    {
        id: 87,
        nombre: "Pre Entreno Bum Essential",
        categoria: "suplementos",
        tipo: "pre-entreno",
        imagen: "img/suplementos/preBum3.jpeg",
        nuevo: false
    },
    {
        id: 88,
        nombre: "Pre Entreno EVPXTREME",
        categoria: "suplementos",
        tipo: "pre-entreno",
        imagen: "img/suplementos/preEVP.jpeg",
        nuevo: false
    },
    {
        id: 89,
        nombre: "Glicerol EVP-AQ",
        categoria: "suplementos",
        tipo: "glicerol",
        imagen: "img/suplementos/glicerolEVP.jpeg",
        nuevo: false
    }


];

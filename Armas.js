
//==============================
// INICIALIZAÇÃO CATÁLOGO ST0
//==============================

window.ST0_CATALOGO ??= {

    armas: [],

    municoes: [],

    armaduras: [],

    gadgets: [],

    consumiveis: [],

    vestuario: [],

    animais: [],

    modificacoes: [],

    mods_armas: [],

    mods_armaduras: []

};

//==================================================
// PISTOLAS
//==================================================
window.ST0_CATALOGO.armas.push(

{
id:"taurus_th9",
nome:"Taurus TH9",
imagem:"assets/armas/pistolas/Taurus_TH9-HD.png",
categoria:"armas",
subcategoria:"pistolas",
tipo:"Pistola Semiautomática",
dano:"2d6",
alcance:"6/12/24",
cadencia:1,
perfuracao:0,
calibre:"9x19mm",
capacidade:17,
tipoMunicao:"pistola",
peso:0.79,
preco:350,
patente:"NOVATO",
quantidade:1,
mods:{},
descricao:"Pistola de serviço de fabricação nacional, simples, resistente e amplamente utilizada por forças policiais e agentes iniciantes."
},

{
id:"cz_p10c",
nome:"CZ P-10 C",
imagem:"assets/armas/pistolas/CZ_P-10_C-HD.png",
categoria:"armas",
subcategoria:"pistolas",
tipo:"Pistola Semiautomática",
dano:"2d6",
alcance:"6/12/24",
cadencia:1,
perfuracao:0,
calibre:"9x19mm",
capacidade:15,
tipoMunicao:"pistola",
peso:0.80,
preco:500,
patente:"NOVATO",
quantidade:1,
mods:{},
descricao:"Pistola moderna de excelente ergonomia, oferecendo disparos rápidos e controle confortável."
},

{
id:"glock_17",
nome:"Glock 17",
imagem:"assets/armas/pistolas/Glock_17.png",
categoria:"armas",
subcategoria:"pistolas",
tipo:"Pistola Semiautomática",
dano:"2d6",
alcance:"6/12/24",
cadencia:1,
perfuracao:0,
calibre:"9x19mm",
capacidade:17,
tipoMunicao:"pistola",
peso:0.70,
preco:850,
patente:"EXPERIENTE",
quantidade:1,
mods:{},
descricao:"Uma das pistolas mais confiáveis do mundo, famosa pela simplicidade mecânica e baixa manutenção."
},

{
id:"beretta_apx",
nome:"Beretta APX",
imagem:"assets/armas/pistolas/Beretta_APX-HD.png",
categoria:"armas",
subcategoria:"pistolas",
tipo:"Pistola Semiautomática",
dano:"2d6",
alcance:"6/12/24",
cadencia:1,
perfuracao:0,
calibre:"9x19mm",
capacidade:17,
tipoMunicao:"pistola",
peso:0.82,
preco:1200,
patente:"EXPERIENTE",
quantidade:1,
mods:{},
descricao:"Pistola militar desenvolvida para suportar longos períodos de combate em condições adversas."
},

{
id:"sig_p320",
nome:"SIG Sauer P320",
imagem:"assets/armas/pistolas/SIG_Sauer_P320-HD.png",
categoria:"armas",
subcategoria:"pistolas",
tipo:"Pistola Semiautomática",
dano:"2d6",
alcance:"6/12/24",
cadencia:1,
perfuracao:0,
calibre:"9x19mm",
capacidade:17,
tipoMunicao:"pistola",
peso:0.83,
preco:1700,
patente:"OPERATIVO",
quantidade:1,
mods:{},
descricao:"Pistola modular amplamente empregada por unidades militares modernas devido à sua versatilidade."
},

{
id:"fn_509",
nome:"FN 509",
imagem:"assets/armas/pistolas/FN_509-HD.png",
categoria:"armas",
subcategoria:"pistolas",
tipo:"Pistola Semiautomática",
dano:"2d6",
alcance:"6/12/24",
cadencia:1,
perfuracao:0,
calibre:"9x19mm",
capacidade:17,
tipoMunicao:"pistola",
peso:0.77,
preco:2400,
patente:"OPERATIVO",
quantidade:1,
mods:{},
descricao:"Projetada para forças especiais, combina confiabilidade, precisão e excelente resistência."
},

{
id:"hk_vp9",
nome:"HK VP9",
imagem:"assets/armas/pistolas/HK_VP9-HD.png",
categoria:"armas",
subcategoria:"pistolas",
tipo:"Pistola Semiautomática",
dano:"2d6",
alcance:"6/12/24",
cadencia:1,
perfuracao:0,
calibre:"9x19mm",
capacidade:15,
tipoMunicao:"pistola",
peso:0.75,
preco:3200,
patente:"VETERANO",
quantidade:1,
mods:{},
descricao:"Pistola alemã reconhecida pela precisão excepcional e acabamento de alto padrão."
},

{
id:"fn_fiveseven",
nome:"FN Five-seveN",
imagem:"assets/armas/pistolas/FN_Five-Seven-HD.png",
categoria:"armas",
subcategoria:"pistolas",
tipo:"Pistola Semiautomática",
dano:"2d6+1",
alcance:"8/16/32",
cadencia:1,
perfuracao:2,
calibre:"5.7x28mm",
capacidade:20,
tipoMunicao:"pistola",
peso:0.74,
preco:5200,
patente:"VETERANO",
quantidade:1,
mods:{},
descricao:"Utiliza munição de alta velocidade capaz de perfurar proteções leves mantendo grande capacidade."
},

{
id:"desert_eagle",
nome:"IMI Desert Eagle",
imagem:"assets/armas/pistolas/Desert_Eagle-HD.png",
categoria:"armas",
subcategoria:"pistolas",
tipo:"Pistola Semiautomática Pesada",
dano:"2d8",
alcance:"7/14/28",
cadencia:1,
perfuracao:2,
calibre:".50 AE",
capacidade:7,
tipoMunicao:"pistola",
peso:1.99,
preco:8500,
patente:"ELITE",
quantidade:1,
mods:{},
descricao:"Pistola de enorme poder de parada, utilizada apenas por operadores capazes de controlar seu forte recuo."
},

{
id:"l5_awm_pistol",
nome:"L5 Custom",
imagem:"assets/armas/pistolas/L5_Custom-HD.png",
categoria:"armas",
subcategoria:"pistolas",
tipo:"Pistola Personalizada",
dano:"2d8",
alcance:"8/16/32",
cadencia:1,
perfuracao:1,
calibre:".45 ACP",
capacidade:10,
tipoMunicao:"pistola",
peso:1.10,
preco:12000,
patente:"LENDARIO",
quantidade:1,
mods:{},
descricao:"Pistola exclusiva do Setor Fantasma, construída artesanalmente para agentes veteranos e operações de alto risco."
}

);
// =========================
// Revólveres
// =========================
window.ST0_CATALOGO.armas.push(

{
id:"taurus_82",
nome:"Taurus 82",
imagem:"assets/armas/revolveres/Taurus_82-HD.png",
categoria:"armas",
subcategoria:"revolveres",
tipo:"Revólver de Serviço",
dano:"2d6",
alcance:"6/12/24",
cadencia:1,
perfuracao:0,
calibre:".38 SPL",
capacidade:6,
tipoMunicao:"revolver",
peso:0.90,
preco:300,
patente:"NOVATO",
quantidade:1,
mods:{},
descricao:"Revólver nacional de serviço, robusto, simples de operar e extremamente confiável."
},

{
id:"smith_wesson_642",
nome:"Smith & Wesson 642",
imagem:"assets/armas/revolveres/Smith_Wesson_Model_642-HD.png",
categoria:"armas",
subcategoria:"revolveres",
tipo:"Revólver Compacto",
dano:"2d6+1",
alcance:"6/12/24",
cadencia:1,
perfuracao:0,
calibre:".38 SPL",
capacidade:5,
tipoMunicao:"revolver",
peso:0.41,
preco:550,
patente:"NOVATO",
quantidade:1,
mods:{},
descricao:"Revólver compacto de porte velado, leve e ideal para agentes que priorizam discrição."
},

{
id:"taurus_689",
nome:"Taurus 689",
imagem:"assets/armas/revolveres/Taurus_689-HD.png",
categoria:"armas",
subcategoria:"revolveres",
tipo:"Revólver Magnum",
dano:"2d6+1",
alcance:"7/14/28",
cadencia:1,
perfuracao:1,
calibre:".357 Magnum",
capacidade:6,
tipoMunicao:"revolver",
peso:1.10,
preco:900,
patente:"EXPERIENTE",
quantidade:1,
mods:{},
descricao:"Revólver Magnum resistente, desenvolvido para suportar munições de alta pressão."
},

{
id:"colt_python",
nome:"Colt Python",
imagem:"assets/armas/revolveres/Colt_Python-HD.png",
categoria:"armas",
subcategoria:"revolveres",
tipo:"Revólver de Precisão",
dano:"2d6+1",
alcance:"8/16/32",
cadencia:1,
perfuracao:1,
calibre:".357 Magnum",
capacidade:6,
tipoMunicao:"revolver",
peso:1.10,
preco:1400,
patente:"EXPERIENTE",
quantidade:1,
mods:{},
descricao:"Revólver clássico reconhecido mundialmente pelo excelente acabamento e precisão."
},

{
id:"smith_wesson_686",
nome:"Smith & Wesson 686",
imagem:"assets/armas/revolveres/Smith_Wesson_Model_686-HD.png",
categoria:"armas",
subcategoria:"revolveres",
tipo:"Revólver Magnum",
dano:"2d8",
alcance:"8/16/32",
cadencia:1,
perfuracao:1,
calibre:".357 Magnum",
capacidade:6,
tipoMunicao:"revolver",
peso:1.20,
preco:2200,
patente:"OPERATIVO",
quantidade:1,
mods:{},
descricao:"Revólver Magnum extremamente confiável, capaz de manter alta precisão mesmo sob uso intenso."
},

{
id:"smith_wesson_629",
nome:"Smith & Wesson 629",
imagem:"assets/armas/revolveres/Smith_Wesson_Model_629-HD.png",
categoria:"armas",
subcategoria:"revolveres",
tipo:"Revólver Pesado",
dano:"2d8",
alcance:"8/16/32",
cadencia:1,
perfuracao:2,
calibre:".44 Magnum",
capacidade:6,
tipoMunicao:"revolver",
peso:1.34,
preco:3200,
patente:"OPERATIVO",
quantidade:1,
mods:{},
descricao:"Revólver pesado em calibre .44 Magnum, oferecendo enorme poder de parada."
},

{
id:"ruger_super_redhawk",
nome:"Ruger Super Redhawk",
imagem:"assets/armas/revolveres/Ruger_Super_Redhawk-HD.png",
categoria:"armas",
subcategoria:"revolveres",
tipo:"Revólver de Caça",
dano:"2d8",
alcance:"10/20/40",
cadencia:1,
perfuracao:2,
calibre:".44 Magnum",
capacidade:6,
tipoMunicao:"revolver",
peso:1.53,
preco:4500,
patente:"VETERANO",
quantidade:1,
mods:{},
descricao:"Revólver de cano longo projetado para disparos de precisão e munições de alta potência."
},

{
id:"chiappa_rhino",
nome:"Chiappa Rhino",
imagem:"assets/armas/revolveres/Chiappa_Rhino-HD.png",
categoria:"armas",
subcategoria:"revolveres",
tipo:"Revólver Moderno",
dano:"2d8",
alcance:"8/16/32",
cadencia:1,
perfuracao:1,
calibre:".357 Magnum",
capacidade:6,
tipoMunicao:"revolver",
peso:0.70,
preco:6500,
patente:"VETERANO",
quantidade:1,
mods:{},
descricao:"Projeto inovador que reduz significativamente o recuo, proporcionando disparos extremamente controlados."
},

{
id:"smith_wesson_500",
nome:"Smith & Wesson 500",
imagem:"assets/armas/revolveres/Smith_Wesson_Model_500-HD.png",
categoria:"armas",
subcategoria:"revolveres",
tipo:"Revólver Ultra Pesado",
dano:"2d10",
alcance:"8/16/32",
cadencia:1,
perfuracao:3,
calibre:".500 S&W Magnum",
capacidade:5,
tipoMunicao:"revolver",
peso:1.93,
preco:9500,
patente:"ELITE",
quantidade:1,
mods:{},
descricao:"Um dos revólveres mais potentes já produzidos, capaz de neutralizar praticamente qualquer ameaça com poucos disparos."
},

{
id:"st0_judicator",
nome:"ST0 Judicator",
imagem:"assets/armas/revolveres/ST0_Judicator-HD.png",
categoria:"armas",
subcategoria:"revolveres",
tipo:"Revólver Experimental",
dano:"2d10",
alcance:"12/24/48",
cadencia:1,
perfuracao:4,
calibre:"12.7mm ST0",
capacidade:6,
tipoMunicao:"revolver",
peso:1.60,
preco:14000,
patente:"LENDARIO",
quantidade:1,
mods:{},
descricao:"Revólver experimental do Setor Fantasma, construído para operações extremas utilizando munição perfurante exclusiva."
}

);
// =========================
// SMGs - PARTE 1
// =====================
window.ST0_CATALOGO.armas.push(

{
id:"mac10",
nome:"MAC-10",
imagem:"assets/armas/smgs/MAC-10-HD.png",
categoria:"armas",
subcategoria:"smgs",
tipo:"Submetralhadora Automática",
dano:"2d6",
alcance:"8/16/32",
cadencia:3,
perfuracao:0,
calibre:".45 ACP",
capacidade:30,
tipoMunicao:"smg",
peso:2.84,
preco:800,
patente:"NOVATO",
quantidade:1,
mods:{},
descricao:"Submetralhadora compacta de alta cadência, ideal para combate em ambientes confinados."
},

{
id:"uzi",
nome:"Uzi",
imagem:"assets/armas/smgs/Uzi-HD.png",
categoria:"armas",
subcategoria:"smgs",
tipo:"Submetralhadora Automática",
dano:"2d6",
alcance:"8/16/32",
cadencia:3,
perfuracao:0,
calibre:"9x19mm",
capacidade:32,
tipoMunicao:"smg",
peso:3.50,
preco:1200,
patente:"NOVATO",
quantidade:1,
mods:{},
descricao:"Projeto clássico e extremamente resistente, amplamente utilizado por forças militares e policiais."
},

{
id:"ump45",
nome:"Heckler & Koch UMP45",
imagem:"assets/armas/smgs/HK_UMP45-HD.png",
categoria:"armas",
subcategoria:"smgs",
tipo:"Submetralhadora",
dano:"2d6+1",
alcance:"8/16/32",
cadencia:3,
perfuracao:1,
calibre:".45 ACP",
capacidade:25,
tipoMunicao:"smg",
peso:2.30,
preco:2200,
patente:"EXPERIENTE",
quantidade:1,
mods:{},
descricao:"Submetralhadora moderna desenvolvida para operações policiais e militares."
},

{
id:"mp5",
nome:"Heckler & Koch MP5",
imagem:"assets/armas/smgs/HK_MP5-HD.png",
categoria:"armas",
subcategoria:"smgs",
tipo:"Submetralhadora",
dano:"2d6",
alcance:"10/20/40",
cadencia:3,
perfuracao:0,
calibre:"9x19mm",
capacidade:30,
tipoMunicao:"smg",
peso:2.54,
preco:3000,
patente:"EXPERIENTE",
quantidade:1,
mods:{},
descricao:"Referência mundial em operações especiais, oferecendo excelente precisão e confiabilidade."
},

{
id:"cz_scorpion_evo3",
nome:"CZ Scorpion EVO 3",
imagem:"assets/armas/smgs/CZ_Scorpion_EVO_3-HD.png",
categoria:"armas",
subcategoria:"smgs",
tipo:"Submetralhadora",
dano:"2d6",
alcance:"10/20/40",
cadencia:3,
perfuracao:0,
calibre:"9x19mm",
capacidade:30,
tipoMunicao:"smg",
peso:2.77,
preco:4200,
patente:"OPERATIVO",
quantidade:1,
mods:{},
descricao:"Plataforma moderna com excelente ergonomia e grande capacidade de personalização."
},

{
id:"kriss_vector",
nome:"KRISS Vector",
imagem:"assets/armas/smgs/KRISS_Vector-HD.png",
categoria:"armas",
subcategoria:"smgs",
tipo:"Submetralhadora",
dano:"2d8",
alcance:"10/20/40",
cadencia:3,
perfuracao:1,
calibre:".45 ACP",
capacidade:30,
tipoMunicao:"smg",
peso:2.70,
preco:6500,
patente:"OPERATIVO",
quantidade:1,
mods:{},
descricao:"Utiliza um sistema exclusivo que reduz drasticamente o recuo durante rajadas."
},

{
id:"mp7",
nome:"Heckler & Koch MP7",
imagem:"assets/armas/smgs/HK_MP7-HD.png",
categoria:"armas",
subcategoria:"smgs",
tipo:"PDW",
dano:"2d6+1",
alcance:"12/24/48",
cadencia:3,
perfuracao:2,
calibre:"4.6x30mm",
capacidade:40,
tipoMunicao:"smg",
peso:1.90,
preco:8200,
patente:"VETERANO",
quantidade:1,
mods:{},
descricao:"Projetada para enfrentar alvos protegidos utilizando munição perfurante de alta velocidade."
},

{
id:"p90",
nome:"FN P90",
imagem:"assets/armas/smgs/FN_P90-HD.png",
categoria:"armas",
subcategoria:"smgs",
tipo:"Submetralhadora Bullpup",
dano:"2d6+1",
alcance:"12/24/48",
cadencia:4,
perfuracao:2,
calibre:"5.7x28mm",
capacidade:50,
tipoMunicao:"smg",
peso:2.60,
preco:9800,
patente:"VETERANO",
quantidade:1,
mods:{},
descricao:"Bullpup compacta de alta capacidade, desenvolvida para forças especiais e combate urbano."
},

{
id:"sig_mpx",
nome:"SIG Sauer MPX",
imagem:"assets/armas/smgs/SIG_Sauer_MPX-HD.png",
categoria:"armas",
subcategoria:"smgs",
tipo:"Submetralhadora",
dano:"2d6+1",
alcance:"12/24/48",
cadencia:3,
perfuracao:1,
calibre:"9x19mm",
capacidade:30,
tipoMunicao:"smg",
peso:2.10,
preco:12500,
patente:"ELITE",
quantidade:1,
mods:{},
descricao:"Submetralhadora premium com arquitetura modular voltada para operadores de elite."
},


{
id:"st0_wraith",
nome:"ST0 Wraith",
imagem:"assets/armas/smgs/ST0_Wraith-HD.png",
categoria:"armas",
subcategoria:"smgs",
tipo:"Submetralhadora Experimental",
dano:"2d8",
alcance:"14/28/56",
cadencia:4,
perfuracao:2,
calibre:"6.5mm ST0",
capacidade:45,
tipoMunicao:"smg",
peso:1.80,
preco:25000,
patente:"LENDARIO",
quantidade:1,
mods:{},
descricao:"Submetralhadora experimental do Setor Fantasma projetada para infiltração, eliminação silenciosa e operações de alto risco."
}

);
// =========================
// RIFLES
// =========================
//#region RIFLES
window.ST0_CATALOGO.armas.push(

{
id:"akm",
nome:"AKM",
imagem:"assets/armas/rifles/Ak-47-HD.png",
categoria:"armas",
subcategoria:"rifles",
tipo:"Fuzil de Assalto",
dano:"2d8",
alcance:"24/48/96",
cadencia:3,
perfuracao:1,
calibre:"7.62x39mm",
capacidade:30,
tipoMunicao:"rifle",
peso:3.10,
preco:1800,
patente:"NOVATO",
quantidade:1,
mods:{},
descricao:"Fuzil clássico conhecido por sua confiabilidade extrema, capaz de operar mesmo nas condições mais severas."
},

{
id:"m16a4",
nome:"Colt M16A4",
imagem:"assets/armas/rifles/Colt_M16A4-HD.png",
categoria:"armas",
subcategoria:"rifles",
tipo:"Fuzil de Assalto",
dano:"2d8",
alcance:"30/60/120",
cadencia:3,
perfuracao:0,
calibre:"5.56x45mm",
capacidade:30,
tipoMunicao:"rifle",
peso:3.40,
preco:2400,
patente:"NOVATO",
quantidade:1,
mods:{},
descricao:"Fuzil militar preciso e confiável, excelente para engajamentos de média e longa distância."
},

{
id:"fn_fal",
nome:"FN FAL",
imagem:"assets/armas/rifles/FN_FAL-HD.png",
categoria:"armas",
subcategoria:"rifles",
tipo:"Fuzil de Batalha",
dano:"2d8+1",
alcance:"30/60/120",
cadencia:3,
perfuracao:2,
calibre:"7.62x51mm",
capacidade:20,
tipoMunicao:"rifle",
peso:4.30,
preco:3800,
patente:"OPERATIVO",
quantidade:1,
mods:{},
descricao:"Um dos fuzis de batalha mais famosos do mundo, oferecendo excelente alcance e alto poder de impacto."
},

{
id:"hk416",
nome:"Heckler & Koch HK416",
imagem:"assets/armas/rifles/Heckler_Koch_HK416-HD.png",
categoria:"armas",
subcategoria:"rifles",
tipo:"Fuzil de Assalto Modular",
dano:"2d8",
alcance:"24/48/96",
cadencia:3,
perfuracao:1,
calibre:"5.56x45mm",
capacidade:30,
tipoMunicao:"rifle",
peso:3.50,
preco:5200,
patente:"OPERATIVO",
quantidade:1,
mods:{},
descricao:"Fuzil moderno adotado por diversas forças especiais graças à sua precisão, confiabilidade e modularidade."
},

{
id:"m4a1",
nome:"M4A1 Carbine",
imagem:"assets/armas/rifles/M4A1_Carbine-HD.png",
categoria:"armas",
subcategoria:"rifles",
tipo:"Carabina de Assalto",
dano:"2d8",
alcance:"24/48/96",
cadencia:3,
perfuracao:1,
calibre:"5.56x45mm",
capacidade:30,
tipoMunicao:"rifle",
peso:3.00,
preco:6200,
patente:"OPERATIVO",
quantidade:1,
mods:{},
descricao:"Carabina compacta extremamente versátil, ideal para operações urbanas e missões de resposta rápida."
},

{
id:"scar_l",
nome:"FN SCAR-L",
imagem:"assets/armas/rifles/FN_SCAR-L-HD.png",
categoria:"armas",
subcategoria:"rifles",
tipo:"Fuzil Modular",
dano:"2d8",
alcance:"28/56/112",
cadencia:3,
perfuracao:1,
calibre:"5.56x45mm",
capacidade:30,
tipoMunicao:"rifle",
peso:3.50,
preco:9000,
patente:"VETERANO",
quantidade:1,
mods:{},
descricao:"Fuzil modular desenvolvido para forças especiais, oferecendo excelente ergonomia e confiabilidade."
},

{
id:"scar_h",
nome:"FN SCAR-H",
imagem:"assets/armas/rifles/FN_SCAR-H-HD.png",
categoria:"armas",
subcategoria:"rifles",
tipo:"Fuzil de Batalha Pesado",
dano:"2d10",
alcance:"32/64/128",
cadencia:3,
perfuracao:2,
calibre:"7.62x51mm",
capacidade:20,
tipoMunicao:"rifle",
peso:3.90,
preco:12000,
patente:"VETERANO",
quantidade:1,
mods:{},
descricao:"Versão de alto calibre da plataforma SCAR, combinando precisão com enorme poder de parada."
},

{
id:"acr_masada",
nome:"Bushmaster ACR",
imagem:"assets/armas/rifles/Bushmaster_ACR-HD.png",
categoria:"armas",
subcategoria:"rifles",
tipo:"Fuzil Modular Avançado",
dano:"2d8+1",
alcance:"28/56/112",
cadencia:3,
perfuracao:1,
calibre:"5.56x45mm",
capacidade:30,
tipoMunicao:"rifle",
peso:3.40,
preco:14500,
patente:"ELITE",
quantidade:1,
mods:{},
descricao:"Plataforma modular avançada projetada para adaptação rápida a qualquer tipo de missão."
},

{
id:"sig_spear",
nome:"SIG MCX SPEAR",
imagem:"assets/armas/rifles/SIG_MCX_SPEAR-HD.png",
categoria:"armas",
subcategoria:"rifles",
tipo:"Fuzil de Combate Avançado",
dano:"2d10",
alcance:"36/72/144",
cadencia:3,
perfuracao:3,
calibre:"6.8x51mm",
capacidade:20,
tipoMunicao:"rifle",
peso:3.80,
preco:22000,
patente:"LENDARIO",
quantidade:1,
mods:{},
descricao:"Fuzil de nova geração desenvolvido para superar blindagens modernas e ampliar a eficiência em combate."
},

{
id:"st0_phantom_rifle",
nome:"ST0 Phantom Rifle",
imagem:"assets/armas/rifles/ST0_Phantom_Rifle-HD.png",
categoria:"armas",
subcategoria:"rifles",
tipo:"Fuzil Experimental",
dano:"2d10+1",
alcance:"40/80/160",
cadencia:3,
perfuracao:4,
calibre:"6.8mm ST0",
capacidade:35,
tipoMunicao:"rifle",
peso:3.20,
preco:35000,
patente:"LENDARIO",
quantidade:1,
mods:{},
descricao:"Fuzil experimental exclusivo do Setor Fantasma, desenvolvido para missões críticas e eliminação de alvos de alta prioridade."
}

);
//#endregion
// =========================
// ESCOPETAS
// =========================
//#region ESCOPETAS
window.ST0_CATALOGO.armas.push(

{
id:"boito_reunida",
nome:"Boito Reunida",
imagem:"assets/armas/escopetas/Boito_Reunida-HD.png",
categoria:"armas",
subcategoria:"escopetas",
tipo:"Escopeta de Repetição",
dano:"1-3d6",
alcance:"8/16/32",
cadencia:1,
perfuracao:0,
calibre:"12 GA",
capacidade:5,
tipoMunicao:"cartuchos",
peso:3.20,
preco:1800,
patente:"NOVATO",
quantidade:1,
mods:{},
descricao:"Escopeta nacional simples, resistente e extremamente confiável para operações de curta distância."
},

{
id:"mossberg_500",
nome:"Mossberg 500",
imagem:"assets/armas/escopetas/Mossberg_500-HD.png",
categoria:"armas",
subcategoria:"escopetas",
tipo:"Escopeta de Repetição",
dano:"1-3d6",
alcance:"8/16/32",
cadencia:1,
perfuracao:0,
calibre:"12 GA",
capacidade:5,
tipoMunicao:"escopeta",
peso:3.30,
preco:2400,
patente:"NOVATO",
quantidade:1,
mods:{},
descricao:"Escopeta militar consagrada pela robustez e facilidade de manutenção."
},

{
id:"remington_870",
nome:"Remington 870",
imagem:"assets/armas/escopetas/Remington_870-HD.png",
categoria:"armas",
subcategoria:"escopetas",
tipo:"Escopeta de Combate",
dano:"1-3d6",
alcance:"10/20/40",
cadencia:1,
perfuracao:0,
calibre:"12 GA",
capacidade:6,
tipoMunicao:"escopeta",
peso:3.40,
preco:3800,
patente:"OPERATIVO",
quantidade:1,
mods:{},
descricao:"Uma das escopetas de combate mais utilizadas do mundo, equilibrando confiabilidade e desempenho."
},

{
id:"benelli_m3",
nome:"Benelli M3",
imagem:"assets/armas/escopetas/Benelli_M3-HD.png",
categoria:"armas",
subcategoria:"escopetas",
tipo:"Escopeta Híbrida",
dano:"1-3d6+1",
alcance:"10/20/40",
cadencia:1,
perfuracao:1,
calibre:"12 GA",
capacidade:7,
tipoMunicao:"escopeta",
peso:3.70,
preco:5200,
patente:"OPERATIVO",
quantidade:1,
mods:{},
descricao:"Escopeta híbrida que combina sistemas de repetição e semiautomático para máxima versatilidade."
},

{
id:"franchi_spas12",
nome:"Franchi SPAS-12",
imagem:"assets/armas/escopetas/Franchi_SPAS_12-HD.png",
categoria:"armas",
subcategoria:"escopetas",
tipo:"Escopeta Tática",
dano:"1-3d6+1",
alcance:"10/20/40",
cadencia:1,
perfuracao:1,
calibre:"12 GA",
capacidade:8,
tipoMunicao:"escopeta",
peso:4.40,
preco:6200,
patente:"OPERATIVO",
quantidade:1,
mods:{},
descricao:"Escopeta lendária projetada para operações militares e entrada em ambientes hostis."
},

{
id:"benelli_m4",
nome:"Benelli M4",
imagem:"assets/armas/escopetas/Benelli_M4-HD.png",
categoria:"armas",
subcategoria:"escopetas",
tipo:"Escopeta Semiautomática",
dano:"1-3d8",
alcance:"12/24/48",
cadencia:2,
perfuracao:1,
calibre:"12 GA",
capacidade:7,
tipoMunicao:"escopeta",
peso:3.80,
preco:9000,
patente:"VETERANO",
quantidade:1,
mods:{},
descricao:"Escopeta semiautomática adotada por diversas forças especiais devido à sua confiabilidade."
},

{
id:"saiga_12",
nome:"Saiga-12",
imagem:"assets/armas/escopetas/Saiga_12-HD.png",
categoria:"armas",
subcategoria:"escopetas",
tipo:"Escopeta Semiautomática",
dano:"1-3d8",
alcance:"12/24/48",
cadencia:2,
perfuracao:1,
calibre:"12 GA",
capacidade:10,
tipoMunicao:"escopeta",
peso:3.80,
preco:12000,
patente:"VETERANO",
quantidade:1,
mods:{},
descricao:"Escopeta baseada na plataforma AK, oferecendo alto volume de fogo e excelente confiabilidade."
},

{
id:"keltec_ksg",
nome:"Kel-Tec KSG",
imagem:"assets/armas/escopetas/Kel-Tec_KSG-HD.png",
categoria:"armas",
subcategoria:"escopetas",
tipo:"Escopeta Bullpup",
dano:"1-3d8",
alcance:"12/24/48",
cadencia:1,
perfuracao:1,
calibre:"12 GA",
capacidade:14,
tipoMunicao:"escopeta",
peso:4.20,
preco:14500,
patente:"ELITE",
quantidade:1,
mods:{},
descricao:"Escopeta bullpup extremamente compacta com enorme capacidade de munição."
},

{
id:"aa12",
nome:"AA-12",
imagem:"assets/armas/escopetas/AA_12-HD.png",
categoria:"armas",
subcategoria:"escopetas",
tipo:"Escopeta Automática",
dano:"1-3d10",
alcance:"12/24/48",
cadencia:3,
perfuracao:2,
calibre:"12 GA",
capacidade:20,
tipoMunicao:"escopeta",
peso:5.20,
preco:22000,
patente:"LENDARIO",
quantidade:1,
mods:{},
descricao:"Escopeta automática projetada para saturar áreas com enorme volume de fogo em combate aproximado."
},

{
id:"st0_breach",
nome:"ST0 Breach",
imagem:"assets/armas/escopetas/ST0_Breach-HD.png",
categoria:"armas",
subcategoria:"escopetas",
tipo:"Escopeta Experimental",
dano:"1-3d10+1",
alcance:"14/28/56",
cadencia:3,
perfuracao:3,
calibre:"12mm ST0",
capacidade:18,
tipoMunicao:"escopeta",
peso:4.50,
preco:35000,
patente:"LENDARIO",
quantidade:1,
mods:{},
descricao:"Escopeta experimental do Setor Fantasma desenvolvida para invasões, combate urbano pesado e operações de alto risco."
}

);

//#endregion
// =========================
// Pesadas
// =========================
//#region PESADAS
window.ST0_CATALOGO.armas.push(

{
id:"m249_saw",
nome:"FN M249 SAW",
imagem:"assets/armas/pesadas/M249-HD.png",
categoria:"armas",
subcategoria:"pesadas",
tipo:"Metralhadora",
dano:"2d8",
alcance:"40/80/160",
cadencia:4,
perfuracao:1,
calibre:"5.56x45mm",
capacidade:100,
tipoMunicao:"pesada",
peso:7.50,
preco:9000,
patente:"OPERATIVO",
quantidade:1,
mods:{},
descricao:"Metralhadora leve destinada ao apoio de esquadra, oferecendo fogo contínuo e excelente mobilidade para sua categoria."
},

{
id:"pkm",
nome:"PKM",
imagem:"assets/armas/pesadas/PKM-HD.png",
categoria:"armas",
subcategoria:"pesadas",
tipo:"Metralhadora",
dano:"2d10",
alcance:"48/96/192",
cadencia:4,
perfuracao:2,
calibre:"7.62x54R",
capacidade:100,
tipoMunicao:"pesada",
peso:7.50,
preco:14000,
patente:"VETERANO",
quantidade:1,
mods:{},
descricao:"Metralhadora de uso geral extremamente confiável, capaz de manter fogo pesado por longos períodos."
},

{
id:"mg5",
nome:"Heckler & Koch MG5",
imagem:"",
categoria:"armas",
subcategoria:"pesadas",
tipo:"Metralhadora",
dano:"2d10",
alcance:"50/100/200",
cadencia:4,
perfuracao:2,
calibre:"7.62x51mm",
capacidade:120,
tipoMunicao:"pesada",
peso:11.60,
preco:22000,
patente:"LENDARIO",
quantidade:1,
mods:{},
descricao:"Metralhadora moderna de alta precisão utilizada por forças especiais e equipes de apoio pesado."
},

{
id:"m134_minigun",
nome:"M134 Minigun",
imagem:"assets/armas/pesadas/Minigun-HD.png",
categoria:"armas",
subcategoria:"pesadas",
tipo:"Metralhadora",
dano:"2d12",
alcance:"48/96/192",
cadencia:6,
perfuracao:3,
calibre:"7.62x51mm",
capacidade:500,
tipoMunicao:"pesada",
peso:39.00,
preco:45000,
patente:"LENDARIO",
quantidade:1,
mods:{},
descricao:"Sistema rotativo de múltiplos canos capaz de despejar um enorme volume de fogo em poucos segundos."
},

{
id:"m320",
nome:"M320",
imagem:"assets/armas/pesadas/M320-HD.png",
categoria:"armas",
subcategoria:"pesadas",
tipo:"Lança-Granadas",
dano:"3d8",
alcance:"20/40/80",
cadencia:1,
perfuracao:2,
calibre:"40mm",
capacidade:1,
tipoMunicao:"granada",
peso:1.50,
preco:20000,
patente:"ELITE",
quantidade:1,
mods:{},
descricao:"Lança-granadas individual leve utilizado para apoio imediato e destruição de posições inimigas."
},

{
id:"milkor_mgl",
nome:"Milkor MGL",
imagem:"assets/armas/pesadas/Milkor_MGL-HD.png",
categoria:"armas",
subcategoria:"pesadas",
tipo:"Lança-Granadas",
dano:"3d8",
alcance:"20/40/80",
cadencia:2,
perfuracao:2,
calibre:"40mm",
capacidade:6,
tipoMunicao:"granada",
peso:5.30,
preco:32000,
patente:"LENDARIO",
quantidade:1,
mods:{},
descricao:"Lança-granadas rotativo de seis disparos capaz de saturar rapidamente uma área com explosivos."
},

{
id:"mk19_mod3",
nome:"Mk 19 Mod 3",
imagem:"",
categoria:"armas",
subcategoria:"pesadas",
tipo:"Lança-Granadas",
dano:"4d8",
alcance:"40/80/160",
cadencia:3,
perfuracao:3,
calibre:"40x53mm",
capacidade:32,
tipoMunicao:"granada",
peso:35.00,
preco:60000,
patente:"LENDARIO",
quantidade:1,
mods:{},
descricao:"Sistema automático de granadas utilizado para dominar grandes áreas com fogo explosivo contínuo."
},

{
id:"at4",
nome:"AT4",
imagem:"assets/armas/pesadas/AT4-HD.png",
categoria:"armas",
subcategoria:"pesadas",
tipo:"Lança-Foguete",
dano:"6d10",
alcance:"40/80/160",
cadencia:1,
perfuracao:8,
calibre:"84mm",
capacidade:1,
tipoMunicao:"foguete",
peso:6.70,
preco:40000,
patente:"LENDARIO",
quantidade:1,
mods:{},
descricao:"Sistema descartável de foguete desenvolvido para destruir veículos blindados e fortificações."
},

{
id:"fgm148_javelin",
nome:"FGM-148 Javelin",
imagem:"assets/armas/pesadas/Javelin-HD.png",
categoria:"armas",
subcategoria:"pesadas",
tipo:"Lança-Míssil",
dano:"8d10",
alcance:"80/160/320",
cadencia:1,
perfuracao:10,
calibre:"Míssil Guiado",
capacidade:1,
tipoMunicao:"missil",
peso:22.00,
preco:120000,
patente:"LENDARIO",
quantidade:1,
mods:{},
descricao:"Sistema portátil de mísseis guiados capaz de destruir blindados através de ataque superior."
},

{
id:"st0_titan",
nome:"ST0 Titan",
imagem:"assets/armas/pesadas/ST0_Titan-HD.png",
categoria:"armas",
subcategoria:"pesadas",
tipo:"Arma Experimental",
dano:"5d10",
alcance:"60/120/240",
cadencia:4,
perfuracao:6,
calibre:"15mm ST0",
capacidade:80,
tipoMunicao:"15mm ST0",
peso:18.00,
preco:0,
patente:"LENDARIO",
quantidade:1,
mods:{},
descricao:"Sistema experimental desenvolvido pelo Setor Fantasma para eliminar blindagens, fortificações e ameaças de grande porte."
}

);
//#endregion
// ==========================
// Precisão
// ==========================
//#region PRECISÃO
window.ST0_CATALOGO.armas.push(

{
id:"remington_700",
nome:"Remington 700",
imagem:"assets/armas/precisao/Remington_700-HD.png",
categoria:"armas",
subcategoria:"precisao",
tipo:"Rifle de Precisão",
dano:"2d8",
alcance:"60/120/240",
cadencia:1,
perfuracao:2,
calibre:".308 Winchester",
capacidade:5,
tipoMunicao:"precisao",
peso:3.90,
preco:6500,
patente:"OPERATIVO",
quantidade:1,
mods:{},
descricao:"Rifle de precisão clássico conhecido por sua confiabilidade e excelente agrupamento."
},

{
id:"svd_dragunov",
nome:"SVD Dragunov",
imagem:"assets/armas/precisao/SVD_Dragunov-HD.png",
categoria:"armas",
subcategoria:"precisao",
tipo:"Rifle de Precisão Semiautomático",
dano:"2d8+1",
alcance:"60/120/240",
cadencia:2,
perfuracao:2,
calibre:"7.62x54R",
capacidade:10,
tipoMunicao:"precisao",
peso:4.30,
preco:10000,
patente:"VETERANO",
quantidade:1,
mods:{},
descricao:"Rifle semiautomático destinado ao apoio de precisão em longas distâncias."
},

{
id:"m24",
nome:"M24 Sniper Weapon System",
imagem:"assets/armas/precisao/M24-HD.png",
categoria:"armas",
subcategoria:"precisao",
tipo:"Rifle de Precisão Militar",
dano:"2d10",
alcance:"72/144/288",
cadencia:1,
perfuracao:3,
calibre:"7.62x51mm",
capacidade:5,
tipoMunicao:"precisao",
peso:5.40,
preco:15000,
patente:"VETERANO",
quantidade:1,
mods:{},
descricao:"Rifle militar desenvolvido para operações de precisão de longo alcance."
},

{
id:"barrett_m82",
nome:"Barrett M82",
imagem:"assets/armas/precisao/Barrett_M82-HD.png",
categoria:"armas",
subcategoria:"precisao",
tipo:"Rifle Antimaterial",
dano:"2d12",
alcance:"100/200/400",
cadencia:1,
perfuracao:6,
calibre:"12.7x99mm",
capacidade:10,
tipoMunicao:"precisao",
peso:13.50,
preco:28000,
patente:"LENDARIO",
quantidade:1,
mods:{},
descricao:"Rifle antimaterial utilizado contra veículos leves, blindagens e equipamentos."
},

{
id:"accuracy_axmc",
nome:"Accuracy International AXMC",
imagem:"assets/armas/precisao/AXMC-HD.png",
categoria:"armas",
subcategoria:"precisao",
tipo:"Rifle Modular de Precisão",
dano:"2d10",
alcance:"96/192/384",
cadencia:1,
perfuracao:4,
calibre:".338 Lapua Magnum",
capacidade:10,
tipoMunicao:"precisao",
peso:6.50,
preco:24000,
patente:"ELITE",
quantidade:1,
mods:{},
descricao:"Rifle modular desenvolvido para missões de precisão extrema."
},

{
id:"cheytac_m200",
nome:"CheyTac M200 Intervention",
imagem:"assets/armas/precisao/M200-HD.png",
categoria:"armas",
subcategoria:"precisao",
tipo:"Rifle de Longo Alcance",
dano:"2d12",
alcance:"120/240/480",
cadencia:1,
perfuracao:5,
calibre:".408 CheyTac",
capacidade:7,
tipoMunicao:"precisao",
peso:12.30,
preco:35000,
patente:"LENDARIO",
quantidade:1,
mods:{},
descricao:"Rifle projetado para engajar alvos a distâncias extremas."
},

{
id:"compound_hoyt_pro",
nome:"Hoyt Compound Bow",
imagem:"assets/armas/precisao/Hoyt-HD.png",
categoria:"armas",
subcategoria:"precisao",
tipo:"Arco",
dano:"For+d6",
alcance:"12/24/48",
cadencia:1,
perfuracao:1,
calibre:"Flecha",
capacidade:1,
tipoMunicao:"arco",
peso:2.50,
preco:5500,
patente:"OPERATIVO",
quantidade:1,
mods:{},
descricao:"Arco composto utilizado em missões furtivas que exigem absoluto silêncio."
},

{
id:"crossbow_tactical",
nome:"Crossbow Tactical X",
imagem:"assets/armas/precisao/Crossbow-HD.png",
categoria:"armas",
subcategoria:"precisao",
tipo:"Besta",
dano:"2d8",
alcance:"18/36/72",
cadencia:1,
perfuracao:2,
calibre:"Virote",
capacidade:1,
tipoMunicao:"arco",
peso:3.20,
preco:8000,
patente:"VETERANO",
quantidade:1,
mods:{},
descricao:"Besta moderna desenvolvida para operações furtivas e eliminações discretas."
},

{
id:"st0_ghost_bow",
nome:"ST0 Ghost Bow",
imagem:"assets/armas/precisao/ST0_Ghost_Bow-HD.png",
categoria:"armas",
subcategoria:"precisao",
tipo:"Arco Experimental",
dano:"2d8",
alcance:"30/60/120",
cadencia:1,
perfuracao:3,
calibre:"Flecha ST0",
capacidade:1,
tipoMunicao:"arco",
peso:2.00,
preco:18000,
patente:"ELITE",
quantidade:1,
mods:{},
descricao:"Arco experimental do Setor Fantasma voltado para infiltração e eliminações silenciosas."
},

{
id:"st0_specter",
nome:"ST0 Specter",
imagem:"assets/armas/precisao/ST0_Specter-HD.png",
categoria:"armas",
subcategoria:"precisao",
tipo:"Sistema de Precisão Experimental",
dano:"2d12",
alcance:"150/300/600",
cadencia:1,
perfuracao:7,
calibre:"Calibre ST0",
capacidade:5,
tipoMunicao:"precisao",
peso:7.00,
preco:0,
patente:"LENDARIO",
quantidade:1,
mods:{},
descricao:"Sistema de precisão experimental reservado aos agentes mais experientes do Setor Fantasma."
}

);
//#endregion
// ==========================
// ARMAS BRANCAS (LETAIS)
// ==========================
window.ST0_CATALOGO.armas.push(

{
    id:"canivete",
    nome:"Canivete",
    categoria:"armas",
    subcategoria:"brancas",

    tipo:"Lâmina Curta",

    dano:"For+d4",
    alcance:"1/2/4",
    cadencia:0,
    perfuracao:0,

    calibre:"",
    capacidade:0,
    tipoMunicao:"",

    forcaMin:"d4",

    peso:0.50,
    preco:100,

    quantidade:1,
    mods:{},

    patente:"NOVATO",

    tracos:["Compacta"],

    descricao:"Canivete dobrável utilizado como ferramenta e arma de emergência."
},

{
    id:"faca",
    nome:"Faca",
    categoria:"armas",
    subcategoria:"brancas",

    tipo:"Faca",

    dano:"For+d4",
    alcance:"2/4/8",
    cadencia:0,
    perfuracao:0,

    calibre:"",
    capacidade:0,
    tipoMunicao:"",

    forcaMin:"d4",

    peso:0.30,
    preco:120,

    quantidade:1,
    mods:{},

    patente:"NOVATO",

    tracos:["Arremessável"],

    descricao:"Faca utilitária utilizada em combate e sobrevivência."
},

{
    id:"karambit",
    nome:"Karambit",
    categoria:"armas",
    subcategoria:"brancas",

    tipo:"Lâmina Curva",

    dano:"For+d4",
    alcance:"2/4/8",
    cadencia:0,
    perfuracao:1,

    calibre:"",
    capacidade:0,
    tipoMunicao:"",

    forcaMin:"d4",

    peso:0.25,
    preco:250,

    quantidade:1,
    mods:{},

    patente:"OPERATIVO",

    tracos:["Curva"],

    descricao:"Lâmina curva extremamente eficiente em combate aproximado."
},

{
    id:"baioneta",
    nome:"Baioneta",
    categoria:"armas",
    subcategoria:"brancas",

    tipo:"Baioneta",

    dano:"For+d6",
    alcance:"2/4/6",
    cadencia:0,
    perfuracao:1,

    calibre:"",
    capacidade:0,
    tipoMunicao:"",

    forcaMin:"d4",

    peso:0.40,
    preco:350,

    quantidade:1,
    mods:{},

    patente:"OPERATIVO",

    tracos:["Multiuso"],

    descricao:"Baioneta militar utilizada como faca ou acoplada a fuzis."
},

{
    id:"kukri",
    nome:"Kukri",
    categoria:"armas",
    subcategoria:"brancas",

    tipo:"Lâmina Pesada",

    dano:"For+d8",
    alcance:"1/2/3",
    cadencia:0,
    perfuracao:1,

    calibre:"",
    capacidade:0,
    tipoMunicao:"",

    forcaMin:"d4",

    peso:0.70,
    preco:600,

    quantidade:1,
    mods:{},

    patente:"VETERANO",

    tracos:["Brutal"],

    descricao:"Lâmina pesada voltada para golpes devastadores."
},

{
    id:"espada_curta",
    nome:"Espada Curta",
    categoria:"armas",
    subcategoria:"brancas",

    tipo:"Espada",

    dano:"For+d6",
    alcance:"1/2/3",
    cadencia:0,
    perfuracao:1,

    calibre:"",
    capacidade:0,
    tipoMunicao:"",

    forcaMin:"d6",

    peso:1.20,
    preco:900,

    quantidade:1,
    mods:{},

    patente:"VETERANO",

    tracos:["Equilibrada"],

    descricao:"Espada curta balanceada para combate próximo."
},

{
    id:"katana",
    nome:"Katana",
    categoria:"armas",
    subcategoria:"brancas",

    tipo:"Espada Longa",

    dano:"For+d10",
    alcance:"1/2/3",
    cadencia:0,
    perfuracao:1,

    calibre:"",
    capacidade:0,
    tipoMunicao:"",

    forcaMin:"d6",

    peso:1.10,
    preco:8000,

    quantidade:1,
    mods:{},

    patente:"LENDARIO",

    tracos:["Precisão"],

    descricao:"Katana moderna destinada aos melhores agentes."
},

{
    id:"tomahawk",
    nome:"Tomahawk",
    categoria:"armas",
    subcategoria:"brancas",

    tipo:"Machado",

    dano:"For+d6",
    alcance:"3/6/12",
    cadencia:0,
    perfuracao:0,

    calibre:"",
    capacidade:0,
    tipoMunicao:"",

    forcaMin:"d6",

    peso:0.80,
    preco:650,

    quantidade:1,
    mods:{},

    patente:"VETERANO",

    tracos:["Arremessável"],

    descricao:"Machado leve utilizado tanto em combate quanto em arremesso."
},

{
    id:"bastao_balistico",
    nome:"Bastão Balístico",
    categoria:"armas",
    subcategoria:"brancas",

    tipo:"Bastão Especial",

    dano:"For+d6/3d6",
    alcance:"1/2/3",
    cadencia:0,
    perfuracao:0,

    calibre:"12 GA",
    capacidade:1,
    tipoMunicao:"escopeta",

    forcaMin:"d6",

    peso:1.20,
    preco:1200,

    quantidade:1,
    mods:{},

    patente:"VETERANO",

    tracos:["Disparo"],

    descricao:"Bastão reforçado que dispara um cartucho de escopeta durante o impacto."
},

{
    id:"kusarigama",
    nome:"Kusarigama",
    categoria:"armas",
    subcategoria:"brancas",

    tipo:"Corrente e Foice",

    dano:"For+d8",
    alcance:"2/4/8",
    cadencia:0,
    perfuracao:1,

    calibre:"",
    capacidade:0,
    tipoMunicao:"",

    forcaMin:"d8",

    peso:2.10,
    preco:3500,

    quantidade:1,
    mods:{},

    patente:"ELITE",

    tracos:["Corrente"],

    descricao:"Arma composta por uma foice ligada a uma corrente metálica."
},

{
    id:"disco_arremesso",
    nome:"Disco de Arremesso",
    categoria:"armas",
    subcategoria:"brancas",

    tipo:"Disco",

    dano:"For+d6",
    alcance:"4/8/16",
    cadencia:0,
    perfuracao:1,

    calibre:"",
    capacidade:0,
    tipoMunicao:"",

    forcaMin:"d4",

    peso:0.40,
    preco:800,

    quantidade:1,
    mods:{},

    patente:"VETERANO",

    tracos:["Retorno"],

    descricao:"Disco metálico balanceado para arremessos precisos."
},

{
    id:"taco_metalico",
    nome:"Taco Metálico",
    categoria:"armas",
    subcategoria:"brancas",

    tipo:"Impacto",

    dano:"For+d8",
    alcance:"1/2/3",
    cadencia:0,
    perfuracao:0,

    calibre:"",
    capacidade:0,
    tipoMunicao:"",

    forcaMin:"d6",

    peso:1.40,
    preco:650,

    quantidade:1,
    mods:{},

    patente:"OPERATIVO",

    tracos:["Impacto"],

    descricao:"Taco metálico reforçado utilizado para combate corpo a corpo."
}

);
//#endregion
// ==========================
// ARMAS BRANCAS
// ==========================
window.ST0_CATALOGO.armas.push(
//#region ARMAS NÃO LETAIS

{
    id:"bastao_retratil",
    nome:"Bastão Retrátil",

    categoria:"armas",
    subcategoria:"brancas",

    tipo:"Bastão",

    dano:"For+d4",
    alcance:"1/2/3",
    cadencia:0,
    perfuracao:0,

    calibre:"",
    capacidade:0,
    tipoMunicao:"",

    forcaMin:"d4",

    peso:0.80,
    preco:250,

    quantidade:1,
    mods:{},

    patente:"NOVATO",

    tracos:["Não Letal"],

    descricao:"Bastão retrátil utilizado para contenção e defesa."
},

{
    id:"tonfa",
    nome:"Tonfa",

    categoria:"armas",
    subcategoria:"brancas",

    tipo:"Tonfa",

    dano:"For+d4",
    alcance:"1/2/3",
    cadencia:0,
    perfuracao:0,

    calibre:"",
    capacidade:0,
    tipoMunicao:"",

    forcaMin:"d4",

    peso:1.00,
    preco:450,

    quantidade:1,
    mods:{},

    patente:"NOVATO",

    tracos:["Defesa"],

    descricao:"Arma utilizada para bloqueios, imobilizações e contra-ataques."
},

{
    id:"bastao_eletrico",
    nome:"Bastão Elétrico",

    categoria:"armas",
    subcategoria:"brancas",

    tipo:"Bastão",

    dano:"For+d4",
    alcance:"1/2/3",
    cadencia:0,
    perfuracao:0,

    calibre:"",
    capacidade:0,
    tipoMunicao:"",

    forcaMin:"d4",

    peso:1.20,
    preco:700,

    quantidade:1,
    mods:{},

    patente:"OPERATIVO",

    tracos:["Choque"],

    descricao:"Bastão equipado com sistema elétrico incapacitante."
},

{
    id:"manopla",
    nome:"Manopla",

    categoria:"armas",
    subcategoria:"brancas",

    tipo:"Manopla",

    dano:"For+d4",
    alcance:"1/2/3",
    cadencia:0,
    perfuracao:0,

    calibre:"",
    capacidade:0,
    tipoMunicao:"",

    forcaMin:"d4",

    peso:0.60,
    preco:600,

    quantidade:1,
    mods:{},

    patente:"OPERATIVO",

    tracos:["Impacto"],

    descricao:"Manopla reforçada para combate corpo a corpo."
},

{
    id:"bumerangue",
    nome:"Bumerangue",

    categoria:"armas",
    subcategoria:"brancas",

    tipo:"Arremesso",

    dano:"For+d4",
    alcance:"3/6/12",
    cadencia:0,
    perfuracao:0,

    calibre:"",
    capacidade:0,
    tipoMunicao:"",

    forcaMin:"d4",

    peso:0.45,
    preco:650,

    quantidade:1,
    mods:{},

    patente:"OPERATIVO",

    tracos:["Retorno"],

    descricao:"Arma de arremesso utilizada para incapacitar alvos à distância."
},

{
    id:"corrente",
    nome:"Corrente",

    categoria:"armas",
    subcategoria:"brancas",

    tipo:"Corrente",

    dano:"For+d6",
    alcance:"2/4/6",
    cadencia:0,
    perfuracao:0,

    calibre:"",
    capacidade:0,
    tipoMunicao:"",

    forcaMin:"d6",

    peso:2.00,
    preco:750,

    quantidade:1,
    mods:{},

    patente:"VETERANO",

    tracos:["Imobilização"],

    descricao:"Corrente metálica utilizada para controlar e restringir movimentos."
},

{
    id:"nunchaku",
    nome:"Nunchaku",

    categoria:"armas",
    subcategoria:"brancas",

    tipo:"Nunchaku",

    dano:"For+d6",
    alcance:"1/2/3",
    cadencia:0,
    perfuracao:0,

    calibre:"",
    capacidade:0,
    tipoMunicao:"",

    forcaMin:"d6",

    peso:0.90,
    preco:850,

    quantidade:1,
    mods:{},

    patente:"VETERANO",

    tracos:["Ágil"],

    descricao:"Arma articulada voltada para golpes rápidos e imprevisíveis."
},

{
    id:"sai",
    nome:"Sai",

    categoria:"armas",
    subcategoria:"brancas",

    tipo:"Sai",

    dano:"For+d6",
    alcance:"1/2/3",
    cadencia:0,
    perfuracao:0,

    calibre:"",
    capacidade:0,
    tipoMunicao:"",

    forcaMin:"d6",

    peso:0.80,
    preco:900,

    quantidade:1,
    mods:{},

    patente:"VETERANO",

    tracos:["Desarme"],

    descricao:"Arma tradicional utilizada para bloquear, prender e desarmar oponente."
},

{
    id:"jitte",
    nome:"Jitte",

    categoria:"armas",
    subcategoria:"brancas",

    tipo:"Jitte",

    dano:"For+d6",
    alcance:"1/2/3",
    cadencia:0,
    perfuracao:0,

    calibre:"",
    capacidade:0,
    tipoMunicao:"",

    forcaMin:"d6",

    peso:0.90,
    preco:1300,

    quantidade:1,
    mods:{},

    patente:"ELITE",

    tracos:["Desarme"],

    descricao:"Bastão metálico utilizado para controlar e neutralizar armas brancas."
},

{
    id:"bastao_balistico",
    nome:"Bastão Balístico",

    categoria:"armas",
    subcategoria:"brancas",

    tipo:"Bastão Especial",

    dano:"For+d6/3d6",
    alcance:"1/2/3",
    cadencia:0,
    perfuracao:0,

    calibre:"12 GA",
    capacidade:1,
    tipoMunicao:"escopeta",

    forcaMin:"d6",

    peso:1.20,
    preco:1200,

    quantidade:1,
    mods:{},

    patente:"LENDARIO",

    tracos:["Disparo"],

    descricao:"Bastão reforçado capaz de disparar um cartucho calibre 12 durante o impacto."
}

//#endregion
);
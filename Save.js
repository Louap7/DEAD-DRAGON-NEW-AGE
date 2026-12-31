//==================================================
// ST0 • SAVE SYSTEM
// BLOCO 1 • BASE
//==================================================

console.log(
"SAVE.JS CARREGADO - VERSÃO CORRIGIDA"
);


//==================================================
// CHAVES
//==================================================

const ST0_SAVE_KEYS={

agente:"ST0_AGENTE",

patente:"ST0_PATENTE",

dossie:"ST0_DOSSIE",

equipamentos:"ST0_EQUIPAMENTOS",

animais:"ST0_ANIMAIS",

atributos:"ST0_ATRIBUTOS",

pericias:"ST0_PERICIAS",

vantagens:"ST0_VANTAGENS",

protocolos:"ST0_PROTOCOLOS",

mods:"ST0_MODS",

estado:"ST0_ESTADO"

};


function salvarPatente(){

    const patente =
        normalizarPatente(
            ST0.agente?.patente
        );


    localStorage.setItem(
        "ST0_PATENTE",
        patente
    );

}

function carregarPatente(){

    const salva =
        localStorage.getItem(
            "ST0_PATENTE"
        );


    if(!salva)
        return;


    ST0.agente ??= {};


    ST0.agente.patente =
        normalizarPatente(
            salva
        );

}
window.salvarPatente =
    salvarPatente;


window.carregarPatente =
    carregarPatente;

//==================================================
// SALVAR
//==================================================

function salvarSistemaST0(
chave,
dados
){

try{

if(!chave)
return false;


localStorage.setItem(
chave,
JSON.stringify(dados)
);


console.log(
"[ST0] Save:",
chave
);


return true;


}catch(e){

console.error(
"[ST0] Erro save:",
e
);

return false;

}

}


//==================================================
// CARREGAR
//==================================================

function carregarSistemaST0(
chave
){

try{

const save=
localStorage.getItem(
chave
);


if(!save)
return null;


return JSON.parse(
save
);


}catch(e){

console.error(
"[ST0] Erro load:",
e
);

return null;

}

}


//==================================================
// APAGAR
//==================================================

function apagarSaveST0(
chave
){

localStorage.removeItem(
chave
);

}


//==================================================
// EXPORT
//==================================================

window.ST0_SAVE_KEYS=
ST0_SAVE_KEYS;

window.salvarSistemaST0=
salvarSistemaST0;

window.carregarSistemaST0=
carregarSistemaST0;

window.apagarSaveST0=
apagarSaveST0;


console.log(
"[ST0] Save base pronto"
);

//==================================================
// ST0 • SAVE SYSTEM
// BLOCO 3 • SAVE COMPLETO
//==================================================


//==================================================
// CARREGAR TUDO
//==================================================



//==================================================
// SALVAR TUDO
//==================================================
function salvarTudoST0(){

    console.log(
        "===== ST0 SAVE COMPLETO ====="
    );


    salvarAgente?.();

    salvarPatente?.();

    salvarAtributos?.();

    salvarPericias?.();

    salvarEquipamentos?.();

    salvarAnimais?.();

    salvarProtocolos?.();

    salvarVantagens?.();

    salvarEstado?.();

    salvarDossie?.();

    salvarMods?.();

    console.log(
        "[ST0] Save completo finalizado."
    );


    return true;

}

//==================================================
// BOTÃO SALVAR FICHA
//==================================================

window.salvarFicha=function(){

    salvarTudoST0();

    alert("Ficha salva.");

};

//==================================================
// DIAGNÓSTICO
//==================================================

function diagnosticoSaveST0(){


console.log(
"===== ST0 DIAGNÓSTICO ====="
);



Object.entries(
ST0_SAVE_KEYS
)
.forEach(
([nome,chave])=>{


const dado =
localStorage.getItem(
chave
);



if(dado){


console.log(
"✅",
nome,
JSON.parse(dado)
);


}else{


console.warn(
"❌",
nome,
"sem save"
);


}


}
);



console.log(
"=========================="
);


}



//==================================================
// EXPORT
//==================================================





window.salvarTudoST0=
salvarTudoST0;


window.diagnosticoSaveST0=
diagnosticoSaveST0;



console.log(
"[ST0] Save completo pronto."
);
//==================================================
// ST0 • SAVE SYSTEM
// BLOCO 4 • INTEGRAÇÃO CORE
//==================================================

//==================================================
// ST0 • RESETAR FICHA COMPLETA
//==================================================

function resetarFicha(confirmar=true){

    if(confirmar){

        mostrarConfirmacao(

            "APAGAR FICHA",

            "Tem certeza que deseja apagar toda a ficha?",

            ()=>resetarFicha(false)

        );

        return;

    }

    // resto da função...



    //========================
    // LIMPA STORAGE
    //========================

    if(typeof ST0_SAVE_KEYS !== "undefined"){

        Object.values(ST0_SAVE_KEYS)
        .forEach(chave=>{

            localStorage.removeItem(chave);

        });

    }

    localStorage.removeItem("ST0_SAVE");

    //========================
    // RESET OBJETO
    //========================

    ST0 = {

        agente:{},
        
dossie:{},

        atributos:{},

        pericias:{},

        criacao:{},

        equipamentos:{},

        animais:{},

        efeitos:{},

        bonus:{},

        loja:{}

    };

    window.ST0 = ST0;

    //========================
    // AGENTE
    //========================

    ST0.agente.patente = "novato";

    //========================
    // ATRIBUTOS
    //========================

   
    //========================
    // PERÍCIAS
    //========================

    Object.keys(PERICIAS_BASE)
    .forEach(chave=>{

        ST0.pericias[chave] =
            PERICIAS_BASE[chave];

    });

    //========================
    // CRIAÇÃO
    //========================

    const dados =
        getDadosPatente("novato");

    ST0.criacao = {

        totalAtributos:dados.atributos,
        pontosAtributo:dados.atributos,

        totalPericias:dados.pericias,
        pontosPericia:dados.pericias,

        totalVantagens:dados.vantagens,
        vantagens:dados.vantagens,

        vantagensCompradas:{},

        focos:0,

        pp:dados.pp

    };

    //========================
    // EQUIPAMENTOS
    //========================

    ST0.equipamentos = {

        itens:[],

        animais:[],

        creditos:dados.credito ?? 1000,

        pesoAtual:0

    };

    //========================
    // EFEITOS
    //========================

    ST0.efeitos = {};

    ST0.bonus = {};

    //========================
    // REINICIALIZA TUDO
    //========================

    initPatente?.();


    iniciarPericias?.();

    initVantagens?.();

    initEquipamentos?.();

    initAnimais?.();


    aplicarEfeitosVantagens?.();

    sincronizarRecursosPatente?.();
iniciarPericias();
renderPericias?.();
    //========================
    // RENDER
    //========================


    renderPericias?.();

    renderVantagens?.();

    renderEquipamentos?.();

    renderAnimais?.();

    atualizarPainelPatente?.();

    atualizarPainelAtributos?.();

    atualizarPainelPericias?.();

    atualizarPainelVantagens?.();

    
    console.log("[ST0] Ficha resetada.");

    console.log("Equipamentos:", ST0.equipamentos);

console.log("Storage equipamentos:",
localStorage.getItem(ST0_SAVE_KEYS.equipamentos));

setTimeout(()=>{

    location.reload();

},500);
}

window.resetarFicha = resetarFicha;
//==================================================
// PATCH DE INICIALIZAÇÃO
//==================================================

function iniciarSaveST0(){

console.log(
"[ST0] Inicializando Save System"
);


garantirST0();


carregarTudoST0?.();


garantirAgente();


ST0.agente.patente =
normalizarPatente(
    ST0.agente.patente
);



if(typeof initPatente==="function"){
    initPatente();
}


if(typeof sincronizarRecursosPatente==="function"){
    sincronizarRecursosPatente();
}


atualizarAgente?.();

atualizarPainelAgente?.();

atualizarPainelPatente?.();


console.log(
"[ST0] Save System iniciado.",
ST0.agente.patente
);

}



//==================================================
// AUTOSAVE
//==================================================

function ativarAutoSaveST0(){


setInterval(()=>{


if(typeof salvarTudoST0==="function"){

salvarTudoST0();

}


},60000);



console.log(
"[ST0] AutoSave ativo."
);


}



//==================================================
// EXPORT
//==================================================


window.iniciarSaveST0=
iniciarSaveST0;


window.ativarAutoSaveST0=
ativarAutoSaveST0;



console.log(
"[ST0] Integração Core pronta."
);

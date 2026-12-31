console.log("ESTADOS.JS INICIADO");

//========================
// GARANTIR ESTADO
//========================

window.ST0 ??= {};

ST0.estado ??={

    rastro:0,

    silencio:10,

    pressao:0,

    apararMod:0,

    resistenciaMod:0,

    ferimentos:0,

    fadiga:0,

    bennies:3,

    maxBennies:3,

    movimentoBase:6,

    movimentoMod:0,

    corridaBase:6,

    corridaMod:0,

    abalado:false,

    vulneravel:false,

    caido:false,

    cobertura:false,

    desarmado:false,

    incapacitado:false

};
window.garantirEstado=function(){

    window.ST0 ??= {};

    ST0.estado ??= {};

    Object.assign(ST0.estado,{

        maxFerimentos:
            ST0.estado.maxFerimentos ?? 3,

        ferimentos:
            ST0.estado.ferimentos ?? 0,

        incapacitado:
            ST0.estado.incapacitado ?? false,

        fadiga:
            ST0.estado.fadiga ?? 0,

        maxFadiga:
            ST0.estado.maxFadiga ?? 2,

        bennies:
            ST0.estado.bennies ?? 3,

        maxBennies:
            ST0.estado.maxBennies ?? 3,

        bonusBennies:
            ST0.estado.bonusBennies ?? 0,

        apararMod:
            ST0.estado.apararMod ?? 0,

        resistenciaMod:
            ST0.estado.resistenciaMod ?? 0,

        movimentoBase:
            ST0.estado.movimentoBase
            ?? ST0.estado.velocidadeBase
            ?? 6,

        movimentoMod:
            ST0.estado.movimentoMod
            ?? ST0.estado.velocidadeMod
            ?? 0,

        corridaBase:
            ST0.estado.corridaBase ?? 6,

        corridaMod:
            ST0.estado.corridaMod ?? 0,

        abalado:
            ST0.estado.abalado ?? false,

        vulneravel:
            ST0.estado.vulneravel ?? false,

        caido:
            ST0.estado.caido ?? false,

        cobertura:
            ST0.estado.cobertura ?? false,

        desarmado:
            ST0.estado.desarmado ?? false

    });

};
//========================
// SALVAR
//========================

window.salvarEstado = function(){

    garantirEstado();

    localStorage.setItem(

        "ST0_ESTADO",

        JSON.stringify(ST0.estado)

    );

};

//========================
// CARREGAR
//========================

window.carregarEstado = function(){

    garantirEstado();

    const save =
        localStorage.getItem(
            "ST0_ESTADO"
        );

    if(save){

        try{

            Object.assign(

                ST0.estado,

                JSON.parse(save)

            );

        }
        catch(e){

            console.error(e);

        }

    }

    garantirEstado();

    return ST0.estado;

};

console.log("ESTADOS BLOCO 1 OK");
//========================
// FERIMENTOS
//========================
/*==================================================
SONS DE FERIMENTO
==================================================*/

ST0_AUDIO.status={

    batimento_nivel2:{

        arquivo:
            "assets/audio/status/heartbeat_slow.mp3",

        volume:
            0.40

    },


    batimento_nivel3:{

        arquivo:
            "assets/audio/status/heartbeat_fast.mp3",

        volume:
            0.60

    }

};





/*==================================================
REGISTRAR SOM STATUS
==================================================*/

function registrarSomStatus(
    id
){

    const dados =
        ST0_AUDIO.status[id];


    if(!dados)
        return;



    const audio =
        new Audio(
            dados.arquivo
        );


    audio.preload="auto";


    ST0_AUDIO.sons[id]={

        audio:audio,

        volume:dados.volume

    };

}





/*==================================================
REGISTRO DOS SONS
==================================================*/

registrarSomStatus(
    "batimento_nivel2"
);


registrarSomStatus(
    "batimento_nivel3"
);





/*==================================================
CONTROLE BATIMENTO
==================================================*/

ST0_AUDIO.batimentoFerimento=null;





/*==================================================
TOCAR BATIMENTO
==================================================*/

function tocarBatimentoFerimento(
    nivel
){

    let id=null;



    if(
        nivel===2
    ){

        id=
            "batimento_nivel2";

    }



    if(
        nivel>=3
    ){

        id=
            "batimento_nivel3";

    }



    if(!id)
        return;



    if(
        ST0_AUDIO.batimentoFerimento
    ){

        if(
            ST0_AUDIO.batimentoFerimento.id===id
        )
            return;



        ST0_AUDIO.batimentoFerimento.audio.pause();

        ST0_AUDIO.batimentoFerimento.audio.currentTime=0;

    }



    const registro =
        ST0_AUDIO.sons[id];


    if(!registro)
        return;



    const audio =
        registro.audio;



    audio.loop=true;

    audio.currentTime=0;

    audio.volume=
        registro.volume;



    ST0_AUDIO.batimentoFerimento={

        id:id,

        audio:audio

    };



    audio.play()
    .catch(()=>{});

}





/*==================================================
PARAR BATIMENTO
==================================================*/

function pararBatimentoFerimento(){

    if(
        !ST0_AUDIO.batimentoFerimento
    )
        return;



    const audio =
        ST0_AUDIO.batimentoFerimento.audio;



    audio.pause();

    audio.currentTime=0;



    ST0_AUDIO.batimentoFerimento=null;

}





/*==================================================
ATUALIZAR SOM DE FERIMENTO
==================================================*/

function atualizarSomFerimento(){

    const nivel =
        ST0.estado.ferimentos;



    if(
        nivel<2
    ){

        pararBatimentoFerimento();

        return;

    }



    tocarBatimentoFerimento(
        nivel
    );

}





/*==================================================
ALTERAR FERIMENTOS
==================================================*/

window.alterarFerimentos=function(valor){

    garantirEstado();



    ST0.estado.ferimentos+=valor;



    ST0.estado.ferimentos=Math.max(
        0,
        Math.min(
            ST0.estado.ferimentos,
            ST0.estado.maxFerimentos+1
        )
    );



    //==================================================
    // INCAPACITADO
    //==================================================

    ST0.estado.incapacitado=
        ST0.estado.ferimentos>
        ST0.estado.maxFerimentos;



    //==================================================
    // SOM DE FERIMENTO
    //==================================================

    atualizarSomFerimento();



    //==================================================
    // RECÁLCULOS
    //==================================================

    recalcularSistemaCompleto?.();

    atualizarEstado?.();

    renderCondicoes?.();

    salvarEstado?.();

};
//========================
// FADIGA
//========================

//========================
// BENNIES
//========================

window.alterarBennies = function(valor){

    garantirEstado();

    const limite =

        ST0.estado.maxBennies +

        ST0.estado.bonusBennies;

    ST0.estado.bennies += valor;

    if(ST0.estado.bennies < 0)
        ST0.estado.bennies = 0;

    if(ST0.estado.bennies > limite)
        ST0.estado.bennies = limite;

    atualizarEstado?.();

    salvarEstado();

};

console.log("ESTADOS BLOCO 2 OK");
//========================
// CONDIÇÕES
//========================

window.alternarCondicao = function(nome){

    garantirEstado();

    ST0.estado[nome] =
        !ST0.estado[nome];

    atualizarEstado?.();

    salvarEstado();

};


//========================
// ABALADO
//========================

window.alternarAbalado = function(){

    alternarCondicao(
        "abalado"
    );

};


//========================
// VULNERÁVEL
//========================

window.alternarVulneravel = function(){

    alternarCondicao(
        "vulneravel"
    );

};


//========================
// CAÍDO
//========================

window.alternarCaido = function(){

    alternarCondicao(
        "caido"
    );

};


//========================
// COBERTURA
//========================

window.alternarCobertura = function(){

    alternarCondicao(
        "cobertura"
    );

};


//========================
// DESARMADO
//========================

window.alternarDesarmado = function(){

    alternarCondicao(
        "desarmado"
    );

};

console.log("ESTADOS BLOCO 3 OK");
//========================
// CALCULAR APARAR
//========================
//==================================================
// PERÍCIA FINAL
//==================================================

window.getPericiaFinal = function(nome){

    const base =
        ST0.pericias?.[nome] ?? 4;

    const bonus =
        ST0.efeitos?.final
        ?.pericias?.[nome] ?? 0;

    // Cada especialização aumenta um dado:
    // d4>d6>d8>d10>d12

    return Math.min(
        12,
        base + (bonus * 2)
    );

};
//==================================================
// BÔNUS DA ARMADURA EQUIPADA (ITEM + MODS)
//==================================================

window.obterBonusArmadura=function(chave){

    const uid=
        ST0.equipamentos?.equipados?.armadura;

    const armadura=
        ST0.equipamentos?.itens?.find(
            item=>item.uid===uid
        );

    if(!armadura)
        return 0;

    let total=
        Number(armadura[chave] ?? 0);

    Object.values(armadura.mods ?? {}).forEach(id=>{

        const mod=
            window.ST0_CATALOGO?.mods_armaduras?.find(
                m=>m.id===id
            );

        total+=Number(mod?.bonus?.[chave] ?? 0);

    });

    return total;

};

//==================================================
// CALCULAR APARAR
//==================================================

window.calcularAparar=function(){

    const luta=
        obterNivelPericia("luta");

    const base=
        Math.floor(
            2+(luta/2)
        );

    const bonusCombate=
        obterBonus("combate","aparar")+
        obterBonus("combate","defesa")+
        obterBonus("combate","defesa_luta");

    const bonusEstado=
        Number(
            ST0.estado?.apararMod ?? 0
        );

    const bonusProtocolo=
        obterBonusProtocolo(
            "bonusAparar"
        );

    const bonusArmadura=
        obterBonusArmadura("bonusAparar");

    const bonusModificacao=
        obterBonusModificacao("bonusAparar");

    const total=
        base+
        bonusCombate+
        bonusEstado+
        bonusArmadura+
        bonusProtocolo+
        bonusModificacao;

    return{

        luta,

        base,

        combate:
            bonusCombate,

        armadura:
            bonusArmadura,

        protocolo:
            bonusProtocolo,

        modificacoes:
            bonusModificacao,

        bonus:
            bonusEstado,

        total

    };

};



//==================================================
// CALCULAR RESISTÊNCIA
//==================================================
window.calcularResistencia=function(){

    const vigor=
    obterNivelAtributo("vigor");

    const base=
    Math.floor(
        2+(vigor/2)
    );

    const bonusProtocolo=
    obterBonusProtocolo(
        "bonusResistencia"
    );

    const bonusModificacao=
    obterBonusModificacao(
        "bonusResistencia"
    );

    const bonusEstado=
    Number(
        ST0.estado?.resistenciaMod ?? 0
    );

    const bonusArmadura=
    obterBonusArmadura(
        "bonusResistencia"
    );

    const bonusVantagens=
    obterBonus("sobrevivencia","resistencia")+
    obterBonus("sobrevivencia","resistencia_dano");

    const total=

    base+

    bonusArmadura+

    bonusVantagens+

    bonusProtocolo+

    bonusModificacao+

    bonusEstado;

    return{

        vigor,

        base,

        armadura:
        bonusArmadura,

        vantagens:
        bonusVantagens,

        protocolo:
        bonusProtocolo,

        modificacoes:
        bonusModificacao,

        bonus:
        bonusEstado,

        total

    };

};
//========================
// VELOCIDADE
//========================

window.calcularVelocidade=function(){

    garantirEstado();

    const base=
    ST0.estado.movimentoBase ?? 6;

    const bonus=
    obterBonusProtocolo(
        "bonusMovimento"
    );

    const bonusModificacao=
    obterBonusModificacao(
        "bonusMovimento"
    );

    const armadura=
    obterBonusArmadura(
        "bonusMovimento"
    );

    const mod=
    ST0.estado.movimentoMod ?? 0;

    return{

        base,

        bonus,

        modificacoes:
        bonusModificacao,

        estado:mod,

        total:

        base+

        bonus+

        bonusModificacao+

        armadura+

        mod

    };

};
//========================
// CORRIDA
//========================
const DADOS_CORRIDA=[4,6,8,10,12];

function aplicarBonusCorrida(base,bonus){

    let indice=
        DADOS_CORRIDA.indexOf(base);

    if(indice<0)
        indice=1;

    indice+=bonus;

    indice=Math.max(
        0,
        Math.min(
            indice,
            DADOS_CORRIDA.length-1
        )
    );

    return DADOS_CORRIDA[indice];

}

window.calcularCorrida=function(){

    garantirEstado();

    const base=
        ST0.estado.corridaBase ?? 6;

    const bonus=
        obterBonusProtocolo(
            "bonusCorrida"
        );

    const mod=
        ST0.estado.corridaMod ?? 0;

    const dado=
        aplicarBonusCorrida(
            base,
            bonus+mod
        );

    return{

        base,

        bonus,

        estado:mod,

        dado,

        texto:"D"+dado

    };

};

console.log("ESTADOS BLOCO 4 OK");

//========================
// ATUALIZAR HUD
//========================

//==================================================
// ATUALIZA HUD
//==================================================

const set=(id,valor)=>{

    const el=document.getElementById(id);

    if(el) el.textContent=valor;

};

window.atualizarEstado=function(){

    garantirEstado();

    const estado=ST0.estado;

    //==================================================
    // APARAR
    //==================================================

    const aparar=calcularAparar();

    set("apararValor",aparar.total);

    set("apararBase",aparar.base);

    set(
        "apararBonus",
        "+"+(aparar.total-aparar.base)
    );

    //==================================================
    // RESISTÊNCIA
    //==================================================

    const resistencia=calcularResistencia();

    set("resistenciaValor",resistencia.total);

    set("resistenciaBase",resistencia.base);

    set(
        "resistenciaBonus",
        "+"+(resistencia.total-resistencia.base)
    );

    //==================================================
    // FERIMENTOS
    //==================================================

    set(
        "ferimentosValor",
        estado.ferimentos
    );

    set(
        "maxFerimentosValor",
        estado.maxFerimentos
    );

    set(
        "penalidadeFerimentos",
        estado.ferimentos>0
            ? "-"+estado.ferimentos
            : "0"
    );

    renderFerimentos();

    const incap=
        document.getElementById(
            "incapacitadoStatus"
        );

    if(incap){

        incap.classList.toggle(
            "ativo",
            estado.incapacitado
        );

        incap.textContent=
            estado.incapacitado
                ? "⚠ INCAPACITADO"
                : "";

    }

    //==================================================
    // FADIGA
    //==================================================

    renderFadiga();

    //==================================================
    // BENNIES
    //==================================================

    renderBennies();

    //==================================================
    // VELOCIDADE
    //==================================================

  const velocidade=
    calcularVelocidade();

set(
    "velocidadeValor",
    velocidade.total
);
    //==================================================
    // CORRIDA
    //==================================================
const corrida=
    calcularCorrida();

set(
    "corridaValor",
    corrida.texto
);

    //==================================================
    // CONDIÇÕES
    //==================================================

    renderCondicoes();

    console.log(
        "[ST0] HUD atualizado",
        estado
    );

};
//==================================================
// RENDER FERIMENTOS
//==================================================

function renderFerimentos(){

    const estado=ST0.estado;

    const display=document.getElementById("ferimentosDisplay");

    if(!display) return;

    display.innerHTML="";

    const ativos=Math.min(
        estado.ferimentos,
        estado.maxFerimentos
    );

    for(let i=0;i<estado.maxFerimentos;i++){

        const slot=document.createElement("div");

        slot.className=`ferimento-slot${i<ativos?" ativo":""}`;

        display.appendChild(slot);

    }

}

//==================================================
// RENDER BENNIES
//==================================================

function renderBennies(){

    const estado=ST0.estado;

    const display=document.getElementById("benniesDisplay");

    if(!display) return;

    display.innerHTML="";

    const limite=

        estado.maxBennies+

        estado.bonusBennies;

    for(let i=0;i<limite;i++){

        const chip=document.createElement("div");

        chip.className=`bennie-chip${i<estado.bennies?" ativo":""}`;

        display.appendChild(chip);

    }

}

//==================================================
// FADIGA
//==================================================

function renderFadiga(){

    const{
        fadiga,
        maxFadiga
    }=ST0.estado;

    const valor=document.getElementById("fadigaValor");

    if(valor)
        valor.textContent=`${fadiga}/${maxFadiga}`;

    const limite=document.getElementById("maxFadigaValor");

    if(limite)
        limite.textContent=maxFadiga;

    const display=document.getElementById("fadigaDisplay");

    if(!display) return;

    if(display.childElementCount!==maxFadiga){

        display.innerHTML="";

        for(let i=0;i<maxFadiga;i++){

            const slot=document.createElement("div");

            slot.className="fadiga-slot";

            display.appendChild(slot);

        }

    }

    [...display.children].forEach((slot,i)=>{

        slot.classList.toggle(
            "ativo",
            i<fadiga
        );

    });

}

window.alterarFadiga=function(valor){

    garantirEstado();

    const estado=ST0.estado;

    estado.maxFadiga ??= 2;

    estado.fadiga=Math.max(
        0,
        Math.min(
            estado.fadiga+valor,
            estado.maxFadiga
        )
    );

    renderFadiga();

    atualizarEstado?.();

    salvarEstado();

};
//==================================================
// RENDER CONDIÇÕES
//==================================================
function renderCondicoes(){

    const estado=ST0.estado;

    [

        ["btnAbalado","abalado"],

        ["btnVulneravel","vulneravel"],

        ["btnCaido","caido"],

        ["btnCobertura","cobertura"],

        ["btnDesarmado","desarmado"]

    ].forEach(([id,chave])=>{

        const btn=document.getElementById(id);

        if(!btn)
            return;

        const ativo=!!estado[chave];

        //==================================================
        // BOTÃO
        //==================================================

        btn.classList.toggle(
            "ativo",
            ativo
        );

        //==================================================
        // LED
        //==================================================

        const led=btn.querySelector(".condicao-led");

        if(led){

            led.classList.toggle(
                "ativo",
                ativo
            );

        }

        //==================================================
        // TEXTO
        //==================================================

        const span=btn.querySelector("span");

        if(span){

            span.textContent=
                ativo
                ? "SIM"
                : "NÃO";

        }

    });

}

console.log("ESTADOS BLOCO 5 OK");
//========================
// INICIALIZAÇÃO
//========================

window.inicializarEstado = function(){

    garantirEstado();

    carregarEstado();

    atualizarEstado();

};


//========================
// AUTO INICIALIZAÇÃO
//========================

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        inicializarEstado();

    }

);

console.log("ESTADOS BLOCO 6 OK");
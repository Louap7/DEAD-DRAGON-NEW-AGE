//==================================================
// ST0 • CORE
// BLOCO 1 • ESTADO GLOBAL
//==================================================
const { ipcRenderer } = require("electron");


document.addEventListener("DOMContentLoaded", ()=>{


    const minimizar = document.getElementById(
        "minimizarJanela"
    );


    const maximizar = document.getElementById(
        "maximizarJanela"
    );


    const fechar = document.getElementById(
        "fecharJanela"
    );



    if(minimizar){

        minimizar.onclick = ()=>{

            ipcRenderer.send(
                "janela-minimizar"
            );

        };

    }



    if(maximizar){

        maximizar.onclick = ()=>{

            ipcRenderer.send(
                "janela-maximizar"
            );

        };

    }



    if(fechar){

        fechar.onclick = ()=>{

            ipcRenderer.send(
                "janela-fechar"
            );

        };

    }


});
window.ST0 ??={};


//==================================================
// AGENTE
//==================================================

//==================================================
// AGENTE
//==================================================

ST0.agente ??={

    nome:"",
    codinome:"",
    patente:"novato",

    setor:"Setor 1",

    funcao:"assalto",
    especializacao:"",

    origem:"humano",

    arquetipo:"",

    observacoes:"",
    anotacoes:"",
    foto:""

};

//==================================================
// CRIAÇÃO
//==================================================

ST0.criacao ??={

    pontosAtributo:5,

    pontosPericia:12,

    pontosVantagem:2,

    vantagensCompradas:{},

    complicacoes:[],

      confirmada:false
};

//==================================================
// ATRIBUTOS
//==================================================

ST0.atributos ??={

    agilidade:4,

    inteligencia:4,

    espirito:4,

    forca:4,

    vigor:4

};

//==================================================
// PERÍCIAS
//==================================================

ST0.pericias ??={

    atletismo:4,
    luta:4,
    pontaria:4,
    furtividade:4,

    conducao:4,
    pilotagem:4,

    conhecimento:4,
    ciencia:4,
    eletronica:4,
    engenharia:4,
    hacking:4,
    investigacao:4,
    medicina:4,
    operacoes:4,
    percepcao:4,
    reparos:4,
    suprimentos:4,

    lideranca:4,
    intimidacao:4,
    persuasao:4,
    provocar:4

};

//==================================================
// EFEITOS
//==================================================

ST0.efeitos ??={

    origem:{},

    funcao:{},

    especializacao:{},

    vantagens:{},

    protocolos:{},

    equipamentos:{},

    companheiros:{},

    condicoes:{},

    final:{}

};

//==================================================
// ESTADO OPERACIONAL
//==================================================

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


//==================================================
// EQUIPAMENTOS
//==================================================
ST0.equipamentos ??={

    tela:"inventario",

    itens:[],

    equipados:{


        armaPrimaria:null,

        armaSecundaria:null,

        armadura:null,

        gadgets:[],

        consumiveis:[]

    },


    creditos:1000,


    pesoAtual:0,

    pesoMax:20,


    banco:{


        limite:10000,

        divida:0,

        entrada:0,

        saida:0,

        historico:[]

    }

};

//==================================================
// ANIMAIS / COMPANHEIROS
//==================================================

ST0.animais ??={

    companheiros:[],

    ativo:null,

    selecionado:null,

    limite:30,

    treinamentos:[]

};


function garantirSistemaModificacoes(){


    ST0.modificacoes ??= {};


    ST0.modificacoes.instaladas ??= {};


    ST0.modificacoes.instaladas.neural ??= null;

    ST0.modificacoes.instaladas.optico ??= null;

    ST0.modificacoes.instaladas.bracoDireito ??= null;

    ST0.modificacoes.instaladas.bracoEsquerdo ??= null;

    ST0.modificacoes.instaladas.torso ??= null;

    ST0.modificacoes.instaladas.pernaDireita ??= null;

    ST0.modificacoes.instaladas.pernaEsquerda ??= null;


    ST0.modificacoes.slotSelecionado ??= null;


    ST0.modificacoes.selecionada ??= null;


    ST0.modificacoes.limiteAtual ??= 0;


    ST0.modificacoes.limiteMaximo ??= 10;


}

//==================================================
// VANTAGENS
//==================================================

ST0.vantagens ??={

    compradas:[],

    bonusAparar:0

};


//==================================================
// PROTOCOLOS
//==================================================

ST0.protocolos ??={

    comprados:[],

    ativos:[],


    pp:10,

    foco:0,

    focoAtual:0,

    focoMax:0

};
ST0.equipamentos.carregadores={

    pistolas:[],

    smgs:[],

    rifles:[],

    escopetas:[],

    dmrs:[],

    snipers:[],

    metralhadoras:[]

};

//==================================================
// SISTEMAS EXTRAS
//==================================================

ST0.sistemas ??={};


//==================================================
// STATUS CORE
//==================================================

ST0._iniciado=false;


console.log(
"[ST0] Estrutura base carregada"
);
//==================================================
// ST0 • CORE
// BLOCO 2 • AUXILIARES E SISTEMAS BASE
//==================================================


//==================================================
// GARANTIR BANCO
//==================================================

function garantirBanco(){

    ST0.equipamentos ??={};

    ST0.equipamentos.creditos ??=1000;

    ST0.equipamentos.banco ??={

        limite:10000,

        divida:0,

        entrada:0,

        saida:0,

        historico:[]

    };

}


window.garantirBanco =
garantirBanco;



//==================================================
// GARANTIR PROTOCOLOS
//==================================================

function garantirProtocolos(){

    ST0.protocolos ??={};

    ST0.protocolos.comprados ??=[];

    ST0.protocolos.ativos ??=[];

    ST0.protocolos.pp ??=10;

    ST0.protocolos.foco ??=0;

    ST0.protocolos.focoAtual ??=0;

    ST0.protocolos.focoMax ??=0;

}


window.garantirProtocolos =
garantirProtocolos;



//==================================================
// GARANTIR ESTRUTURA
//==================================================

function garantirST0(){

    ST0.agente ??={};

    ST0.criacao ??={};

    ST0.estado ??={};

    ST0.equipamentos ??={};

    ST0.animais ??={};

    ST0.vantagens ??={};

    ST0.protocolos ??={};


    garantirBanco();

    garantirProtocolos();

}


window.garantirST0 =
garantirST0;



//==================================================
// CARGA
//==================================================

function calcularCargaAtual(){

    let peso=0;


    const itens =
    ST0.equipamentos?.itens ?? [];



    itens.forEach(item=>{


        peso +=
        (item.peso ?? 0)
        *
        (item.quantidade ?? 1);


    });



    return peso;

}


window.calcularCargaAtual =
calcularCargaAtual;



//==================================================
// PESO
//==================================================

function atualizarPeso(){

    garantirST0();


    ST0.equipamentos.pesoAtual =
    calcularCargaAtual();


    atualizarPesoUI?.();

}


window.atualizarPeso =
atualizarPeso;



function checkPeso(item){

    garantirST0();


    const atual =
    ST0.equipamentos.pesoAtual ?? 0;


    const max =
    ST0.equipamentos.pesoMax ?? 20;



    const peso =

    (item.peso ?? 0)
    *
    (item.quantidade ?? 1);



    return atual + peso <= max;

}


window.checkPeso =
checkPeso;



//==================================================
// MOVIMENTO
//==================================================

//==================================================
// MOVIMENTAÇÃO
//==================================================

window.calcularMovimentacao=function(){

    garantirEstado();

    const base=
        ST0.estado.movimentoBase ?? 6;

    //==================================
    // EFEITOS
    //==================================

    const bonus=
        obterBonus(
            "movimento",
            "valor"
        );

    //==================================
    // ESTADO
    //==================================

    const bonusEstado=
        ST0.estado.movimentoMod ?? 0;

    //==================================
    // MULTIPLICADOR
    //==================================

    const multiplicador=
        obterBonus(
            "movimento",
            "multiplicador"
        ) || 1;

    const total=
        (base+bonus+bonusEstado)
        *multiplicador;

    return{

        base,

        bonus,

        estado:bonusEstado,

        multiplicador,

        total

    };

};

window.calcularVelocidade=
window.calcularMovimentacao;

//==================================================
// CORRIDA
//==================================================

window.calcularCorrida=function(){

    garantirEstado();

    const base=
        ST0.estado.corridaBase ?? 6;

    //==================================
    // EFEITOS
    //==================================

    const bonus=
        obterBonus(
            "corrida",
            "dado"
        );

    //==================================
    // ESTADO
    //==================================

    const bonusEstado=
        ST0.estado.corridaMod ?? 0;

    const dado=
        Math.max(
            4,
            base+
            bonus+
            bonusEstado
        );

    return{

        base,

        bonus,

        estado:bonusEstado,

        dado,

        texto:"d"+dado

    };

};

window.calcularCorrida =
calcularCorrida;



//==================================================
// BENNIES
//==================================================

function alterarBennies(valor){

    ST0.estado.bennies ??=0;

    ST0.estado.maxBennies ??=3;



    ST0.estado.bennies += valor;



    if(ST0.estado.bennies < 0)

        ST0.estado.bennies=0;



    if(ST0.estado.bennies >
       ST0.estado.maxBennies)

        ST0.estado.bennies =
        ST0.estado.maxBennies;



    salvarEstado?.();

}


window.alterarBennies =
alterarBennies;



//==================================================
// CONDIÇÕES
//==================================================

function alternarCondicao(nome){

    ST0.estado[nome] =
    !ST0.estado[nome];


    

    salvarEstado?.();

}



window.alternarAbalado =
()=>alternarCondicao("abalado");


window.alternarVulneravel =
()=>alternarCondicao("vulneravel");


window.alternarCaido =
()=>alternarCondicao("caido");


window.alternarCobertura =
()=>alternarCondicao("cobertura");


window.alternarDesarmado =
()=>alternarCondicao("desarmado");



//==================================================
// HUD RASTRO / SILÊNCIO / PRESSÃO
//==================================================
/*==================================================
SISTEMAS HUD ST0
==================================================*/
/*==================================================
ST0 HUD
==================================================*/

function garantirEstadoHUD(){

    garantirST0();

    if(!ST0.estado){

        ST0.estado={};

    }

    if(ST0.estado.rastro==null){

        ST0.estado.rastro=0;

    }

    if(ST0.estado.silencio==null){

        ST0.estado.silencio=10;

    }

    if(ST0.estado.pressao==null){

        ST0.estado.pressao=0;

    }

}





/*==================================================
REFERÊNCIAS
==================================================*/
function getHUD(){

    return{

        rastro:
            document.getElementById("rastro"),

        silencio:
            document.getElementById("silencio"),

        pressao:
            document.getElementById("pressao"),

        rastroValor:
            document.getElementById("rastro-val"),

        silencioValor:
            document.getElementById("silencio-val"),

        pressaoValor:
            document.getElementById("pressao-val"),

        statusRastro:
            document.getElementById("status-rastro"),

        statusSilencio:
            document.getElementById("status-silencio"),

        statusPressao:
            document.getElementById("status-pressao")

    };

}






/*==================================================
ATUALIZA COR DO SLIDER
==================================================*/
function atualizarCorSlider(slider, valor, invertido = false){

    if(!slider) return;


    valor = Number(valor);


    let cor = "#49d26d";


    if(invertido){

        // SILÊNCIO
        // baixo = ruim
        // alto = bom

        if(valor <= 2){

            cor = "#ff4040";

        }
        else if(valor <= 5){

            cor = "#d6b25e";

        }
        else{

            cor = "#49d26d";

        }


    }else{


        // RASTRO / PRESSÃO
        // baixo = bom
        // alto = ruim

        if(valor >= 8){

            cor = "#ff4040";

        }
        else if(valor >= 5){

            cor = "#d6b25e";

        }
        else{

            cor = "#49d26d";

        }

    }



    const porcentagem =
        Math.round((valor / 10) * 100);



    slider.style.setProperty(
        "background",
        `
        linear-gradient(
            to right,
            ${cor} 0%,
            ${cor} ${porcentagem}%,
            #1d1d1d ${porcentagem}%,
            #1d1d1d 100%
        )
        `,
        "important"
    );

}
/*==================================================
STATUS TEXTO
==================================================*/

function textoRastro(v){

    if(v<=3) return "SEGURO";

    if(v<=6) return "ATENÇÃO";

    return "EXPOSTO";

}



function textoSilencio(v){

    if(v>=7) return "OCULTO";

    if(v>=4) return "LOCALIZÁVEL";

    return "COMPROMETIDO";

}



function textoPressao(v){

    if(v<=2) return "ESTÁVEL";

    if(v<=5) return "ATENÇÃO";

    if(v<=8) return "ALTO RISCO";

    return "CRÍTICA";

}
/*==================================================
ATUALIZA HUD
==================================================*/

function atualizarSistemasHUD(){

    garantirEstadoHUD();


    const r =
        Number(ST0.estado.rastro ?? 0);


    const s =
        Number(ST0.estado.silencio ?? 10);


    const p =
        Number(ST0.estado.pressao ?? 0);



    const rastro =
        document.getElementById("rastro");


    const silencio =
        document.getElementById("silencio");


    const pressao =
        document.getElementById("pressao");



    const rastroVal =
        document.getElementById("rastro-val");


    const silencioVal =
        document.getElementById("silencio-val");


    const pressaoVal =
        document.getElementById("pressao-val");



    // valores

    if(rastro)
        rastro.value = r;


    if(silencio)
        silencio.value = s;


    if(pressao)
        pressao.value = p;



    // números

    if(rastroVal)
        rastroVal.textContent = r;


    if(silencioVal)
        silencioVal.textContent = s;


    if(pressaoVal)
        pressaoVal.textContent = p;



    // cores

    atualizarCorSlider(
        rastro,
        r,
        false
    );


    atualizarCorSlider(
        silencio,
        s,
        true
    );


    atualizarCorSlider(
        pressao,
        p,
        false
    );



    console.log(
        "[ST0 HUD]",
        {
            rastro:r,
            silencio:s,
            pressao:p
        }
    );

}



function iniciarHUD(){

    garantirEstadoHUD();

    atualizarSistemasHUD();

}


/*==================================================
CLASSE VISUAL
==================================================*/

function atualizarEstadoVisual(card, valor, invertido = false){

    if(!card) return;

    const classes=[
        "st0-estado-verde",
        "st0-estado-amarelo",
        "st0-estado-laranja",
        "st0-estado-vermelho"
    ];

    card.classList.remove(...classes);

    let estado;

    if(invertido){

        if(valor>=7) estado="verde";
        else if(valor>=4) estado="amarelo";
        else if(valor>=1) estado="laranja";
        else estado="vermelho";

    }else{

        if(valor<=2) estado="verde";
        else if(valor<=5) estado="amarelo";
        else if(valor<=8) estado="laranja";
        else estado="vermelho";

    }

    card.classList.add(`st0-estado-${estado}`);

    /* Atualiza o slider */
    const slider=card.querySelector("input[type='range']");

    if(slider){

        slider.classList.remove(
            "slider-verde",
            "slider-amarelo",
            "slider-laranja",
            "slider-vermelho"
        );

        slider.classList.add(`slider-${estado}`);

        slider.style.setProperty("--valor",`${valor*10}%`);
    }

    /* Atualiza o valor numérico */

    const numero=card.querySelector(".st0-sistema-header strong");

    if(numero){

        numero.className="";
        numero.classList.add(`texto-${estado}`);

    }

}
/*==================================================
RASTRO
==================================================*/

function alterarRastro(valor){
const HUD = getHUD();
    garantirEstadoHUD();

    valor = Number(valor);

    ST0.estado.rastro = valor;

    ST0.estado.silencio = 10 - valor;

    atualizarSistemasHUD();

    salvarEstado?.();

}

window.alterarRastro =
alterarRastro;




/*==================================================
PRESSÃO
==================================================*/

function alterarPressao(valor){
const HUD = getHUD();
    garantirEstadoHUD();

    ST0.estado.pressao =
        Number(valor);

    atualizarSistemasHUD();

    salvarEstado?.();

}

window.alterarPressao =
alterarPressao;




/*==================================================
EVENTOS
==================================================*/
const HUD = getHUD();
if(HUD.rastro){

    HUD.rastro.addEventListener(

        "input",

        e=>alterarRastro(e.target.value)

    );

}



if(HUD.pressao){

    HUD.pressao.addEventListener(

        "input",

        e=>alterarPressao(e.target.value)

    );

}




/*==================================================
INICIALIZAÇÃO
==================================================*/

garantirEstadoHUD();

atualizarSistemasHUD();


/*==================================================
COR DOS SLIDERS
==================================================*/

//==================================================
// RECÁLCULO GERAL
//==================================================

function recalcularSistemaCompleto(){

    garantirST0();



    ST0.agente.patente =
    normalizarPatente?.(
        ST0.agente.patente || "novato"
    )
    ||
    "novato";



    recalcularPP?.();

    recalcularFoco?.();



    atualizarPeso();



}


window.recalcularSistemaCompleto =
recalcularSistemaCompleto;



console.log(
"[ST0] Core bloco 2 carregado"
);
//==================================================
// ST0 • CORE
// BLOCO 3 • SAVE / LOAD / APLICAR FICHA
//==================================================



//==================================================
// LOAD GERAL
//==================================================


//==================================================
// CARREGAR TUDO
//==================================================

function carregarTudoST0(){

    console.log(
        "[ST0] LOAD INICIADO"
    );

    garantirST0();

    //==================================
    // AGENTE
    //==================================

    carregarAgente?.();

    garantirAgente();

    //==================================
    // DADOS
    //==================================

    carregarAtributos?.();

    carregarPericias?.();

    carregarEquipamentos?.();

    carregarAnimais?.();

    carregarProtocolos?.();

    carregarVantagens?.();

    carregarEstado?.();

    carregarMods?.();

    //==================================
    // PATENTE
    //==================================

    sincronizarRecursosPatente?.();

    recalcularPontosAtributo?.();

    recalcularPontosPericia?.();

    //==================================
    // REAPLICA TODOS OS EFEITOS
    //==================================

    atualizarAgenteOperacional?.();

    //==================================
    // INTERFACE
    //==================================

    atualizarPainelAgente?.();

    atualizarPainelOperacional?.();

    window.atualizarInterfaceAtributos?.();

    atualizarInterfacePericias?.();

    window.atualizarInterfaceEquipamentos?.();

    garantirST0();

    console.log(
        "[ST0] LOAD FINAL",
        ST0
    );

    return true;

}


window.carregarTudoST0 =
carregarTudoST0;



//==================================================
// SALVAR GERAL
//==================================================


//==================================================
// APLICAR FICHA NA INTERFACE
//==================================================
//==================================================
// APLICAR FICHA
//==================================================

function aplicarFichaST0(){

    garantirST0();
    garantirAgente();

    //=========================
    // CAMPOS
    //=========================

    const campos={

        nomeAgente:
            ST0.agente.nome,

        codinomeAgente:
            ST0.agente.codinome,

        funcao:
            ST0.agente.funcao,

        subfuncao:
            ST0.agente.especializacao,

        origem:
            ST0.agente.origem,

        setor:
            ST0.agente.setor

    };

    Object.entries(campos)
    .forEach(([id,valor])=>{

        const el=
            document.getElementById(id);

        if(!el)
            return;

        el.value=
            valor ?? "";

    });

    // Atualiza lista de especializações da função
    window.atualizarListaEspecializacoes?.();

    //=========================
    // REAPLICA EFEITOS
    //=========================

    atualizarAgenteOperacional?.();

    //=========================
    // PAINÉIS
    //=========================

    atualizarPainelAgente?.();
    atualizarPainelOperacional?.();
    atualizarPainelPatente?.();

    atualizarPainelAtributos?.();
    atualizarPainelPericias?.();
    atualizarPainelVantagens?.();
    atualizarPainelProtocolos?.();

    //=========================
    // HUD
    //=========================

    atualizarSistemasHUD?.();

    carregarUIDossie?.();

}

window.aplicarFichaST0=aplicarFichaST0;

//==================================================
// RESET INTERFACE
//==================================================

function limparInterfaceST0(){

    document
    .querySelectorAll(
        "input,select,textarea"
    )
    .forEach(el=>{

        if(
            el.type==="range"
            ||
            el.id==="codigoAgente"
        )
            return;

        el.value="";

    });

}

window.limparInterfaceST0=limparInterfaceST0;

//==================================================
// CRIAÇÃO BLOQUEADA
//==================================================

function criacaoConfirmada(){

    return ST0.criacao?.confirmada === true
        && !ST0.agente?.necessitaRevisao;

}
//==================================================
// CONFIRMAR PERSONAGEM
//==================================================
function confirmarCriacao(){

    if(criacaoConfirmada())
        return;

    atualizarAgente();

    console.log(ST0.agente);
    console.log("Origem:",ST0.agente.origem);
    console.log("Manifestação:",ST0.agente.manifestacaoEco);

    mostrarConfirmacao(

        "CONFIRMAR REGISTRO",

        `
        Após confirmar o Agente não será mais possível alterar:<br><br>

        • Origem<br>
        • Função<br>
        • Especialização<br><br>

        Deseja confirmar o registro?
        `,

        ()=>{

            finalizarConfirmacaoAgente();

        }

    );

}

function finalizarConfirmacaoAgente(){

    const revisaoDeFichaPronta=
        ST0.agente.necessitaRevisao &&
        ST0.criacao.confirmada===true;

    //==================================
    // MANIFESTAÇÃO
    //==================================

    if(

        !revisaoDeFichaPronta &&
        !ST0.agente.tentativaManifestacao &&

        (

            ST0.agente.origem==="eco" ||

            ST0.agente.origem==="humano"

        )

    ){

        ST0.agente.tentativaManifestacao=true;

        const protocolo=

            girarRoletaProtocolos(

                ST0.agente.origem

            );

        if(protocolo)

            ST0.agente.manifestacaoEco=true;

    }

    //==================================
    // CONFIRMA CRIAÇÃO
    //==================================


    ST0.criacao.confirmada=true;

    delete ST0.agente.necessitaRevisao;
    ST0.agente.revisaoFicha=REVISAO_FICHA;

    // refaz todos os cálculos com os dados revisados
    atualizarAgenteOperacional?.();
    recalcularSistemaCompleto?.();
    atualizarEstado?.();
    atualizarPainelAgente?.();

    // grava tudo, inclusive a confirmação
    salvarTudoST0();

    atualizarInterfaceCriacao?.();

  mostrarAlerta(
    "REGISTRO CONCLUÍDO",
    "Agente registrado com sucesso."
);

}
//==================================================
// ATUALIZAR BLOQUEIOS
//==================================================

function atualizarInterfaceCriacao(){

    const bloqueado =
        criacaoConfirmada();

    [
        "origem",
        "funcao",
        "subfuncao"
    ].forEach(id=>{

        const el =
            document.getElementById(id);

        if(el)
            el.disabled = bloqueado;

    });

}
//==================================================
// RESET DADOS
//==================================================
function resetarDadosST0(){

    ST0.agente={

        nome:"",
        codinome:"",
        patente:"novato",

        setor:"Setor 1",

        funcao:"assalto",
        especializacao:"",

        origem:"humano",

        arquetipo:"",
        observacoes:"",
        anotacoes:"",
        foto:""

    };

    ST0.criacao={

        pontosAtributo:5,
        pontosPericia:12,
        pontosVantagem:2,

        vantagensCompradas:{},
        complicacoes:[],

        confirmada:false

    };

    ST0.estado={

        rastro:0,
        silencio:10,
        pressao:0,

        ferimentos:0,
        fadiga:0,

        bennies:3,
        maxBennies:3

    };

    ST0.animais={

        companheiros:[],

        selecionado:-1,

        limite:3

    };

    resetEfeitos?.();

    salvarAnimais?.();

}

window.resetarDadosST0=resetarDadosST0;

console.log(
    "[ST0] Core bloco 3 carregado"
);
//==================================================
// TOAST ST0
//==================================================

let toastTimer=null;

function mostrarToastST0(texto,duracao=1800){

    const toast=
        document.getElementById(
            "toastST0"
        );

    if(!toast)
        return;

    toast.textContent=
        texto;

    toast.classList.add(
        "ativo"
    );

    clearTimeout(
        toastTimer
    );

    toastTimer=
        setTimeout(()=>{

            toast.classList.remove(
                "ativo"
            );

        },duracao);

}
//==================================================
// ST0 • CORE INIT
//==================================================

ST0._iniciado=false;

ST0.init=function(){

    console.log("1");

    if(ST0._iniciado){

        console.log("2");

        return;

    }

    console.log("3");

    try{

        console.log("4");

        // todo o resto do init aqui

        console.log("999");

        ST0._iniciado=true;

        console.log("1000");

    }catch(e){

        console.error("ERRO NO INIT",e);

    }


//==================================================
// ESTADO BASE
//==================================================

ST0.agente ??= {};
ST0.criacao ??= {};
ST0.estado ??= {};
ST0.efeitos ??= {};
ST0.equipamentos ??= {};
ST0.modificacoes ??= {};
ST0.animais ??= {};
ST0.protocolos ??= {};
ST0.vantagens ??= {};
ST0.pericias ??= {};
    garantirEfeitos?.();

    //==================================================
    // CARREGAMENTO
    //==================================================

    carregarTudoST0?.();

    //==================================================
    // INICIALIZAÇÃO DOS SISTEMAS
    //==================================================

    initPatente?.();
    iniciarPatente?.();

    initDossie?.();

    initProtocolos?.();
    initVantagens?.();

    initAnimais?.();
    window.initModificacoes?.();

    initloja?.();

    iniciarRegistro?.();

    iniciarAbasVantagens?.();

    initInventarioTabs?.();

    initAnimaisUI?.();

    iniciarHUD?.();
   
atualizarFotoTransform();

    //==================================================
    // GARANTIAS
    //==================================================

    garantirCriacao?.();

    garantirAtributos?.();

    garantirPericias?.();

    //==================================================
    // RECÁLCULOS
    //==================================================

    recalcularSistemaCompleto?.();

    recalcularPP?.();

    recalcularFoco?.();

    //==================================================
    // RENDER
    //==================================================

    renderProtocolos?.();

    renderProtocolosAtivos?.();

    renderVantagens?.();

    renderPericias?.();

    renderAnimais?.();

    renderModificacoes?.();

    //==================================================
    // PAINÉIS
    //==================================================

    atualizarPainelAgente?.();

    atualizarPainelOperacional?.();

    atualizarPainelPatente?.();

    atualizarInterfacePatente?.();

    atualizarBotaoPromover?.();

    atualizarPainelAtributos?.();

    atualizarPainelPericias?.();

    atualizarPainelVantagens?.();

    atualizarPainelProtocolos?.();

    atualizarSistemasHUD?.();

    //==================================================
    // DOSSIÊ
    //==================================================

    if(typeof dossieST0!=="undefined"){

        if(!dossieST0.codigo){

            dossieST0.codigo=
                window.gerarCodigoST0?.();

        }

        atualizarDossie?.();

        atualizarPainelDossie?.();

    }

    //==================================================
    // ABAS
    //==================================================

    iniciarAbas?.();

    //==================================================
    // FINAL
    //==================================================

    ST0._iniciado=true;

    console.log(
        "[ST0] INIT END",
        ST0
    );

    //==================================================
    // SINCRONIZAÇÃO FINAL
    //==================================================
requestAnimationFrame(()=>{

    atualizarAgenteOperacional?.();

    atualizarPainelOperacional?.();

    atualizarInterfacePericias?.();

    window.atualizarInterfaceAtributos?.();

    atualizarSistemasHUD?.();

    atualizarInterfaceCriacao?.();

    atualizarFotoAgente?.();

    //==================================================
    // FOTO
    //==================================================

    iniciarEditorFoto?.();

});

};

//==================================================
// BOOT
//==================================================

window.addEventListener(
"DOMContentLoaded",
()=>{


console.log(
"[BOOT] DOM pronto"
);


ST0.init();



setTimeout(()=>{





atualizarPesoMaximoUI?.();

atualizarPesoUI?.();


atualizarCustosPericias?.();

atualizarBarraPericias?.();


console.log(
"[ST0] Interface pronta"
);


},500);



});

//==================================================
// REVISÃO DA FICHA
//==================================================

// Aumente este número SOMENTE quando uma versão nova
// mudar regras e exigir que o jogador revise a ficha.
const REVISAO_FICHA=1;

// lido antes da inicialização, que grava uma ficha padrão
const FICHA_JA_EXISTIA=
    localStorage.getItem("ST0_AGENTE")!==null;

function verificarRevisaoFicha(){

    if(ST0.agente.revisaoFicha===REVISAO_FICHA)
        return;

    // ficha nova já nasce na revisão atual
    if(!FICHA_JA_EXISTIA){

        ST0.agente.revisaoFicha=REVISAO_FICHA;
        salvarAgente();
        return;

    }

    // destrava Origem, Função e Especialização
    ST0.agente.necessitaRevisao=true;
    salvarAgente();
    atualizarInterfaceCriacao();

    mostrarAlerta(
        "REVISÃO DE FICHA",
        "Esta ficha foi criada em uma versão anterior e precisa ser revisada para aplicar as novas regras.<br><br>Confira Origem, Função e Especialização e clique em Confirmar Registro."
    );

}

// "load" roda depois que toda a ficha já foi carregada
window.addEventListener("load",verificarRevisaoFicha);

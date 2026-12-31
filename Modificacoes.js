/*==================================================

                    RENDER

==================================================*/
function renderModificacoes(){

    garantirSistemaModificacoes();

    renderListaModificacoes();

    renderSlotsCorporais();

    iniciarFiltrosModificacoes();

    iniciarEventosModificacoes();

    atualizarDiagnosticoModificacao();

}
/*==================================================

                SLOTS CORPORAIS

==================================================*/

const SLOTS_MODIFICACOES = {

    /*==============================
    =           CABEÇA             =
    ==============================*/

    neural:{
        nome:"NEURAL",
        ordem:1
    },

    optico:{
        nome:"ÓPTICO",
        ordem:2
    },

    /*==============================
    =           BRAÇOS             =
    ==============================*/

    bracoDireito:{
        nome:"BRAÇO DIREITO",
        ordem:3
    },

    bracoEsquerdo:{
        nome:"BRAÇO ESQUERDO",
        ordem:4
    },

    /*==============================
    =            TORSO             =
    ==============================*/

    torso:{
        nome:"TORSO",
        ordem:5
    },

    /*==============================
    =           PERNAS             =
    ==============================*/

    pernaDireita:{
        nome:"PERNA DIREITA",
        ordem:6
    },

    pernaEsquerda:{
        nome:"PERNA ESQUERDA",
        ordem:7
    }

};
/*==================================================

                RENDER DOS SLOTS

==================================================*/
function renderSlotsCorporais(){

    document
    .querySelectorAll(".slot-corpo")
    .forEach(slot=>{
let id =
slot.dataset.slot;


const normalizar = {

    "braco-direito":
    "bracoDireito",

    "braco-esquerdo":
    "bracoEsquerdo",


    "perna-direita":
    "pernaDireita",

    "perna-esquerda":
    "pernaEsquerda"

};



id =
normalizar[id]
??
id;



const instalada =
ST0.modificacoes.instaladas[id];




        const instancia =

        instalada &&
        typeof instalada==="object"

        ?

        instalada

        :

        null;



        const modId =

        instancia

        ?

        instancia.id

        :

        instalada;



        const mod =

        modId

        ?

        buscarModificacao(modId)

        :

        null;



        const integridade =

        instancia &&
        Number.isFinite(
            Number(instancia.integridade)
        )

        ?

        Number(instancia.integridade)

        :

        (
            mod?.integridade?.maxima
            ??
            100
        );



        const estado =

        mod

        ?

        obterEstadoIntegridade(
            mod,
            integridade
        )

        :

        "";



        slot.classList.toggle(
            "selecionado",
            ST0.modificacoes.slotSelecionado===id
        );



        slot.classList.toggle(
            "ocupado",
            !!mod
        );



        slot.classList.remove(
            "operacional",
            "danificado",
            "critico",
            "falha",
            "inoperante"
        );



        if(estado){

            slot.classList.add(
                estado
                .toLowerCase()
                .replace(" ","-")
            );

        }



        const nome =
        slot.querySelector("span");



        const status =
        slot.querySelector("strong");



        if(!nome || !status)
            return;



        if(mod){


            const bonus =

            mod.bonus

            ?

            Object.entries(mod.bonus)
            .map(([atributo,valor])=>{

                const sinal =
                valor>0
                ?
                "+"
                :
                "";

                return `${sinal}${valor} ${atributo}`;

            })
            .join("<br>")

            :

            "SEM BÔNUS";



            nome.innerHTML=`

            ${mod.nome}

            <small>
            CLASSE ${mod.classe ?? "-"}
            </small>

            `;



            const habilidade =
            mod.habilidade;



            const usos =

            habilidade?.usos

            ?

            usosModificacao(mod)

            :

            null;



            status.innerHTML=`

            <small>${bonus}</small>

            <small>${integridade}%</small>

            <small>${estado}</small>


            ${
            habilidade

            ?

            `

            <div class="mod-habilidade">

            <span>
            ${habilidade.nome}
            </span>


            ${
            habilidade.usos && usos

            ?

            `
            <span>
            ${usos.atual}/${usos.maximo} USOS
            </span>
            `

            :

            `
            <span>
            PASSIVA
            </span>
            `

            }


            ${
            habilidade.usos

            ?

            `

            <div class="mod-botoes-habilidade">

            <button
            class="btn-usar-mod"
            ${usos && usos.atual<=0 ? "disabled":""}>
            USAR
            </button>


            <button
            class="btn-recarregar-mod">
            RECARREGAR
            </button>

            </div>

            `

            :

            ""

            }


            </div>

            `

            :

            ""

            }

            `;



            const btn =
            status.querySelector(
                ".btn-usar-mod"
            );


            if(btn){

                btn.onclick=(e)=>{

                    e.stopPropagation();

                    executarModificacao(mod);

                    renderSlotsCorporais();

                    atualizarDiagnosticoModificacao();

                };

            }



            const btnRecarregar =
            status.querySelector(
                ".btn-recarregar-mod"
            );


            if(btnRecarregar){

                btnRecarregar.onclick=(e)=>{

                    e.stopPropagation();

                    restaurarUsosModificacao(mod);

                    renderSlotsCorporais();

                    atualizarDiagnosticoModificacao();

                };

            }


        }
        else{


            nome.textContent =
            id.toUpperCase();



            status.textContent =
            "SLOT VAZIO";


        }
slot.onclick=()=>{


    ST0.modificacoes.slotSelecionado =
    id;



    selecionarSlotModificacao(
        id
    );


};

    });

}
/*==================================================

            RENDER DA LISTA

==================================================*/
function renderListaModificacoes(){

    const lista =
    document.getElementById(
        "lista-modificacoes-disponiveis"
    );


    if(!lista)
        return;



    lista.innerHTML="";



    const inventario =
    ST0.modificacoes?.inventario ?? {};


const mods =
Object.keys(inventario)

.map(id=>
    buscarModificacao(id)
)

.filter(Boolean)

.filter(mod=>{


    const instalada =

    Object.values(
        ST0.modificacoes.instaladas ?? {}
    )
    .some(item=>{


        if(!item)
            return false;



        const idInstalado =

        typeof item === "object"

        ?

        item.id

        :

        item;



        return idInstalado === mod.id;


    });



    return !instalada;


});

    const selecionada =
    ST0.modificacoes?.selecionada;



    mods.forEach(mod=>{


        const card =
        document.createElement("div");



        card.className =
        "modificacao-card";



        if(
            selecionada?.id === mod.id
        ){

            card.classList.add(
                "selecionado"
            );

        }



        card.dataset.id =
        mod.id;



        /*
        CATEGORIA DO FILTRO

        Preferência:
        subcategoria

        Ex:
        bracos
        pernas
        neural

        Fallback:
        slot
        */


        card.dataset.categoria =

        mod.subcategoria

        ??

        mod.slotCategoria

        ??

        (
            Array.isArray(mod.slot)

            ?

            mod.slot.join(",")

            :

            mod.slot

        )

        ??

        "";



        const slots =

        Array.isArray(mod.slot)

        ?

        mod.slot

        :

        [
            mod.slot
        ];



        const nomeSlot =

        slots

        .map(slot=>

            SLOTS_MODIFICACOES[slot]?.nome
            ??
            slot

        )

        .join(" / ");




        card.innerHTML = `

<div class="mod-card-header">

    <div class="mod-card-titulo">

        ${mod.nome}

    </div>


    <div class="mod-card-classe">

        ${mod.classe ?? "-"}

    </div>

</div>



<div class="mod-card-grid">


    <div class="mod-card-info">

        <span>SLOT</span>

        <strong>

            ${nomeSlot}

        </strong>

    </div>



    <div class="mod-card-info">

        <span>LIMITE</span>

        <strong>

            ${mod.limite ?? 0}

        </strong>

    </div>



    <div class="mod-card-info">

        <span>FABRICANTE</span>

        <strong>

            ${mod.fabricante ?? "-"}

        </strong>

    </div>



    <div class="mod-card-info">

        <span>CLASSE</span>

        <strong>

            ${mod.classe ?? "-"}

        </strong>

    </div>


</div>



<div class="mod-card-desc">

    ${mod.descricao ?? ""}

</div>

`;



        card.onclick = () =>
        selecionarModificacao(mod);



        lista.appendChild(card);


    });



    atualizarFiltroModificacoes?.();

}
/*==================================================

             RENDER BÔNUS DOS MODS

==================================================*/

/*==================================================

                    EVENTOS

==================================================*/

function iniciarEventosModificacoes(){

    const btnEquipar =
    document.getElementById(
        "btnEquiparModificacao"
    );

    if(btnEquipar){

        btnEquipar.onclick =
        equiparModificacao;

    }


    const btnRemover =
    document.getElementById(
        "btnRemoverModificacao"
    );

    if(btnRemover){

        btnRemover.onclick =
        removerModificacao;

    }

}



/*==================================================

                    SELEÇÃO

==================================================*/

function selecionarSlotModificacao(slot){

    if(!slot)
        return;



    const normalizar = {

        "braco-direito":
        "bracoDireito",

        "braco-esquerdo":
        "bracoEsquerdo",


        "perna-direita":
        "pernaDireita",

        "perna-esquerda":
        "pernaEsquerda"

    };



    slot =
    normalizar[slot]
    ??
    slot;



    console.log(
        "SLOT NORMALIZADO:",
        slot
    );



    ST0.modificacoes.slotSelecionado =
    slot;



    const instalada =
    ST0.modificacoes.instaladas?.[slot];



    const instaladaId =

    typeof instalada==="object"

    ?

    instalada?.id

    :

    instalada;



    ST0.modificacoes.selecionada =

    instaladaId

    ?

    buscarModificacao(instaladaId)

    :

    null;



    renderSlotsCorporais();

    atualizarFiltroModificacoes();

    atualizarDiagnosticoModificacao();

}

function selecionarModificacao(mod){

    if(!mod)
        return;



    ST0.modificacoes.selecionada =
    mod;

console.log(
    "SLOT APÓS SELECIONAR MOD:",
    ST0.modificacoes.slotSelecionado
);

    document
    .querySelectorAll(".modificacao-card")
    .forEach(card=>{


        card.classList.remove(
            "selecionado"
        );


    });



    const card =
    document.querySelector(
        `.modificacao-card[data-id="${mod.id}"]`
    );



    if(card){

        card.classList.add(
            "selecionado"
        );

    }



    atualizarDiagnosticoModificacao();

}

/*==================================================

                  INSTALAÇÃO

==================================================*/
function equiparModificacao(){

    const slot =
    ST0.modificacoes.slotSelecionado;



    const mod =
    ST0.modificacoes.selecionada;



    console.log(
        "SLOT INSTALAÇÃO:",
        slot
    );


    console.log(
        "MOD INSTALAÇÃO:",
        mod
    );



    if(
        !slot ||
        !mod
    )
        return;



    if(
        !modificacaoCompativel(
            mod,
            slot
        )
    ){

        mostrarPopupST0(
            "Esta modificação não é compatível com o slot selecionado.",
            "erro"
        );

        return;

    }



    ST0.modificacoes.instaladas ??= {};

    ST0.modificacoes.inventario ??= {};



    const ocupada =
    ST0.modificacoes.instaladas[slot];



    if(ocupada){

        mostrarPopupST0(
            "Este slot corporal já possui uma modificação instalada.",
            "erro"
        );

        return;

    }



    const quantidade =
    ST0.modificacoes.inventario[mod.id]
    ??
    0;



    if(
        quantidade <= 0
    ){

        mostrarPopupST0(
            "Você não possui esta modificação no inventário.",
            "erro"
        );

        return;

    }



    const jaInstalada =

    Object.values(
        ST0.modificacoes.instaladas
    )
    .some(instalada=>{


        if(!instalada)
            return false;



        const id =

        typeof instalada==="object"

        ?

        instalada.id

        :

        instalada;



        return id === mod.id;


    });



    if(jaInstalada){

        mostrarPopupST0(
            "Esta modificação já está instalada.",
            "erro"
        );

        return;

    }



    ST0.modificacoes.instaladas[slot]={

        id:mod.id,

        integridade:
        mod.integridade?.maxima ?? 100

    };



    removerModificacaoInventario(
        mod.id
    );



    tocarSomSistema(
        "equipar"
    );

salvarEquipamentos();

    renderSlotsCorporais();

    renderListaModificacoes();

    atualizarDiagnosticoModificacao();

    recalcularPP();

    calcularPesoMax();

    atualizarPesoUI();

    atualizarEstado();

}
function removerModificacao(){

    const slot =
    ST0.modificacoes.slotSelecionado;



    if(!slot)
        return;



    const instalada =
    ST0.modificacoes.instaladas?.[
        slot
    ];



    if(!instalada)
        return;



    const id =

    typeof instalada === "object"

    ?

    instalada.id

    :

    instalada;



    if(!id)
        return;



    ST0.modificacoes.inventario ??= {};



    ST0.modificacoes.inventario[id] =
    (
        ST0.modificacoes.inventario[id]
        ??
        0
    ) + 1;



    ST0.modificacoes.instaladas[
        slot
    ] = null;



    tocarSomSistema(
        "remover"
    );



    renderSlotsCorporais();

    renderListaModificacoes();

    atualizarDiagnosticoModificacao();

    recalcularPP();

    calcularPesoMax();

    atualizarPesoUI();

    atualizarEstado();

}
/*==================================================

                   DIAGNÓSTICO

==================================================*/
function atualizarDiagnosticoModificacao(){

/*==============================
GARANTIR SISTEMA
==============================*/

if(!ST0.modificacoes)
    ST0.modificacoes={};

if(!ST0.modificacoes.instaladas)
    ST0.modificacoes.instaladas={};



/*==============================
STATUS DO OPERADOR
==============================*/

const limite =
document.getElementById(
    "modsLimite"
);

const slots =
document.getElementById(
    "modsSlots"
);

const manutencao =
document.getElementById(
    "modsManutencaoTotal"
);



let limiteAtual=0;

let slotsOcupados=0;

let nivelManutencao=[];



Object.entries(
    ST0.modificacoes.instaladas
)
.forEach(([slot,dados])=>{


    if(!dados)
        return;



    const id =
    typeof dados==="object"

    ?

    dados.id

    :

    dados;



    const mod =
    buscarModificacao(id);



    if(!mod)
        return;



    slotsOcupados++;



    limiteAtual +=
    Number(
        mod.limite ?? 0
    );



    if(mod.manutencao){

        nivelManutencao.push(
            mod.manutencao
        );

    }


});



if(limite)

    limite.textContent =
    `${limiteAtual} / 10`;



if(slots)

    slots.textContent =
    `${slotsOcupados} / 7`;



if(manutencao)

    manutencao.textContent =
    calcularManutencaoTotal(
        nivelManutencao
    );



/*==============================
PAINEL
==============================*/


const painel =
document.getElementById(
    "info-modificacao-conteudo"
);



if(!painel)
    return;



const mod =
ST0.modificacoes.selecionada;



if(!mod){

    painel.innerHTML=`

    <h3>NENHUMA MODIFICAÇÃO SELECIONADA</h3>

    <p>
    Selecione uma modificação para visualizar suas especificações técnicas.
    </p>

    `;

    return;

}



/*==============================
VERIFICAR INSTALAÇÃO
==============================*/


let slotMod =
ST0.modificacoes.slotSelecionado;



if(
    !slotMod
    ||
    (
        Array.isArray(mod.slot)
        &&
        !mod.slot.includes(slotMod)
    )
){

    slotMod =

    Array.isArray(mod.slot)

    ?

    mod.slot[0]

    :

    mod.slot;

}



const instalada =
ST0.modificacoes.instaladas?.[
    slotMod
];



const integridadeAtual =

instalada?.integridade !== undefined

?

Number(
    instalada.integridade
)

:

(

mod.integridade?.maxima
??
100

);



const estado =
obterEstadoIntegridade(
    mod,
    integridadeAtual
);



const barra =
Math.max(
    0,
    Math.min(
        100,
        integridadeAtual
    )
);



const habilidade =
mod.habilidade;



const usos =
habilidade?.usos

?

usosModificacao(mod)

:

null;
painel.innerHTML=`

<div class="diagnostico-conteudo">


<div class="diag-header">

    <div class="diag-titulo">

        ${mod.nome}

    </div>


    <div class="diag-classe">

        CLASSE ${mod.classe ?? "-"}

    </div>

</div>



<div class="diag-grid">


<div class="diag-card">

<span>SLOT</span>

<strong>

${
Array.isArray(mod.slot)

?

mod.slot
.map(
s=>SLOTS_MODIFICACOES[s]?.nome ?? s
)
.join(" / ")

:

SLOTS_MODIFICACOES[mod.slot]?.nome ?? "-"

}

</strong>

</div>



<div class="diag-card">

<span>MANUTENÇÃO</span>

<strong>

${calcularManutencaoTotal(nivelManutencao)}

</strong>

</div>



<div class="diag-card">

<span>INTEGRIDADE</span>

<strong>

${integridadeAtual}%

</strong>

</div>



<div class="diag-card">

<span>IMPACTO</span>

<strong>

x${mod.integridade?.multiplicadorDano ?? 1}

</strong>

</div>


</div>



<div class="barra-integridade">

<div

class="barra-integridade-valor"

style="width:${barra}%">

</div>

</div>



<div class="diag-status">

ESTADO:

<strong>

${estado}

</strong>

</div>



${
habilidade

?

`
<div class="diag-secao">

<h4>HABILIDADE</h4>


<div class="diag-habilidade">


<strong>

${habilidade.nome}

</strong>



<div>

USOS:

${
habilidade.usos && usos

?

`${usos.atual}/${usos.maximo}`

:

"PASSIVA"

}

</div>



${
habilidade.dano

?

`

<div>

DANO:
${habilidade.dano}

</div>

`

:

""

}



${
habilidade.alcance

?

`

<div>

ALCANCE:
${habilidade.alcance}

</div>

`

:

""

}



${
habilidade.efeito

?

`

<p>

${habilidade.efeito}

</p>

`

:

""

}



${
habilidade.usos || habilidade.ativa

?

`

<button

id="btnUsarHabilidadeModificacao"

class="btn-habilidade">

USAR HABILIDADE

</button>

`

:

""

}


</div>

</div>
`

:

""

}



${
Array.isArray(mod.efeitos)
&& mod.efeitos.length

?

`

<div class="diag-secao">

<h4>EFEITOS</h4>


<ul>

${

mod.efeitos

.map(
e=>`<li>${e}</li>`
)

.join("")

}

</ul>


</div>

`

:

""

}

<div class="diag-acoes">

    <div class="acao-seletor">
        <button id="btnDanoModificacao">
            DANO
        </button>
    </div>

    <div class="acao-seletor">
        <button id="btnRepararModificacao">
            REPARAR
        </button>
    </div>

    ${
    instalada
    ?
    `
    <button
        id="btnEquiparModificacao"
        class="remover">
        REMOVER
    </button>
    `
    :
    `
    <button
        id="btnEquiparModificacao">
        EQUIPAR
    </button>
    `
    }

    <!-- Menus ficam FORA dos botões -->

    <div
        id="seletorDanoMod"
        class="seletor-valores oculto">

        <button data-dano="1">1</button>
        <button data-dano="2">2</button>
        <button data-dano="3">3</button>
        <button data-dano="4">4</button>
        <button data-dano="5">5</button>

    </div>

    <div
        id="seletorReparoMod"
        class="seletor-valores oculto">

        <button data-reparo="10">10%</button>
        <button data-reparo="25">25%</button>
        <button data-reparo="50">50%</button>
        <button data-reparo="100">100%</button>

    </div>

</div>


</div>


`;



/*==============================
BOTÃO EQUIPAR / REMOVER
==============================*/


const btnModificacao =
document.getElementById(
    "btnEquiparModificacao"
);



if(btnModificacao){


    btnModificacao.onclick=()=>{


        const instaladaAtual =

        ST0.modificacoes.instaladas?.[
            ST0.modificacoes.slotSelecionado
        ];



        if(instaladaAtual){


            removerModificacao();



        }else{


            equiparModificacao();



        }


    };


}



/*==============================
DANO
==============================*/


const btnDano =
document.getElementById(
    "btnDanoModificacao"
);



const seletorDano =
document.getElementById(
    "seletorDanoMod"
);



if(btnDano && seletorDano){


    btnDano.onclick=()=>{


        seletorDano.classList.toggle(
            "oculto"
        );


    };


}



document
.querySelectorAll(
    "#seletorDanoMod button"
)
.forEach(botao=>{


    botao.onclick=()=>{


        aplicarDanoModificacao(

            mod.id,

            Number(
                botao.dataset.dano
            )

        );


        seletorDano.classList.add(
            "oculto"
        );


    };


});



/*==============================
REPARO
==============================*/


const btnReparar =
document.getElementById(
    "btnRepararModificacao"
);



const seletorReparo =
document.getElementById(
    "seletorReparoMod"
);



if(btnReparar && seletorReparo){


    btnReparar.onclick=()=>{


        seletorReparo.classList.toggle(
            "oculto"
        );


    };


}



document
.querySelectorAll(
    "#seletorReparoMod button"
)
.forEach(botao=>{


    botao.onclick=()=>{


        repararModificacao(

            mod.id,

            Number(
                botao.dataset.reparo
            )

        );


        seletorReparo.classList.add(
            "oculto"
        );


    };


});



/*==============================
ATUALIZAR BÔNUS
==============================*/


renderBonusMods?.();


}

function mostrarEscolhaDanoModificacao(id){


    const valor =
    confirm(
        "DANO ESTRUTURAL\n\nOK = Dano 5\nCancelar = Dano 1"
    );


    aplicarDanoModificacao(
        id,
        valor ? 5 : 1
    );

}

/*==================================================

          ESTADO DA INTEGRIDADE

==================================================*/
function obterEstadoIntegridade(mod, valor){


    valor =
    Number(valor);



    if(valor <= 0)

        return "INOPERANTE";



    if(valor <= 10)

        return "FALHA IMINENTE";



    if(valor <= 25)

        return "CRÍTICO";



    if(valor <= 50)

        return "DANIFICADO";



    return "OPERACIONAL";

}
/*==================================================

        OBTER INSTÂNCIA INSTALADA

==================================================*/

function obterInstanciaModificacao(slot){

    if(!slot)
        return null;


    const instalada =
    ST0.modificacoes.instaladas[slot];


    if(!instalada)
        return null;


    return instalada;

}
/*==================================================

          APLICAR DANO NA MODIFICAÇÃO

==================================================*/
/*==================================================

       MODIFICADOR DE MANUTENÇÃO

==================================================*/

function obterMultiplicadorManutencao(mod){


    const nivel =
    mod.manutencao?.nivel ?? 1;



    switch(nivel){

        case 1:
            return 0.8;

        case 2:
            return 0.9;

        case 3:
            return 1;

        case 4:
            return 1.2;

        case 5:
            return 1.5;

    }


    return 1;

}
/*==================================================

          APLICAR DANO NA MODIFICAÇÃO

==================================================*/
function calcularDanoModificacao(dano,nivelManutencao,multiplicador=1){


    const tabelaDano = {

        1:5,
        2:10,
        3:20,
        4:35,
        5:50

    };



    const tabelaManutencao = {

        1:0.5,
        2:0.75,
        3:1,
        4:1.5,
        5:2

    };



    const base =
    tabelaDano[dano] ?? 5;



    const fator =
    tabelaManutencao[nivelManutencao] ?? 1;



    const resultado = Math.ceil(

        base *
        fator *
        multiplicador

    );



    return Math.min(

        100,

        resultado

    );


}





/*==================================================
APLICAR DANO NA MODIFICAÇÃO
==================================================*/

function aplicarDanoModificacao(id,dano=1){


    const mod =
    buscarModificacao(id);



    if(!mod)
        return;



    const instalada =
    Object.values(
        ST0.modificacoes.instaladas
    )
    .find(item=>{


        if(!item)
            return false;


        if(typeof item !== "object")
            return false;


        return item.id === id;


    });



    if(!instalada)
        return;



    instalada.integridade ??=

    mod.integridade?.maxima ?? 100;



    const nivelManutencao =

    mod.manutencao?.nivel ?? 3;



    const sensibilidade =

    mod.integridade?.multiplicadorDano ?? 1;



    const perda =

    calcularDanoModificacao(

        dano,

        nivelManutencao,

        sensibilidade

    );



    instalada.integridade -= perda;



    if(instalada.integridade < 0)

        instalada.integridade = 0;



    mostrarPopupST0(

        `${mod.nome} perdeu ${perda}% de integridade.`,

        "alerta"

    );



    tocarSomSistema(
        "erro"
    );



    atualizarDiagnosticoModificacao();

    renderSlotsCorporais();


}






/*==================================================
REPARAR MODIFICAÇÃO
==================================================*/

function repararModificacao(id,valor=10){


    const mod =
    buscarModificacao(id);



    if(!mod)
        return;



    const instalada =
    Object.values(
        ST0.modificacoes.instaladas
    )
    .find(item=>{


        return (

            item &&

            typeof item === "object" &&

            item.id === id

        );


    });



    if(!instalada)
        return;



    const maxima =

    mod.integridade?.maxima ?? 100;



    instalada.integridade ??=
    maxima;



    const antes =
    instalada.integridade;



    instalada.integridade =

    Math.min(

        maxima,

        instalada.integridade + valor

    );



    const recuperado =

    instalada.integridade - antes;



    mostrarPopupST0(

        `${mod.nome} reparado em ${recuperado}% de integridade.`,

        "sucesso"

    );



    tocarSomSistema(
        "equipar"
    );



    atualizarDiagnosticoModificacao();

    renderSlotsCorporais();


}
function selecionarDanoModificacao(id){


    const valor =
    prompt(

`Nível de dano estrutural:

1 - Leve
2 - Moderado
3 - Grave
4 - Crítico
5 - Destrutivo`

    );



    if(!valor)
        return;



    const nivel =
    Number(valor);



    if(
        nivel < 1 ||
        nivel > 5
    ){

        mostrarPopupST0(

            "Nível de dano inválido.",

            "alerta"

        );

        return;

    }



    aplicarDanoModificacao(

        id,

        nivel

    );


}





function selecionarReparoModificacao(id){


    const valor =
    prompt(

`Nível de reparo:

1 - Ajuste simples (+10%)
2 - Reparo técnico (+25%)
3 - Reparo avançado (+50%)
4 - Reconstrução (+75%)
5 - Restauração completa (+100%)`

    );



    if(!valor)
        return;



    const tabelaReparo = {


        1:10,

        2:25,

        3:50,

        4:75,

        5:100


    };



    const nivel =
    Number(valor);



    if(!tabelaReparo[nivel]){


        mostrarPopupST0(

            "Nível de reparo inválido.",

            "alerta"

        );


        return;


    }



    repararModificacao(

        id,

        tabelaReparo[nivel]

    );


}
/*==================================================

                    FILTROS

==================================================*/
function iniciarFiltrosModificacoes(){

    document
    .querySelectorAll(".mod-categoria")
    .forEach(botao=>{


        botao.onclick=()=>{


            const categoria =
            botao.dataset.categoria
            ??
            "todos";


            filtrarListaModificacoes(
                categoria
            );


            document
            .querySelectorAll(".mod-categoria")
            .forEach(b=>{

                b.classList.remove(
                    "ativo"
                );

            });


            botao.classList.add(
                "ativo"
            );


        };


    });

}


function atualizarFiltroModificacoes(){

    const slot =
    ST0.modificacoes.slotSelecionado;



    if(!slot){

        filtrarListaModificacoes(
            "todos"
        );

        return;

    }



    const mapa={


        bracoDireito:"bracos",
        bracoEsquerdo:"bracos",

        "braco-direito":"bracos",
        "braco-esquerdo":"bracos",


        pernaDireita:"pernas",
        pernaEsquerda:"pernas",

        "perna-direita":"pernas",
        "perna-esquerda":"pernas",


        neural:"neural",

        optico:"optico",

        torso:"torso"
    };



    filtrarListaModificacoes(
        mapa[slot]
        ??
        "todos"
    );

}

function filtrarListaModificacoes(filtro){

    filtro=(filtro??"todos")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g,"");


    document
    .querySelectorAll(".modificacao-card")
    .forEach(card=>{

        let categorias=
        (
            card.dataset.categoria
            ??
            ""
        )
        .split(",")
        .map(c=>

            c
            .trim()
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g,"")

        )
        .map(c=>{

            switch(c){

                case "bracodireito":
                case "bracoesquerdo":
                case "braco-direito":
                case "braco-esquerdo":
                case "braco":
                case "braço":
                case "braços":
                    return "bracos";


                case "pernadireita":
                case "pernaesquerda":
                case "perna-direita":
                case "perna-esquerda":
                case "perna":
                    return "pernas";


                case "olhos":
                case "ocular":
                    return "optico";


                default:
                    return c;

            }

        });


        const mostrar=

            filtro==="todos"

            ||

            categorias.includes(filtro);


        card.style.display=
            mostrar
            ? ""
            : "none";

    });

}
/*==================================================

                  UTILITÁRIOS

==================================================*/


function buscarModificacao(id){

    return (

        ST0_CATALOGO.modificacoes ?? []

    ).find(mod=>mod.id===id);

}



function obterModificacaoInstalada(slot){

    if(!slot)
        return null;



    const instalada =
    ST0.modificacoes.instaladas?.[slot];



    if(!instalada)
        return null;



    const id =

    typeof instalada === "object"

    ?

    instalada.id

    :

    instalada;



    return id

    ?

    buscarModificacao(id)

    :

    null;

}




function slotPossuiModificacao(slot){

    if(!slot)
        return false;



    return !!(
        ST0.modificacoes.instaladas?.[slot]
    );

}
/*==================================================

            COMPATIBILIDADE 
==================================================*/

function modificacaoCompativel(mod,slot){

    if(
        !mod ||
        !slot
    )
        return false;



    const slots =

    Array.isArray(mod.slot)

    ?

    mod.slot

    :

    [
        mod.slot
    ];



    return slots.includes(
        slot
    );

}

/*==================================================
            INVENTÁRIO DE MODIFICAÇÕES
==================================================*/
function adicionarModificacaoInventario(id){

    if(!id)
        return;

    ST0 ??= {};

    ST0.modificacoes ??= {};

    ST0.modificacoes.inventario ??= {};

    ST0.modificacoes.inventario[id] =
        (ST0.modificacoes.inventario[id] ?? 0) + 1;

    console.log(
        "ADICIONOU:",
        id,
        structuredClone(ST0.modificacoes.inventario)
    );

}

function removerModificacaoInventario(id){

    if(!id)
        return;


    ST0 ??= {};


    ST0.modificacoes ??= {};

    ST0.modificacoes.inventario ??= {};



    if(
        !ST0.modificacoes.inventario[id]
    )
        return;



    ST0.modificacoes.inventario[id]--;

}


function calcularLimiteModificacoes(){

    let total=0;

    Object.values(
        ST0.modificacoes.instaladas
    ).forEach(id=>{

        if(!id)
            return;

        const mod =
        buscarModificacao(id);

        total +=
        mod?.limite ?? 0;

    });

    ST0.modificacoes.limiteAtual =
    total;

}


function atualizarSistemaModificacoes(){

    calcularLimiteModificacoes();

    renderSlotsCorporais();

    renderListaModificacoes();

    atualizarDiagnosticoModificacao();

}
/*==================================================

          CALCULAR MANUTENÇÃO TOTAL

==================================================*/
/*==================================================

              CALCULAR MANUTENÇÃO TOTAL

==================================================*/
function calcularManutencaoTotal(lista){

    if(
        !Array.isArray(lista)
        ||
        !lista.length
    )
        return "NORMAL";



    const valores = {

        NORMAL:0,

        BAIXA:1,

        MODERADA:2,

        MEDIA:2,

        ALTA:3,

        CRITICA:4,

        CRÍTICA:4

    };



    let valor = 0;



    lista.forEach(mod=>{


        if(!mod)
            return;



        let nivel = 0;



        if(
            typeof mod === "number"
        ){

            nivel = mod;


        }
        else
        if(
            typeof mod === "string"
        ){

            nivel =
            valores[
                mod.toUpperCase()
            ]
            ??
            Number(mod);


        }
        else
        if(
            typeof mod === "object"
        ){

            nivel =
            Number(
                mod.nivel
                ??
                0
            );

        }



        if(
            Number.isFinite(nivel)
        ){

            valor += nivel;

        }


    });



    if(valor <= 5)

        return "NORMAL";



    if(valor <= 10)

        return "MODERADA";



    if(valor <= 15)

        return "ALTA";



    return "CRÍTICA";

}
/*==================================================

              CALCULAR BÔNUS DOS MODS

==================================================*/
function renderBonusMods(){


    const painel =
    document.getElementById(
        "modsBonusTotais"
    );



    if(!painel)
        return;



    const bonus =
    calcularBonusMods();



    const entradas =
    Object.entries(
        bonus
    );



    if(!entradas.length){


        painel.innerHTML=`

<p>

Nenhuma modificação instalada.

</p>

`;


        return;


    }



    painel.innerHTML =

    entradas

    .map(([nome,valor])=>{


        const sinal =
        valor > 0
        ? "+"
        : "";



        return `

<div class="diag-row">

<span>

${nome.toUpperCase()}

</span>


<strong>

${sinal}${valor}

</strong>

</div>

`;

    })

    .join("");



}




/*==================================================

        CALCULAR BÔNUS DAS MODIFICAÇÕES

==================================================*/


function calcularBonusMods(){


    const bonusTotal = {};



    Object.values(
        ST0.modificacoes.instaladas
    )

    .forEach(dados=>{


        if(!dados)
            return;



        const id =

        typeof dados === "object"

        ?

        dados.id

        :

        dados;



        if(!id)
            return;



        const mod =
        buscarModificacao(id);



        if(!mod || !mod.bonus)
            return;



        Object.entries(
            mod.bonus
        )

        .forEach(([atributo,valor])=>{


            bonusTotal[atributo] ??= 0;



            bonusTotal[atributo] += valor;



        });



    });



    return bonusTotal;


}

/*==================================================
HABILIDADE DA MODIFICAÇÃO
==================================================*/
/*==================================================
HABILIDADES
==================================================*/

function obterHabilidadeModificacao(mod){

    return mod?.habilidade ?? null;

}


/*==================================================
PODE USAR
==================================================*/

function podeUsarModificacao(mod){

    const habilidade=
    obterHabilidadeModificacao(mod);

    if(!habilidade)
        return false;

    if(!habilidade.usos)
        return true;

    return usosModificacao(mod)?.atual>0;

}


/*==================================================
EXECUTAR
==================================================*/

function executarModificacao(mod){

    if(!mod)

        return{

            sucesso:false,

            erro:"modificacao"

        };


    const habilidade=
    obterHabilidadeModificacao(mod);


    if(!habilidade)

        return{

            sucesso:false,

            erro:"sem_habilidade"

        };


    if(habilidade.usos){

        if(!usarModificacao(mod))

            return{

                sucesso:false,

                erro:"sem_usos"

            };

    }


    return{

        sucesso:true,

        modificacao:mod,

        usos:usosModificacao(mod)

    };

}


/*==================================================
OBTER INSTÂNCIA
==================================================*/

function obterInstanciaModificacao(mod){

    if(!mod)
        return null;


    const instaladas=
    ST0.modificacoes?.instaladas ?? {};


    for(const instalada of Object.values(instaladas)){

        if(!instalada)
            continue;


        if(

            typeof instalada==="object"

            &&

            instalada.id===mod.id

        ){

            return instalada;

        }


        if(instalada===mod.id){

            return{

                id:instalada

            };

        }

    }


    return null;

}


/*==================================================
USOS
==================================================*/

function usosModificacao(mod){

    if(!mod?.habilidade?.usos)
        return null;


    const instalada=
    obterInstanciaModificacao(mod);


    if(!instalada)
        return null;


    if(!instalada.usos){

        instalada.usos={

            atual:mod.habilidade.usos,

            maximo:mod.habilidade.usos

        };

    }


    return instalada.usos;

}


/*==================================================
USAR
==================================================*/

function usarModificacao(mod){

    const usos=
    usosModificacao(mod);


    if(!usos)
        return true;


    if(usos.atual<=0)
        return false;


    usos.atual--;


    return true;

}


/*==================================================
RECARREGAR
==================================================*/

function restaurarUsosModificacao(mod){

    const usos=
    usosModificacao(mod);


    if(!usos)
        return;


    usos.atual=
    usos.maximo;

}
/*==================================================
LISTA
==================================================*/

function modificacoesAtivas(){

    const lista=[];

    for(const mod of Object.values(ST0.modificacoes.instaladas)){

        if(!mod?.habilidade)
            continue;

        lista.push({

            id:mod.id,

            nome:mod.nome,

            habilidade:mod.habilidade,

            usos:

                usosModificacao(mod)

                ??

                {

                    atual:mod.habilidade.usos ?? 0,

                    maximo:mod.habilidade.usos ?? 0

                }

        });

    }

    return lista;

}

/*==================================================
HABILIDADE ATIVA
==================================================*/

function habilidadeModificacaoAtiva(){

    const habilidades=
        modificacoesAtivas();

    if(!habilidades.length)
        return null;

    if(

        !ST0.modificacoes.habilidadeAtiva ||

        !habilidades.some(

            h=>h.id===ST0.modificacoes.habilidadeAtiva

        )

    ){

        ST0.modificacoes.habilidadeAtiva=
            habilidades[0].id;

    }

    return habilidades.find(

        h=>h.id===ST0.modificacoes.habilidadeAtiva

    ) ?? null;

}

/*==================================================
USAR
==================================================*/

function usarHabilidadeModificacao(){

    const ativa=
        habilidadeModificacaoAtiva();

    if(!ativa)
        return;

    executarModificacao(

        ST0.modificacoes.instaladas[ativa.id]

    );

}

function recarregarHabilidadesModificacao(){

    for(const mod of Object.values(ST0.modificacoes.instaladas))

        restaurarUsosModificacao(mod);

}


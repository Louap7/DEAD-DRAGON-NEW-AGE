function initMods(){

    ST0.mods ??= {};

    ST0.mods.inventario ??= {};

    ST0.mods.selecionado ??= null;

    ST0.mods.instalados ??= {};

}

const MOD_SLOTS_ARMAS=[

    "mira",
    "boca",
    "cano",
    "empunhadura",
    "coronha",
    "carregador",
    "corpo",
    "acessorio",
    "principal",
    "brancas"

];

const MOD_SLOTS_ARMADURAS=[

    "blindagem",
    "sistemas",
    "acessorios"

];

const MOD_SLOTS=[

    ...MOD_SLOTS_ARMAS,
    ...MOD_SLOTS_ARMADURAS

];
const DOM={

    modal:document.getElementById("modalMods"),

    fechar:document.getElementById("btnFecharMods"),

    busca:document.getElementById("buscarMods"),

    filtro:document.getElementById("filtroMods"),

    lista:document.getElementById("modsLista"),

    diagnostico:document.getElementById("modsDiagnostico"),

    instalados:document.getElementById("modsInstalados"),

    selecionado:document.getElementById("modsSelecionado"),

    efeitos:document.getElementById("modsEfeitos"),

    status:document.getElementById("modsStatus"),

    aplicar:document.getElementById("btnAplicarMods"),

    cancelar:document.getElementById("btnCancelarMods"),

    restaurar:document.getElementById("btnRestaurarMods"),

    remover:document.getElementById("btnRemoverMod"),

    totalInstalados:document.getElementById("modsInstaladosTotal"),

    imagem:document.getElementById("modsImagem"),

    nome:document.getElementById("modsNome"),

    classe:document.getElementById("modsClasse"),

    fabricante:document.getElementById("modsFabricante"),

    calibre:document.getElementById("modsCalibre"),

    slots:document.getElementById("modsSlotsEditor")

};


//==================================================
// ESTADO
//==================================================

const MOD_EDITOR={

    aberto:false,

    original:null,

    edicao:null,

    slot:null,

    mod:null,

    busca:"",

    filtro:"todos"

};
//==================================================
// CATÁLOGO
//==================================================

function catalogoMods(categoria){

    if(categoria==="mods_armaduras")
        return window.ST0_CATALOGO?.mods_armaduras ?? [];

    return window.ST0_CATALOGO?.mods_armas ?? [];

}

function modsDoSlot(slot,categoria){

    return catalogoMods(categoria).filter(

        mod=>mod.slot===slot

    );

}

function buscarMod(id){

    if(!id)
        return null;

    return (
        window.ST0_CATALOGO?.mods_armas?.find(
            mod=>mod.id===id
        )
        ??
        window.ST0_CATALOGO?.mods_armaduras?.find(
            mod=>mod.id===id
        )
        ??
        null
    );

}


//==================================================
// EDITOR
//==================================================
function abrirEditorMods(item){

    console.log("ITEM RECEBIDO NO EDITOR:", item);
    if(!item)
        return;


    inicializarMods(item);


    tocarSomSistema("abrir");


    MOD_EDITOR.aberto=true;


    MOD_EDITOR.original=item;


    MOD_EDITOR.edicao=clonarItem(item);


    inicializarMods(MOD_EDITOR.edicao);



    MOD_EDITOR.categoria=

        item.categoria==="armaduras"

        ?

        "mods_armaduras"

        :

        "mods_armas";



    const slots =
    obterSlotsItem(MOD_EDITOR.edicao);



    MOD_EDITOR.slot =
    slots[0] ?? null;



    MOD_EDITOR.mod=null;

    MOD_EDITOR.busca="";

    MOD_EDITOR.filtro="todos";



    DOM.modal.classList.add("ativo");



    renderMods();



    const imagem =
    document.getElementById("modsImagem");



    if(imagem){

        imagem.innerHTML=

            renderImagem(
                MOD_EDITOR.edicao,
                "equipado"
            );

    }


}
//==================================================
// FECHAR
//==================================================

function fecharEditorMods(){

    MOD_EDITOR.aberto=false;

    MOD_EDITOR.original=null;

    MOD_EDITOR.edicao=null;

    MOD_EDITOR.slot=null;

    MOD_EDITOR.mod=null;

    MOD_EDITOR.busca="";

    MOD_EDITOR.filtro="todos";

    DOM.modal.classList.remove("ativo");

}



function inicializarMods(item){

    if(!item)
        return;

    item.mods ??= {};

    item.estadoMods ??= {};

    for(const slot of obterSlotsItem(item)){

        item.mods[slot] ??= null;

        if(
            item.mods[slot]===undefined
        ){

            item.mods[slot]=null;

        }

    }

}

function aplicarMod(item,mod){

    const bonus=mod?.bonus;

    if(!bonus)
        return;


    for(const [atributo,valor] of Object.entries(bonus)){


        switch(atributo){


            //====================================
            // ATRIBUTOS ESPECIAIS
            //====================================


            case "dano":

                item.dano=aumentarDano(
                    item.dano,
                    valor
                );

            break;



            case "alcance":

                if(item.alcance){

                    item.alcance=aumentarAlcance(
                        item.alcance,
                        valor
                    );

                }

            break;



            case "mobilidade":

                item.mobilidade=alterarMobilidade(
                    item.mobilidade,
                    valor
                );

            break;



            //====================================
            // BÔNUS DE ARMAS
            //====================================


            case "capacidade":

                item.capacidadeBonus=

                    (item.capacidadeBonus??0)
                    +
                    valor;

            break;



            case "peso":

                item.pesoBonus=

                    (item.pesoBonus??0)
                    +
                    valor;

            break;



            case "cadencia":

                item.cadenciaBonus=

                    (item.cadenciaBonus??0)
                    +
                    valor;

            break;



            case "perfuracao":

                item.perfuracaoBonus=

                    (item.perfuracaoBonus??0)
                    +
                    valor;

            break;



            //====================================
            // ARMADURAS
            //====================================


            case "resistencia":

                item.bonusResistencia=

                    (item.bonusResistencia??0)
                    +
                    valor;

            break;



            case "aparar":

                item.bonusAparar=

                    (item.bonusAparar??0)
                    +
                    valor;

            break;



            case "carga":

                item.bonusCarga=

                    (item.bonusCarga??0)
                    +
                    valor;

            break;



            //====================================
            // LISTAS
            //====================================


            case "tracos":

                item.tracos??=[];

                item.tracos.push(
                    ...structuredClone(valor)
                );

            break;



            case "efeitos":

                item.efeitos??=[];

                item.efeitos.push(
                    ...structuredClone(valor)
                );

            break;



            //====================================
            // PADRÃO
            //====================================


            default:


                if(typeof valor==="number"){


                    item[atributo]=

                        (item[atributo]??0)
                        +
                        valor;



                }else if(Array.isArray(valor)){


                    item[atributo]??=[];


                    item[atributo].push(
                        ...structuredClone(valor)
                    );



                }else if(

                    valor!==null
                    &&
                    typeof valor==="object"

                ){


                    item[atributo]={

                        ...(item[atributo]??{}),

                        ...structuredClone(valor)

                    };



                }else{


                    item[atributo]=structuredClone(valor);


                }


            break;


        }


    }


}

const NIVEIS_MOBILIDADE = [

    "Muito Baixa",
    "Baixa",
    "Média",
    "Alta",
    "Muito Alta"

];

function alterarMobilidade(valorAtual, modificador){

    const indice = NIVEIS_MOBILIDADE.indexOf(valorAtual);

    if(indice === -1)
        return valorAtual;

    const novoIndice = Math.max(
        0,
        Math.min(
            NIVEIS_MOBILIDADE.length - 1,
            indice + modificador
        )
    );

    return NIVEIS_MOBILIDADE[novoIndice];

}

function reduzirAlcance(alcance,niveis=1){

    return aumentarAlcance(
        alcance,
        -niveis
    );

}

function aumentarAlcance(alcance,niveis=1){

    const partes=alcance
        .split("/")
        .map(Number);

    if(partes.length!==3)
        return alcance;

    const curto=partes[0]+niveis;

    return `${curto}/${curto*2}/${curto*4}`;

}
function aumentarDano(dano, niveis = 1){

    if(!dano)
        return dano;

    const ordem = [4,6,8,10,12];

    for(let i = 0; i < niveis; i++){

        // For+d6 / For+d6+1
        let match = dano.match(/^For\+d(\d+)([+-]\d+)?$/i);

        if(match){

            let faces = Number(match[1]);
            const bonus = match[2] ?? "";

            const indice = ordem.indexOf(faces);

            if(indice >= 0){

                if(indice < ordem.length - 1)
                    faces = ordem[indice + 1];
                else
                    bonus
                        ? dano = `For+2d4${bonus}`
                        : dano = "For+2d4";

                if(faces !== 12)
                    dano = `For+d${faces}${bonus}`;
            }

            continue;
        }

        // 2d6 / 3d8
        match = dano.match(/^(\d+)d(\d+)$/i);

        if(match){

            let quantidade = Number(match[1]);
            let faces = Number(match[2]);

            const indice = ordem.indexOf(faces);

            if(indice >= 0){

                if(indice < ordem.length - 1)
                    faces = ordem[indice + 1];
                else
                    quantidade++;

            }

            dano = `${quantidade}d${faces}`;

        }

    }

    return dano;

}

function confirmarMods(){

    inicializarMods(MOD_EDITOR.original);

    inicializarMods(MOD_EDITOR.edicao);

    const antigos=MOD_EDITOR.original.mods;

    const novos=MOD_EDITOR.edicao.mods;

    ST0.mods.inventario ??={};

    for(const slot of obterSlotsItem(MOD_EDITOR.edicao)){

        const antigo=antigos[slot];

        const novo=novos[slot];

        if(antigo===novo)
            continue;

        // Devolve o mod removido
        if(antigo){

            ST0.mods.inventario[antigo]=

                (ST0.mods.inventario[antigo]??0)+1;

        }

        // Consome o mod instalado
        if(novo){

            ST0.mods.inventario[novo]=Math.max(

                0,

                (ST0.mods.inventario[novo]??0)-1

            );

        }

    }

    Object.assign(

        MOD_EDITOR.original,

        clonarItem(

            MOD_EDITOR.edicao

        )

    );

    salvarMods?.();
    salvarEquipamentos?.();
    window.atualizarEstado?.();

    renderEquipamentos?.();

    fecharEditorMods();

}

function tipoSlot(slot){

    if(!slot)
        return "";

    slot=slot.toLowerCase();

    while(/\d$/.test(slot))
        slot=slot.slice(0,-1);

    switch(slot){

        // ARMADURAS
        case "blindagem":
            return "defesa";

        case "sistemas":
            return "sistema";

        case "acessorios":
            return "acessorio";

    }

    return slot;

}
function modCompativel(mod,item){

    if(!mod || !item)
        return false;



    const compativel =
    mod.compativel;



    if(
        !Array.isArray(compativel)
        ||
        !compativel.length
    )

        return true;



    const valoresItem = [

        item.id,

        item.tipo,

        item.subcategoria,

        item.categoria

    ]
    .filter(Boolean)
    .map(v=>
        v.toLowerCase()
    );



    if(compativel.includes("todas"))
        return true;

    return compativel.some(valor=>{


        const busca =
        valor.toLowerCase();



        return valoresItem.some(itemValor=>{


            return (

                itemValor.includes(busca)

                ||

                busca.includes(itemValor)

            );


        });


    });


}

function cancelarMods(){

    fecharEditorMods();

}
//==================================================
// SELEÇÃO
//==================================================

function selecionarSlot(slot){

    if(
        !obterSlotsItem(MOD_EDITOR.edicao).includes(slot)
    )
        return;

    if(
        MOD_EDITOR.slot===slot
    )
        return;

    MOD_EDITOR.slot=slot;

    MOD_EDITOR.mod=null;

    renderMods();

}

function selecionarMod(id){

    instalarMod(id);

}

function atualizarBusca(busca){

    busca=(busca??"").trim();

    if(busca===MOD_EDITOR.busca)
        return;

    MOD_EDITOR.busca=busca;

    renderMods();

}

function renderItem(){

    const item=MOD_EDITOR.edicao;

    if(!item)
        return;

    DOM.imagem.src=item.imagem ?? "";

    texto(DOM.nome,item.nome);

    texto(DOM.classe,item.subcategoria);

    texto(DOM.fabricante,item.fabricante ?? item.tipo ?? "-");

    texto(

        DOM.calibre,

        item.calibre

        ??

        item.mobilidade

        ??

        "-"

    );

    renderSlotsMods();

}

function atualizarFiltro(filtro){

    filtro??="todos";

    if(filtro===MOD_EDITOR.filtro)
        return;

    MOD_EDITOR.filtro=filtro;

    renderMods();

}

//==================================================
// MODIFICAÇÕES
//==================================================

function instalarMod(id){

    const mod=buscarMod(id);

    if(!mod)
        return false;

    if(

        !modCompativel(

            mod,

            MOD_EDITOR.edicao

        )

    )
        return false;

    inicializarMods(

        MOD_EDITOR.edicao

    );

    MOD_EDITOR.edicao.estadoMods ??= {};

    delete MOD_EDITOR.edicao.estadoMods?.[MOD_EDITOR.slot];

    MOD_EDITOR.edicao.mods[MOD_EDITOR.slot]=id;

    if(mod.habilidade?.usos){

        MOD_EDITOR.edicao.estadoMods[MOD_EDITOR.slot]={

            usos:mod.habilidade.usos

        };

    }

    MOD_EDITOR.mod=mod;

    renderMods();

    return true;

}

function removerMod(slot=MOD_EDITOR.slot){

    if(!slot)
        return;

    inicializarMods(

        MOD_EDITOR.edicao

    );

    MOD_EDITOR.edicao.mods[slot]=null;

    delete MOD_EDITOR.edicao.estadoMods?.[slot];

    MOD_EDITOR.mod=null;

    renderMods();

}

function restaurarMods(){

    MOD_EDITOR.edicao=

        clonarItem(

            MOD_EDITOR.original

        );

    inicializarMods(

        MOD_EDITOR.edicao

    );

    inicializarUsosMods(

        MOD_EDITOR.edicao

    );

    MOD_EDITOR.mod=null;

    renderMods();

}

function limparMods(){

    if(
        !confirm(
            "Remover todas as modificações?"
        )
    )
        return;

    for(const slot of obterSlotsItem(
        MOD_EDITOR.edicao
    )){

        const id=MOD_EDITOR
            .edicao
            .mods?.[slot];

        if(id)
            devolverMod(id);

        MOD_EDITOR
            .edicao
            .mods[slot]=null;

    }

    MOD_EDITOR.edicao.estadoMods={};

    renderMods();

}

function possuiMod(slot){

    return Boolean(

        MOD_EDITOR.edicao?.mods?.[slot]

    );

}

function modInstalada(slot){

    const id=

        MOD_EDITOR.edicao?.mods?.[slot];

    return buscarMod(id);

}

function modsInstaladas(){

    return Object.values(

        MOD_EDITOR.edicao?.mods ?? {}

    )

    .filter(Boolean)

    .map(buscarMod)

    .filter(Boolean);

}
//==================================================
// CÁLCULO
//==================================================

function calcularItem(item){

    if(!item)
        return null;


    const resultado=clonarItem(item);


    inicializarMods(resultado);


    resultado.habilidades=[];


    switch(resultado.categoria){


        case "armas":


            resultado.danoBonus??=0;
            resultado.alcanceBonus??=0;
            resultado.cadenciaBonus??=0;
            resultado.perfuracaoBonus??=0;
            resultado.capacidadeBonus??=0;
            resultado.pesoBonus??=0;


        break;



        case "armaduras":


            resultado.bonusResistencia??=0;
            resultado.bonusAparar??=0;
            resultado.bonusCarga??=0;
            resultado.pesoBonus??=0;


        break;


    }


    calcularMods(resultado);
//====================================
// APLICA BÔNUS ACUMULADOS
//====================================

switch(resultado.categoria){

    case "armas":

        resultado.capacidade+=resultado.capacidadeBonus??0;
        resultado.cadencia+=resultado.cadenciaBonus??0;
        resultado.perfuracao+=resultado.perfuracaoBonus??0;
        resultado.peso+=resultado.pesoBonus??0;

    break;

    case "armaduras":

        resultado.resistencia=
            (resultado.resistencia??0)
            +
            (resultado.bonusResistencia??0);

        resultado.aparar=
            (resultado.aparar??0)
            +
            (resultado.bonusAparar??0);

        resultado.carga=
            (resultado.carga??0)
            +
            (resultado.bonusCarga??0);

        resultado.peso+=resultado.pesoBonus??0;

    break;

}

    return resultado;

}

//==================================================
//            CÁLCULO DE ARMAS
//==================================================

function calcularArma(arma){

    if(!arma)
        return null;


    const resultado=calcularItem(arma);


    if(!resultado)
        return null;



    //====================================
    // ATRIBUTOS FINAIS DA ARMA
    //====================================


    resultado.dano=

        resultado.dano??arma.dano;



    resultado.capacidade=

        (arma.capacidade??0)
        +
        (resultado.capacidadeBonus??0);



    resultado.peso=

        (arma.peso??0)
        +
        (resultado.pesoBonus??0);



    resultado.cadencia=

        (arma.cadencia??0)
        +
        (resultado.cadenciaBonus??0);



    resultado.perfuracao=

        (arma.perfuracao??0)
        +
        (resultado.perfuracaoBonus??0);



    resultado.alcance=

        resultado.alcance
        ??
        arma.alcance;



    delete resultado.capacidadeBonus;

    delete resultado.pesoBonus;

    delete resultado.cadenciaBonus;

    delete resultado.perfuracaoBonus;



    return resultado;

}

//==================================================
//            CALCULAR ARMADURA
//==================================================
function calcularArmadura(armadura){

    return calcularItem(armadura);

}
//==================================================
//              CALCULAR MODS
//==================================================

function calcularMods(item){

    if(!item?.mods)
        return;


    item.habilidades=[];


    inicializarUsosMods(item);



    for(const [slot,id] of Object.entries(item.mods)){


        if(!id)
            continue;



        const mod=buscarMod(id);



        if(!mod)
            continue;



        aplicarMod(
            item,
            mod
        );



        if(mod.habilidade){


            item.habilidades.push({


                slot,

                id:mod.id,

                nome:mod.nome,

                descricao:mod.descricao,


                ...structuredClone(
                    mod.habilidade
                )


            });


        }


    }


}

//==================================================
//              COMPARAR ITENS
//==================================================
function compararItem(){

    return{

        atual:calcularItem(

            MOD_EDITOR.original

        ),

        novo:calcularItem(

            MOD_EDITOR.edicao

        )

    };

}
//==================================================
//          COMPARAR ATRIBUTOS
//==================================================

function compararAtributos(arma){

    if(!arma)

        return [];


    const atributos=[


        {
            id:"dano",
            nome:"Dano"
        },


        {
            id:"alcance",
            nome:"Alcance"
        },


        {
            id:"cadencia",
            nome:"Cadência"
        },


        {
            id:"perfuracao",
            nome:"Perfuração"
        },


        {
            id:"capacidade",
            nome:"Capacidade"
        },


        {
            id:"peso",
            nome:"Peso"
        }


    ];



    const lista=[];



    for(const atributo of atributos){


        if(arma[atributo.id]===undefined)

            continue;



        lista.push({

            nome:atributo.nome,

            valor:arma[atributo.id]

        });


    }



    return lista;

}

//==================================================
//            ARMA PREVIEW
//==================================================
function armaPreview(){

    return calcularArma(
        MOD_EDITOR.edicao
    );

}
//==================================================
// EVENTOS
//==================================================

function iniciarEventosMods(){

    DOM.busca.addEventListener(

        "input",

        e=>atualizarBusca(

            e.target.value

        )

    );

    DOM.filtro.addEventListener(

        "change",

        e=>atualizarFiltro(

            e.target.value

        )

    );

    DOM.btnAplicar.addEventListener(

        "click",

        aplicarMods

    );

    DOM.btnCancelar.addEventListener(

        "click",

        cancelarMods

    );

    DOM.btnRestaurar.addEventListener(

        "click",

        restaurarMods

    );

    DOM.btnRemover.addEventListener(

        "click",

        removerMod

    );

    DOM.btnFechar.addEventListener(

        "click",

        fecharEditorMods

    );

}

//==================================================
// INICIALIZAÇÃO
//==================================================

function iniciarMods(){

    iniciarDOMMods();

    iniciarCatalogoMods();

    iniciarEventosMods();

}

//==================================================
// UTILITÁRIOS
//==================================================

function clonarItem(item){

    if(!item)
        return null;

    return structuredClone(item);

}



function ligarEventosModal(){

    DOM.fechar.onclick=fecharEditorMods;

    DOM.cancelar.onclick=fecharEditorMods;

    DOM.aplicar.onclick=confirmarMods;

    DOM.restaurar.onclick=restaurarMods;

    DOM.remover.onclick=()=>{

        removerMod();

    };

    window.onkeydown=e=>{

        if(

            e.key==="Escape"

            &&

            MOD_EDITOR.aberto

        )

            fecharEditorMods();

    };

}

function itemEditando(){

    return MOD_EDITOR.edicao;

}

function itemOriginal(){

    return MOD_EDITOR.original;

}

function getTextoAlcance(arma){

    if(!arma)
        return "-";

    const min = arma.alcanceMin ?? arma.alcance?.min;
    const max = arma.alcanceMax ?? arma.alcance?.max;

    if(min != null && max != null)
        return `${min} - ${max} m`;

    if(max != null)
        return `${max} m`;

    if(min != null)
        return `${min} m`;

    return arma.alcance ?? "-";

}

const ARMOR_MOD_SLOTS=[

    "defesa",
    "sistema",
    "acessorio"

];
const SLOT_NOMES={

    // ARMAS

    mira:"Mira",
    boca:"Boca",
    cano:"Cano",
    corpo:"Corpo",
    empunhadura:"Empunhadura",
    carregador:"Carregador",
    coronha:"Coronha",
    acessorio:"Acessório",
    principal:"Principal",
    // ARMADURAS

    defesa:"Defesa",
    sistema:"Sistema"

};
const MOD_RARIDADES=[

    "comum",
    "incomum",
    "raro",
    "epico",
    "lendario"

];

const SLOT_STATUS={

    vazio:{

        nome:"VAZIO",

        classe:"vazio"

    },

    instalado:{

        nome:"INSTALADO",

        classe:"instalado"

    },

    selecionado:{

        nome:"SELECIONADO",

        classe:"selecionado"

    },

    bloqueado:{

        nome:"BLOQUEADO",

        classe:"bloqueado"

    }

};


//==================================================
//              USOS MODS
//==================================================
//==================================================
// USOS DOS MODS
//==================================================

function inicializarUsosMods(item){

    if(!item?.mods)
        return;

    item.estadoMods ??= {};

    for(const [slot,id] of Object.entries(item.mods)){

        if(!id)
            continue;

        const mod=buscarMod(id);

        if(!mod?.habilidade?.usos)
            continue;

        item.estadoMods[slot] ??= {

            usos:mod.habilidade.usos

        };

    }

}

function usosMod(item,slot){

    if(!item)
        return null;

    inicializarUsosMods(item);

    const id=item.mods?.[slot];

    if(!id)
        return null;

    const mod=buscarMod(id);

    if(!mod?.habilidade?.usos)
        return null;

    item.estadoMods ??= {};

    item.estadoMods[slot] ??= {

        usos:mod.habilidade.usos

    };

    return{

        atual:item.estadoMods[slot].usos,

        maximo:mod.habilidade.usos,

        restante:item.estadoMods[slot].usos,

        vazio:item.estadoMods[slot].usos<=0,

        completo:item.estadoMods[slot].usos>=mod.habilidade.usos

    };

}

function usarMod(item,slot){

    const dados=usosMod(item,slot);

    if(!dados || dados.vazio)
        return false;

    item.estadoMods[slot].usos=Math.max(

        0,

        item.estadoMods[slot].usos-1

    );

    salvarMods?.();

    return true;

}

function recuperarUsoMod(item,slot,quantidade=1){

    const dados=usosMod(item,slot);

    if(!dados)
        return false;

    item.estadoMods[slot].usos=Math.min(

        dados.maximo,

        item.estadoMods[slot].usos+quantidade

    );

    salvarMods?.();

    return true;

}

function restaurarUsosMods(item){

    if(!item?.mods)
        return;

    inicializarUsosMods(item);

    for(const slot of Object.keys(item.mods)){

        const dados=usosMod(item,slot);

        if(!dados)
            continue;

        item.estadoMods[slot].usos=dados.maximo;

    }

    salvarMods?.();

}

//==================================================
// HABILIDADES
//==================================================
function obterHabilidadeMod(item,slot){

    const id=item?.mods?.[slot];

    if(!id)
        return null;

    const mod=
        buscarItem("mods_armas",id)
        ??
        buscarItem("mods_armaduras",id);

    return mod?.habilidade ?? null;

}

function podeUsarMod(item,slot){

    const habilidade=obterHabilidadeMod(item,slot);

    if(!habilidade)
        return false;

    if(!habilidade.usos)
        return true;

    return usosMod(item,slot)?.atual>0;

}

function executarMod(item,slot){

    const real=findItem(item.uid);

    if(!real)

        return{

            sucesso:false,

            erro:"item"

        };

    const id=real.mods?.[slot];

    if(!id)

        return{

            sucesso:false,

            erro:"sem_mod"

        };

    const mod=
        buscarItem("mods_armas",id)
        ??
        buscarItem("mods_armaduras",id);

    if(!mod?.habilidade)

        return{

            sucesso:false,

            erro:"sem_habilidade"

        };

    if(mod.habilidade.usos){

        if(!usarMod(real,slot))

            return{

                sucesso:false,

                erro:"sem_usos"

            };

    }

    return{

        sucesso:true,

        mod,

        usos:usosMod(real,slot)

    };

}

function modsAtivos(item){

    if(!item?.mods)
        return [];

    const lista=[];

    for(const [slot,id] of Object.entries(item.mods)){

        if(!id)
            continue;

        const mod=
            buscarMod(id);

        if(!mod?.habilidade)
            continue;

        lista.push({

            id:mod.id,

            nome:mod.nome,

            slot,

            habilidade:mod.habilidade,

            usos:usosMod(item,slot) ?? {

                atual:mod.habilidade.usos ?? 0,

                maximo:mod.habilidade.usos ?? 0

            }

        });

    }

    return lista;

}
//==================================================
// USAR HABILIDADE
//==================================================

function usarHabilidadeItem(item){

    const ativa=habilidadeAtiva(item);

    if(!ativa)
        return;

    executarMod(item,ativa.slot);

    renderEquipamentos();

}

function recarregarHabilidades(item){

    restaurarUsosMods(item);

    renderEquipamentos();

}
function toast(msg){

    console.log(msg);

}
function habilidadeAtiva(item){

    if(!item)
        return null;

    const habilidades=modsAtivos(item);

    if(!habilidades.length)
        return null;

    if(

        !item.habilidadeAtiva ||

        !habilidades.some(

            h=>h.slot===item.habilidadeAtiva

        )

    ){

        item.habilidadeAtiva=habilidades[0].slot;

    }

    return habilidades.find(

        h=>h.slot===item.habilidadeAtiva

    ) ?? null;

}

function trocarHabilidade(item){

    if(!item)
        return;

    const habilidades=modsAtivos(item);

    if(habilidades.length<=1)
        return;

    let indice=habilidades.findIndex(

        h=>h.slot===item.habilidadeAtiva

    );

    indice=(indice+1+habilidades.length)%habilidades.length;

    item.habilidadeAtiva=

        habilidades[indice].slot;

    salvarMods?.();

    renderEquipamentos();

}
//==================================================
// EDITOR
//==================================================

function usarModAtual(slot){

    if(

        !usarMod(

            MOD_EDITOR.edicao,

            slot

        )

    ){

        toast(

            "Sem usos restantes."

        );

        return;

    }

    renderMods();

}

function restaurarTodosMods(){

    restaurarUsosMods(

        MOD_EDITOR.edicao

    );

    renderMods();

}

function formatarCreditos(valor){

    return `${

        Number(valor ?? 0)

            .toLocaleString("pt-BR")

    } CR`;

}
//==================================================
// EVENTOS
//==================================================

function registrarEventosMods(){

    const modal=document.getElementById("modalMods");

    const btnFechar=document.getElementById("btnFecharMods");

    btnFechar?.addEventListener(

        "click",

        fecharEditorMods

    );

    modal?.addEventListener(

        "click",

        e=>{

            if(e.target===modal)

                fecharEditorMods();

        }

    );

    document.addEventListener(

        "keydown",

        e=>{

            if(

                e.key==="Escape"

                &&

                MOD_EDITOR.aberto

            )

                fecharEditorMods();

        }

    );

}
function quantidadeMod(id){

    return ST0.mods?.inventario?.[id] ?? 0;

}




/*==================================================
SALVAR
==================================================*/

function salvarMods(){

    salvarSistemaST0(
        ST0_SAVE_KEYS.mods,
        ST0.mods
    );

}

/*==================================================
CARREGAR
==================================================*/

function carregarMods(){

    const dados=
        carregarSistemaST0(
            ST0_SAVE_KEYS.mods
        );

    if(!dados){

      ST0.mods={

    selecionado:null,

    instalados:{},

    inventario:{}

};

        return;

    }

    ST0.mods=dados;

    ST0.mods.selecionado ??= null;

    ST0.mods.instalados ??= {};

    console.log(
        "[ST0] Mods carregados."
    );

}

window.salvarMods=salvarMods;
window.carregarMods=carregarMods;

registrarEventosMods();

ligarEventosModal();


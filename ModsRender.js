//==================================================
// RENDER
//==================================================
function renderMods(){
console.log("RENDER");
console.log(structuredClone(MOD_EDITOR.edicao.mods));

    if(
        !MOD_EDITOR.aberto
        ||
        !MOD_EDITOR.edicao
    )
        return;

    renderItem();

    renderCatalogo();

    renderPainel();

    renderFooter();

}
//==================================================
// ARMA
//==================================================
function renderItemEditor(){

    console.log("RENDER ITEM");

    const item=MOD_EDITOR.edicao;

    if(!item)
        return;

    DOM.imagem.src=item.imagem;

    texto(DOM.nome,item.nome);

    texto(DOM.classe,item.subcategoria);

    texto(DOM.fabricante,item.fabricante);

    texto(DOM.calibre,item.calibre);

    console.log("ANTES RENDER SLOTS");

    renderSlotsMods();

    console.log("DEPOIS RENDER SLOTS");

}
//==================================================
// Slots
//==================================================
function renderSlotsMods(){

    inicializarMods(MOD_EDITOR.edicao);

    const slots=obterSlotsItem(MOD_EDITOR.edicao);

    console.log("SLOTS:", slots);

    if(DOM.totalInstalados){
        DOM.totalInstalados.textContent=
            slots.filter(slot=>MOD_EDITOR.edicao.mods?.[slot]).length;
    }

    DOM.slots.innerHTML =

        slots.map(slot=>{

            const id=MOD_EDITOR.edicao.mods?.[slot];

            const mod=buscarMod(id);

            return`

<button
class="mods-slot ${
    MOD_EDITOR.slot===slot
        ?"ativo"
        :""
}"
data-slot="${slot}">

<div class="mods-slot-info">

<div class="mods-slot-title">

${SLOT_NOMES[tipoSlot(slot)]}

</div>

<div class="mods-slot-mod">

${mod?.nome ?? "Vazio"}

</div>

</div>

</button>

`;

        }).join("");

    DOM.slots
        .querySelectorAll(".mods-slot")
        .forEach(btn=>{

            btn.onclick=()=>{

                selecionarSlot(btn.dataset.slot);

            };

        });

}

function criarSlot(slot){

    const arma=MOD_EDITOR.edicao;

    const btn=criar(

        "button",

        "mods-slot"

    );

    classe(

        btn,

        "ativo",

        MOD_EDITOR.slot===slot

    );

    const mod=

        buscarMod(

            arma.mods?.[slot]

        );

    btn.innerHTML=`

<div>${SLOT_NOMES[slot]}</div>

<small>${mod?.nome??SLOT_STATUS.vazio}</small>

`;

    btn.onclick=()=>{

        MOD_EDITOR.slot=slot;

        MOD_EDITOR.mod=null;

        renderMods();

    };

    return btn;

}
//==================================================
//  RENDER EFEITOS MOD
//==================================================
function renderEfeitosMod(mod){

    const bonus=mod?.bonus??{};


    const atributos={


        //=========================
        // ARMAS
        //=========================

        dano:"Dano",

        cadencia:"Cadência",
        cadenciaBonus:"Cadência",

        perfuracao:"Perfuração",
        perfuracaoBonus:"Perfuração",

        alcance:"Alcance",
        alcanceBonus:"Alcance",

        capacidade:"Capacidade",
        capacidadeBonus:"Capacidade",

        peso:"Peso",
        pesoBonus:"Peso",

        recuo:"Recuo",

        precisao:"Precisão",

        estabilidade:"Estabilidade",



        //=========================
        // ARMADURAS
        //=========================

        defesa:"Defesa",

        bonusAparar:"Aparar",

        bonusResistencia:"Resistência",

        bonusCarga:"Carga",

        mobilidade:"Mobilidade"

    };



    const lista=[];



    for(const [atributo,valor] of Object.entries(bonus)){


        if(

            Array.isArray(valor)

            ||

            typeof valor==="object"

        )

            continue;



        let texto;



        switch(atributo){



            case "dano":


                texto=`+${valor} nível`;


            break;



            case "peso":

            case "pesoBonus":


                texto=

                    `${valor>=0?"+":""}${valor} kg`;


            break;



            case "alcance":

            case "alcanceBonus":


                texto=

                    `${valor>=0?"+":""}${valor}`;


            break;



            default:


                texto=

                    `${valor>=0?"+":""}${valor}`;


            break;


        }



        lista.push(`

<div class="weapon-effect">


    <span>

        ${atributos[atributo]??atributo}

    </span>


    <strong class="${

        Number(valor)>=0

        ?"positivo"

        :"negativo"

    }">


        ${texto}


    </strong>


</div>

`);

    }



    if(mod.efeitos?.length){


        for(const efeito of mod.efeitos){


            lista.push(`

<div class="weapon-effect">


    <span>

        Efeito

    </span>


    <strong>

        ${efeito}

    </strong>


</div>

`);

        }


    }



    if(mod.habilidade){


        lista.push(`

<div class="weapon-effect habilidade">


    <span>

        Habilidade

    </span>


    <strong>

        ${mod.habilidade.usos

            ?

            `${mod.habilidade.usos} usos`

            :

            "Passiva"

        }

    </strong>


</div>

`);

    }



    if(!lista.length)


        return `

<div class="weapon-empty">

Nenhum bônus.

</div>

`;



    return lista.join("");

}
//==================================================
// CATÁLOGO
//==================================================

function renderCatalogo(){

    limpar(DOM.lista);

    const mods = filtrarMods();

    if(!mods.length){

        DOM.lista.append(

            vazio("Nenhuma modificação.")

        );

        return;

    }

    const instalado=

        MOD_EDITOR.edicao?.mods?.[

            MOD_EDITOR.slot

        ] ?? null;

    mods.forEach(mod=>{

        const card=criarCardMod(mod);

        if(mod.id===instalado)

            card.classList.add("selecionado");

        DOM.lista.append(card);

    });

}
//==================================================
//          OBTER SLOTS ITEM
//==================================================

function obterSlotsItem(item){

    if(!item)
        return [];


    if(item.categoria==="armaduras"){

        return item.slotsMods ?? [
            "defesa",
            "sistema",
            "acessorio"
        ];

    }


    if(item.categoria!=="armas")
        return [];

    if(item.subcategoria==="brancas"){
        return[
            "principal",
            "empunhadura",
            "acessorio"
        ];
    }


    const tipo =
    (
        item.tipo ??
        item.subcategoria ??
        ""
    )
    .toLowerCase();



    if(tipo.includes("pistola")){

        return[
            "mira",
            "boca",
            "cano",
            "carregador"
        ];

    }



    if(
        tipo.includes("revolver") ||
        tipo.includes("revólver")
    ){

        return[
            "mira",
            "boca",
            "cano",
            "empunhadura"
        ];

    }



    if(
        tipo.includes("rifle") ||
        tipo.includes("fuzil") ||
        tipo.includes("precisao") ||
        tipo.includes("precisão")
    ){

        return[
            "mira",
            "boca",
            "cano",
            "corpo",
            "empunhadura",
            "carregador",
            "coronha",
            "acessorio"
        ];

    }



    if(
        tipo.includes("smg") ||
        tipo.includes("submetralhadora")
    ){

        return[
            "mira",
            "boca",
            "cano",
            "corpo",
            "empunhadura",
            "carregador",
            "coronha"
        ];

    }



    if(tipo.includes("escopeta")){

        return[
            "mira",
            "boca",
            "cano",
            "coronha"
        ];

    }



    if(tipo.includes("metralhadora")){

        return[
            "mira",
            "boca",
            "cano",
            "corpo",
            "empunhadura",
            "carregador",
            "coronha",
            "acessorio"
        ];

    }



    if(
        tipo.includes("pesada") ||
        tipo.includes("lancador") ||
        tipo.includes("lançador")
    ){

        return[
            "mira",
            "cano",
            "corpo",
            "acessorio"
        ];

    }



    if(
        tipo.includes("arco")
    ){

        return[
            "mira",
            "corpo",
            "empunhadura",
            "acessorio"
        ];

    }



    if(
        tipo.includes("branca") ||
        tipo.includes("faca") ||
        tipo.includes("espada")
    ){

        return[
            "principal",
            "empunhadura",
            "acessorio"
        ];

    }



    return [];

}
//========================================
// Filtrar Mods
//========================================
function filtrarMods(){

    const item =
    MOD_EDITOR.edicao;


    if(!item)
        return [];


    const inventario =
    ST0.mods?.inventario ?? {};


    const categoria =
    MOD_EDITOR.categoria ?? "mods_armas";


    const slotAtual =
    MOD_EDITOR.slot?.toLowerCase();


    const instalado =
    item.mods?.[
        MOD_EDITOR.slot
    ] ?? null;


    return catalogoMods(categoria)
    .filter(mod=>{


        if(
            mod.slot?.toLowerCase() !== slotAtual
        )
            return false;



        if(
            !modCompativel(mod,item)
        )
            return false;



        if(
            MOD_EDITOR.filtro!=="todos"
            &&
            mod.classe!==MOD_EDITOR.filtro
        )
            return false;



        if(
            MOD_EDITOR.busca
            &&
            !mod.nome
                .toLowerCase()
                .includes(
                    MOD_EDITOR.busca.toLowerCase()
                )
        )
            return false;



        // mostra somente mods comprados
        if(
            mod.id!==instalado
            &&
            (inventario[mod.id] ?? 0)<=0
        )
            return false;



        for(
            const [slot,id]
            of Object.entries(
                item.mods ?? {}
            )
        ){

            if(
                slot!==MOD_EDITOR.slot
                &&
                id===mod.id
            )
                return false;

        }


        return true;


    });

}

//========================================
// CRIAR CARD
//========================================

function criarCardMod(mod){

    const card=criar(
        "button",
        "mod-card"
    );

    const instalado=

        MOD_EDITOR.edicao
            ?.mods?.[
                MOD_EDITOR.slot
            ]===mod.id;

    classe(
        card,
        "ativo",
        instalado
    );

    const possuiHabilidade=
        !!mod.habilidade;

    const usos=
        mod.habilidade?.usos;

    card.innerHTML=`

<div class="mod-card-header">

    <div class="mod-card-title">

        ${mod.nome}

    </div>

    <div class="mod-classe">

        Classe ${mod.classe ?? "-"}

    </div>

</div>

<div class="mod-card-middle">

    <div class="mod-preco">

        ${formatarCreditos(mod.preco)}

    </div>

    ${
        usos
        ?
`
<div class="mod-usos">

${usos} uso${usos>1?"s":""}

</div>
`
        :
        ""
    }

</div>

<div class="mod-card-desc">

    ${mod.descricao ?? "Sem descrição."}

</div>

${
    possuiHabilidade
    ?
`
<div class="mod-card-habilidade">

Habilidade Integrada

</div>
`
    :
    ""
}

<div class="mod-card-footer">

    ${renderEfeitosMod(mod)}

</div>

`;

    card.onclick=()=>{

        selecionarMod(mod.id);

    };

    return card;

}

//==================================================
// PAINEL
//==================================================
function renderPainel(){


    delete MOD_EDITOR.edicao.__calculado;


    if(MOD_EDITOR.original)

        delete MOD_EDITOR.original.__calculado;



    html(

        DOM.diagnostico,

        criarDiagnostico()

    );


    html(

        DOM.instalados,

        criarInstalados()

    );


    ligarEventosInstalados();



    if(
        MOD_EDITOR.slot
    ){

        const id=

            MOD_EDITOR.edicao
                ?.mods?.[
                    MOD_EDITOR.slot
                ];


        MOD_EDITOR.mod=

            id

                ?buscarMod(id)

                :null;


    }else{


        MOD_EDITOR.mod=null;


    }



    html(

        DOM.selecionado,

        criarSelecionado()

    );

}
//==================================================
//           CRIAR DIAGNÓSTICO
//==================================================

function criarDiagnostico(){

    const item=MOD_EDITOR.edicao;


    if(!item)

        return "";



    const arma=

        item.categoria==="armaduras"

        ?calcularArmadura(
            structuredClone(item)
        )

        :calcularArma(
            structuredClone(item)
        );



    const atributos=

        compararAtributos(
            arma
        );



    if(!atributos.length)

        return `

<div class="mods-empty">

Nenhum atributo encontrado.

</div>

`;



    return atributos.map(atributo=>`

<div class="mods-row">


<span>

${atributo.nome}

</span>


<strong>

${formatarValor(
    atributo.valor
)}

</strong>


</div>

`).join("");

}

//==================================================
//      LIGAR EVENTOS INSTALADOS
//==================================================

function ligarEventosInstalados(){

    document

        .querySelectorAll(".installed-remove")

        .forEach(btn=>{

            btn.onclick=()=>{

                removerMod(

                    btn.dataset.slot

                );

            };

        });

    document

        .querySelectorAll(".btn-usar-mod")

        .forEach(btn=>{

            btn.onclick=()=>{

                const slot=btn.dataset.slot;

                const efeito=executarMod(

                    MOD_EDITOR.edicao,

                    slot

                );

                if(!efeito.sucesso){

                    toast(

                        "Sem usos restantes."

                    );

                    return;

                }

                renderMods();

            };

        });

}

//==================================================
//          CRIAR SELECIONADO
//==================================================

function criarSelecionado(){

    const mod=MOD_EDITOR.mod;

    if(!mod)

        return vazio(

            "Nenhuma modificação selecionada."

        ).outerHTML;

    const usos=usosMod(

        MOD_EDITOR.edicao,

        MOD_EDITOR.slot

    );

    const habilidade=mod.habilidade;

    return`

<div class="mods-preview">

    <div class="mods-preview-nome">

        <b>${mod.nome}</b>

    </div>

    <div class="mods-preview-info">

        <span>Classe ${mod.classe}</span>

        <span>${formatarCreditos(mod.preco)}</span>

    </div>

    ${
        usos
        ?
`
    <div class="mods-preview-usos">

        Usos: <b>${usos.atual}/${usos.maximo}</b>

    </div>
`
        :
        ""
    }

    ${
        habilidade?.dano
        ?
`
    <div>

        <b>Dano:</b> ${habilidade.dano}

    </div>
`
        :
        ""
    }

    ${
        habilidade?.alcance
        ?
`
    <div>

        <b>Alcance:</b> ${habilidade.alcance}

    </div>
`
        :
        ""
    }

    ${
        habilidade?.duracao
        ?
`
    <div>

        <b>Duração:</b> ${habilidade.duracao} turno(s)

    </div>
`
        :
        ""
    }

    ${
        habilidade?.recarga
        ?
`
    <div>

        <b>Recarga:</b> ${habilidade.recarga}

    </div>
`
        :
        ""
    }

    <div class="mods-preview-desc">

        ${mod.descricao}

    </div>

</div>

`;

}
//==================================================
//           CRIAR EFEITOS
//==================================================

function criarEfeitos(){

    if(!MOD_EDITOR.mod)

        return `

<div class="mods-empty">

Selecione uma modificação.

</div>

`;

    const bonus=MOD_EDITOR.mod.bonus??{};

    const lista=Object.entries(bonus);

    if(!lista.length)

        return `

<div class="mods-empty">

Esta modificação não possui bônus.

</div>

`;

    return lista.map(([atributo,valor])=>`

<div class="mods-row">

<span>${formatarAtributo(atributo)}</span>

<strong>${formatarBonus(valor)}</strong>

</div>

`).join("");

}


//==================================================
//          RENDERFOOTER
//==================================================
function renderFooter(){

    const arma = MOD_EDITOR.edicao;

    const mod = MOD_EDITOR.mod;

    // Status removido

}

//==================================================
// HELPERS
//==================================================

const criar=(tag,classe)=>{

    const el=document.createElement(tag);

    if(classe)

        el.className=classe;

    return el;

};

const limpar=el=>

    el.replaceChildren();

const texto=(el,txt)=>

    el.textContent=txt??"";

const html=(el,txt)=>

    el.innerHTML=txt??"";

const classe=(el,c,v)=>

    el.classList.toggle(c,!!v);

const vazio=txt=>{

    const div=criar(

        "div",

        "mods-vazio"

    );

    texto(div,txt);

    return div;

};

function formatarAtributo(nome){

    const nomes={


        //=========================
        // ARMAS
        //=========================


        dano:"Dano",

        danoBonus:"Dano",


        cadencia:"Cadência",

        cadenciaBonus:"Cadência",


        perfuracao:"Perfuração",

        perfuracaoBonus:"Perfuração",


        alcance:"Alcance",

        alcanceBonus:"Alcance",


        capacidade:"Capacidade",

        capacidadeBonus:"Capacidade",


        peso:"Peso",

        pesoBonus:"Peso",


        recuo:"Recuo",


        precisao:"Precisão",


        estabilidade:"Estabilidade",


        recarga:"Recarga",



        //=========================
        // ARMADURAS
        //=========================


        defesa:"Defesa",


        bonusAparar:"Aparar",


        bonusResistencia:"Resistência",


        bonusCarga:"Carga",


        forcaMinima:"Força Mínima",


        mobilidade:"Mobilidade"


    };



    return nomes[nome]??nome;

}




//==================================================
//          FORMATAR VALORES
//==================================================
function formatarBonus(valor){


    if(typeof valor==="number"){


        return valor>0

            ? `+${valor}`

            : `${valor}`;


    }


    return valor;

}



//==================================================
//          FORMATAR VALORES
//==================================================

function formatarValor(valor){


    if(typeof valor==="number"){


        return Number.isInteger(valor)

            ?

            valor

            :

            valor.toFixed(2);


    }



    return valor;

}
//==================================================
//          RENDER BONUS MOD
//==================================================

function renderBonusMod(mod){

    const bonus=mod.bonus??{};

    const lista=[];


    for(const [nome,valor] of Object.entries(bonus)){


        if(

            typeof valor!=="number"

        )
            continue;



        lista.push(`

<div class="mods-bonus">

    <span>

        ${formatarAtributo(nome)}

    </span>


    <b class="${
        valor>=0
        ?"positivo"
        :"negativo"
    }">

        ${formatarBonus(
            formatarValor(valor)
        )}

        ${
            nome.includes("peso")
            ?" kg"
            :""
        }

    </b>

</div>

`);

    }



    if(!lista.length)

        return "";



    return `

<div class="mods-card-bonus">

${lista.join("")}

</div>

`;

}

//==================================================
//          RENDER EFEITOS MOD
//==================================================


function renderEfeitosModCard(mod){

    if(!mod.efeitos?.length)

        return "";



    return `

<div class="mods-card-effects">

    ${
        mod.efeitos.map(e=>`

        <div>

            ${e}

        </div>

        `).join("")
    }

</div>

`;

}

//==================================================
//          CRIAR INSTALADOS
//==================================================
function criarInstalados(){

    const item=MOD_EDITOR.edicao;


    if(!item?.mods)

        return`

<div class="mods-empty">

Nenhuma modificação instalada.

</div>

`;



    const lista=[];



    for(const slot of obterSlotsItem(item)){


        const id=item.mods[slot];


        if(!id)

            continue;



        const mod=buscarMod(id);



        if(!mod)

            continue;



        const usos=usosMod(
            item,
            slot
        );



        const bonus=Object.entries(
            mod.bonus??{}
        )

        .filter(([_,valor])=>

            typeof valor==="number"

        )

        .map(([atributo,valor])=>`


<div class="mods-bonus">


<span>

${formatarAtributo(
    atributo
)}

</span>


<strong class="${
    valor>=0
    ?"positivo"
    :"negativo"
}">


${

    atributo.includes("peso")

    ?

    `${valor>=0?"+":""}${valor} kg`

    :

    formatarBonus(valor)

}


</strong>


</div>


`)

.join("");



        const efeitos=

            mod.efeitos?.length

            ?

            mod.efeitos.map(e=>`


<div class="mods-effect">


${e}


</div>


`).join("")

            :

            "";



        lista.push(`

<div class="mods-card">


<div class="mods-card-top">


<div>

<b>

${mod.nome}

</b>

</div>


<div>

${SLOT_NOMES[slot] ?? slot}

</div>


</div>



<div class="mods-card-info">


<span>

Classe ${mod.classe}

</span>


<span>

${formatarCreditos(mod.preco)}

</span>


</div>



${

bonus

?

`

<div class="mods-card-bonus">

${bonus}

</div>

`

:

""

}



${

efeitos

?

`

<div class="mods-card-effects">

${efeitos}

</div>

`

:

""

}



${

usos

?

`

<div class="mods-card-usos">


<span>

Usos

</span>


<b>

${usos.atual}/${usos.maximo}

</b>


</div>

`

:

""

}



<div class="mods-card-desc">


${mod.descricao}


</div>



${

mod.habilidade

?

`

<div class="mods-card-actions">


<button

class="btn-usar-mod"

data-slot="${slot}"

${

usos && usos.vazio

?

"disabled"

:

""

}

>


${

usos && usos.vazio

?

"ESGOTADO"

:

"USAR"

}


</button>


</div>

`

:

""

}



</div>

`);

    }



    if(!lista.length)


        return`

<div class="mods-empty">

Nenhuma modificação instalada.

</div>

`;



    return lista.join("");

}
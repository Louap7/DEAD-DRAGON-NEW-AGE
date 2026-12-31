// =========================
// LOJA ENGINE - CORE STATE
// =========================

window.ST0 ??= {};

ST0.loja = {
    categoria: "armas",
    subCategoria: "todos",
    origem: "todas",
    carrinho: [],
};

// alias curto (evita dor futura)
const loja = ST0.loja;

// =========================
// INIT SAFE
// =========================

window.addEventListener("load", () => {
    console.log("[LOJA ENGINE] carregada");
});
// =========================
// CATÁLOGO SAFE ACCESS
// =========================

function getCatalogo() {
    return window.ST0_CATALOGO || {};
}

// =========================
// ITENS DA LOJA (FILTRO CENTRAL)
// =========================
function getItensLoja(){

    console.log("Categoria:", loja.categoria);
    console.log("Catálogo:", getCatalogo());
    console.log("Lista:", getCatalogo()[loja.categoria]);

    const catalogo=getCatalogo();

    const categoria=loja.categoria;

    const sub=
        loja.subCategoria||"todos";

    const origem=
        loja.origem||"todas";

    const lista=
        catalogo[categoria];

    if(!Array.isArray(lista)){

        console.warn(
            "[LOJA] categoria inválida:",
            categoria
        );

        return[];

    }

    let itens=[...lista];

    // =========================
    // SUBCATEGORIA
    // =========================

    if(sub!=="todos"){

        itens=itens.filter(item=>{

            const itemSub=
                (
                    item.subcategoria||
                    ""
                )
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g,"");

            return itemSub===

                sub
                    .toLowerCase()
                    .normalize("NFD")
                    .replace(/[\u0300-\u036f]/g,"");

        });

    }

    // =========================
    // ORIGEM
    // COMIDA / BEBIDA
    // =========================

    if(
        categoria==="consumiveis" &&
        (
            sub==="comida" ||
            sub==="bebida"
        ) &&
        origem!=="todas"
    ){

        itens=itens.filter(item=>{

            const itemOrigem=
                (
                    item.origem||
                    ""
                )
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g,"");

            const filtroOrigem=
                origem
                    .toLowerCase()
                    .normalize("NFD")
                    .replace(/[\u0300-\u036f]/g,"");

            return itemOrigem===filtroOrigem;

        });

    }

// =========================
// ANIMAIS
// =========================

if(categoria==="animais"){

    itens=itens.filter(item=>

        item.tipo==="animal" ||

        item.tipo==="treinamento" ||

        item.tipo==="equipamento"

    );

}

    // =========================
    // PATENTE
    // =========================

    itens=itens.filter(item=>

        podeAcessarItem(item)

    );

    console.log("ITENS FINAIS:",itens.length);

    return itens;

}
// =========================
// RENDER LOJA (CORE UI)
//===========================
function renderloja(itensOverride=null){

 

    const container=document.getElementById("lista-loja");

    if(!container)
        return;

    const itens=itensOverride??getItensLoja();

    container.innerHTML="";

    if(!Array.isArray(itens)||!itens.length){

        container.innerHTML="<p>Sem itens disponíveis.</p>";
        return;

    }

    const frag=document.createDocumentFragment();

    for(const item of itens){

        if(!item)
            continue;

        const nome=item.nome??item.name??item.titulo??"ITEM SEM NOME";
        const preco=item.preco??item.custo??0;

        const categoria=(item.categoria??"geral")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g,"");

        const subcategoria=(item.subcategoria??"")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g,"")
            .replace(/\s+/g,"-");

        const categoriaTexto={

            armas:"ARMAS",
            armaduras:"ARMADURAS",
            gadgets:"GADGETS",
            consumiveis:"CONSUMÍVEIS",
            municoes:"MUNIÇÕES",
            animais:"ANIMAIS",
            vestuario:"VESTUÁRIO",

            mods_armas:"MODS DE ARMAS",
            mods_armaduras:"MODS DE ARMADURAS",

            modificacoes:"MODIFICAÇÕES CORPORAIS"

        }[categoria]??categoria.toUpperCase();



        const classeVisual={

            armas:"arma",
            armaduras:"armadura",
            gadgets:"gadget",
            consumiveis:"consumivel",
            municoes:"municao",
            animais:"animal",
            vestuario:"vestuario",

            mods_armas:"mod",
            mods_armaduras:"mod",
            modificacoes:"modificacoes"

        }[categoria]??"geral";



        let classeOrigem="";

        if(item.origem){

            classeOrigem="origem-"+item.origem
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g,"")
                .replace(/[^a-z0-9]+/g,"-")
                .replace(/^-|-$/g,"");

        }



        const div=document.createElement("div");

        div.className=`
item-loja
${classeVisual}
categoria-${categoria}
subcategoria-${subcategoria}
${classeOrigem}
`;

        div.dataset.categoria=categoria;
        div.dataset.subcategoria=subcategoria;
        div.dataset.origem=item.origem??"";



        div.innerHTML=`

<div class="item-header">

<span class="item-tipo">

${categoriaTexto}

</span>


<strong>

${nome}

</strong>

</div>


<div class="item-conteudo">

${renderImagem(item,"loja")}

${renderConteudo(item,"loja")}

</div>


<div class="item-preco">

PREÇO:

<strong>

${preco} CR

</strong>

</div>


<div class="item-acoes">

<input
type="number"
min="1"
value="1"
>


<button class="btn-comprar">

Comprar

</button>


<button class="btn-carrinho">

Carrinho

</button>


</div>

`;



        const input=div.querySelector("input");


        const qtd=()=>Math.max(
            1,
            parseInt(input.value)||1
        );



        div.querySelector(".btn-comprar").onclick=()=>{

            comprarItem?.(
                item.id,
                qtd()
            );

        };



        div.querySelector(".btn-carrinho").onclick=()=>{

            adicionarAoCarrinho?.(
                item,
                qtd()
            );

        };



        frag.appendChild(div);

    }


    container.appendChild(frag);

       atualizarCreditos();
    atualizarPesoCarrinhoUI();

}
// =========================
// DETALHES DO ITEM (SAFE)
// =========================
function renderDetalhesItem(item){

    if(!item)
        return "";


    const categoria =
        item.categoria ??
        item.tipo ??
        "geral";



    switch(categoria){


        case "armas":

            return window.renderArma
                ? window.renderArma(item)
                : renderGenericoItem(item);



        case "armaduras":

            return window.renderArmadura
                ? window.renderArmadura(item)
                : renderGenericoItem(item);



        case "consumiveis":

            return window.renderConsumivel
                ? window.renderConsumivel(item)
                : renderGenericoItem(item);



        case "municoes":

            return window.renderMunicao
                ? window.renderMunicao(item)
                : renderGenericoItem(item);



        case "mods_armas":

            return window.renderModificacao
                ? window.renderModificacao(item)
                : renderGenericoItem(item);



        case "mods_armaduras":

            return window.renderModificacao
                ? window.renderModificacao(item)
                : renderGenericoItem(item);



        case "modificacoes":

            return window.renderModificacaoCorporal
                ? window.renderModificacaoCorporal(item)
                : renderGenericoItem(item);



        case "vestuario":

            return renderGenericoItem(item);



        case "animais":


            if(
                item.subcategoria==="treinamentos" &&
                window.renderTreinamentoAnimal
            ){

                return window.renderTreinamentoAnimal(item);

            }



            if(
                item.subcategoria==="equipamentos" &&
                window.renderEquipamentoAnimal
            ){

                return window.renderEquipamentoAnimal(item);

            }



            return window.renderAnimal
                ? window.renderAnimal(item)
                : renderGenericoItem(item);




        case "gadgets":


            if(
                item.subcategoria==="drones" &&
                window.renderDrone
            ){

                return window.renderDrone(item);

            }



            return window.renderGadget
                ? window.renderGadget(item)
                : renderGenericoItem(item);



        default:

            return renderGenericoItem(item);


    }

}
// ==========================
//       RenderGenerico
// ==========================
function renderGenericoItem(item){

    return `
        <div class="item-info">

            ${item.nome 
                ? `<h4>${item.nome}</h4>`
                : ""}

            ${item.peso != null
                ? `<div>Peso: ${item.peso}</div>`
                : ""}

            ${item.efeito
                ? `<div>Efeito: ${item.efeito}</div>`
                : ""}

            ${item.descricao
                ? `<p>${item.descricao}</p>`
                : ""}

        </div>
    `;
}
// =========================
// CARRINHO
// =========================
function adicionarAoCarrinho(item, quantidade = 1){

    if(!item)
        return;


    loja.carrinho ??= [];


    for(let i = 0; i < quantidade; i++){

        loja.carrinho.push({

            ...structuredClone(item),

            quantidade:1,

            uid:
                crypto.randomUUID?.()
                ??
                (Date.now()+Math.random())

        });

    }


    renderCarrinho();

    atualizarPesoCarrinhoUI();

}

function limparCarrinho() {
    loja.carrinho = [];
    renderCarrinho();
    atualizarPesoCarrinhoUI();
}
// ==================================================
// CALCULAR PESO DO CARRINHO
// ==================================================

function calcularPesoCarrinho(){


    const carrinho =
        ST0.loja.carrinho ?? [];



    return carrinho.reduce(

        (total,item)=>{


            const peso =
                item.peso ?? 0;



            const qtd =
                item.quantidade ?? 1;



            return total +
                (peso * qtd);



        },

        0

    );


}

// ==================================================
// ATUALIZAR PESO UI
// ==================================================

function atualizarPesoCarrinhoUI(){


    const peso =
        calcularPesoCarrinho();




    const elemento =
        document.getElementById(
            "peso-carrinho"
        );




    if(elemento){


        elemento.textContent =

            `${peso.toFixed(2)} kg`;


    }


}

// =========================
// RENDER CARRINHO
// =========================
function renderCarrinho(){

    const container=
        document.getElementById(
            "lista-carrinho"
        );

    const totalEl=
        document.getElementById(
            "total-carrinho"
        );

    if(!container||!totalEl)
        return;

    const carrinho=
        loja.carrinho??[];

    container.innerHTML="";

    let total=0;

    const grupos=[];

    carrinho.forEach(item=>{

        total+=item.preco??0;

        const empilhar=

            ![
                "arma",
                "armadura",
                "animal"
            ].includes(item.tipo);

        if(!empilhar){

            grupos.push({
                item,
                quantidade:1
            });

            return;

        }

        const existente=
            grupos.find(g=>

                g.item.id===item.id

            );

        if(existente){

            existente.quantidade++;

        }else{

            grupos.push({

                item,

                quantidade:1

            });

        }

    });

    grupos.forEach(grupo=>{

        const item=
            grupo.item;

        const preco=
            (item.preco??0)
            *
            grupo.quantidade;

        const div=
            document.createElement("div");

        div.className="item-carrinho";

        div.innerHTML=`

            <div class="item-carrinho-info">

                <strong>

                    ${item.nome}

                    ${
                        grupo.quantidade>1
                        ?
                        `<small>x${grupo.quantidade}</small>`
                        :
                        ""
                    }

                </strong>

                <span>

                    ${preco.toLocaleString("pt-BR")} CR

                </span>

            </div>

            <button>

                Remover

            </button>

        `;

        div.querySelector("button").onclick=()=>{

            if(grupo.quantidade>1){

                const indice=
                    carrinho.findIndex(i=>

                        i.id===item.id

                    );

                if(indice!==-1)
                    carrinho.splice(indice,1);

            }else{

                const indice=
                    carrinho.indexOf(item);

                if(indice!==-1)
                    carrinho.splice(indice,1);

            }

            renderCarrinho();

            atualizarPesoCarrinhoUI();

        };

        container.appendChild(div);

    });

    totalEl.textContent=

        total.toLocaleString("pt-BR");

}

// ==========================
// COMPRAR ITEM
// ==========================
function comprarItem(id,quantidade=1){

    const item=getItensLoja().find(i=>i.id===id);

    if(!item)
        return alert("Item não encontrado.");

    if(!podeAcessarItem(item))
        return alert("Patente insuficiente.");

    quantidade=Math.max(
        1,
        parseInt(quantidade)||1
    );

    const total=(item.preco??0)*quantidade;

    if(!podeComprar(total))
        return mostrarPopupCredito("CRÉDITOS INSUFICIENTES");

    if(!pagarCompra(total))
        return mostrarPopupCredito("ERRO NO PAGAMENTO","perda");

    mostrarPopupCredito(
        `CRÉDITOS UTILIZADOS<br><br>- ${total} CR`,
        "perda"
    );

    entregarItemLoja(item,quantidade);

    salvarAnimais?.();
    salvarEquipamentos?.();
    salvarMods?.();

    atualizarCreditos();

    renderEquipamentos?.();
    renderAnimais?.();
    renderListaModificacoes?.();
    renderloja();

}
//===============================
//EntregarItem
//=========================
function entregarItemLoja(item,quantidade=1){

    garantirAnimais();

    for(let i=0;i<quantidade;i++){

        if(item.categoria==="animais"){

            if(item.tipo==="animal")
                adicionarCompanheiro(structuredClone(item));

            else if(item.tipo==="treinamento"){

                ST0.animais.treinamentos??=[];

                ST0.animais.treinamentos.push({
                    ...structuredClone(item),
                    uid:crypto.randomUUID?.()??Date.now()+"-"+Math.random(),
                    idOriginal:item.id
                });

            }

            else if(item.tipo==="equipamento"){

                ST0.animais.equipamentos??=[];

                ST0.animais.equipamentos.push({
                    ...structuredClone(item),
                    uid:crypto.randomUUID?.()??Date.now()+"-"+Math.random(),
                    idOriginal:item.id
                });

            }

            continue;

        }


        if(
            item.categoria==="mods_armas" ||
            item.categoria==="mods_armaduras"
        ){

            ST0.mods??={};
            ST0.mods.inventario??={};

            ST0.mods.inventario[item.id]??=0;
            ST0.mods.inventario[item.id]++;

            continue;

        }

if(item.categoria==="modificacoes"){

    adicionarModificacaoInventario(
        item.id
    );

    continue;

}


        adicionarItem(
            structuredClone(item)
        );

    }

}
// ==========================
// CRIAR ITEM DO INVENTÁRIO
// ==========================

function criarItemInventario(item){

    if(!item)
        return null;

    return {

        ...structuredClone(item),

        // ID único da cópia
        uid:
            crypto.randomUUID?.()
            ??
            (
                Date.now()
                + "_"
                + Math.random()
                    .toString(36)
                    .substring(2)
            ),

        // ID original do catálogo
        idOriginal:
            item.id,

        // Estado inicial
        equipado:false,

        // Cada unidade é individual
        quantidade:1
    };
}


// =========================
// FINALIZAR COMPRA
// =========================
function finalizarCompra(){

    const carrinho =
        loja.carrinho ?? [];

    if(!carrinho.length)
        return;

    for(const item of carrinho){

        if(!podeAcessarItem(item)){

            alert(
                `${item.nome} exige patente superior.`
            );

            return;

        }

    }

    const total =
        carrinho.reduce(

            (soma,item)=>

                soma+

                (item.preco ?? 0)*
                (item.quantidade ?? 1),

            0

        );

    if(!podeComprar(total)){

        mostrarPopupCredito(
            "SALDO INSUFICIENTE"
        );

        return;

    }

    if(!pagarCompra(total)){

        alert(
            "Erro ao processar pagamento."
        );

        return;

    }

    mostrarPopupCredito(

        `-${total} CRÉDITOS`

    );

    ST0.equipamentos ??= {};
    ST0.equipamentos.itens ??= [];

    garantirAnimais();

    for(const item of carrinho){

        entregarItemLoja(

            item,

            item.quantidade ?? 1

        );

    }

    loja.carrinho = [];

    renderCarrinho();

    atualizarPesoCarrinhoUI?.();

    atualizarCreditos();

    salvarAnimais?.();

    salvarEquipamentos?.();

    salvarMods?.();

    renderEquipamentos?.();
    

    renderAnimais?.();

    renderloja();

}
// =========================
// CREDITOS UI
// =========================
function atualizarCreditos(){

    const banco = document.getElementById("bankCarteira");
    const loja  = document.getElementById("creditos-loja");

    if(banco && loja){

        loja.textContent = banco.textContent;

    }

}
// =========================
// INIT LOJA
// =========================
function initloja(){

    console.log("[LOJA ENGINE] init");


    ST0.equipamentos ??= {};


    ST0.equipamentos.itens ??= [];


    ST0.equipamentos.creditos ??= 1000;


    ST0.equipamentos.banco ??= {

        limite:10000,

        divida:0

    };



    loja.categoria="armas";

    loja.subCategoria="todos";



    const wait=setInterval(()=>{


        if(!window.ST0_CATALOGO)

            return;



        clearInterval(wait);


renderloja();


atualizarSubcategorias();


iniciarEventosLoja();


initInventarioTabs();

    },50);

}

// =========================
// EVENTOS (TABS + SUB)
// =========================

function aplicarTemaLoja(categoria){

    const esquerda =
        document.querySelector(".loja-esquerda");


    if(!esquerda)
        return;


    esquerda.classList.remove(
        "arsenal",
        "tecnologia",
        "medico",
        "bio",
        "store",
        "deposito"
    );


    switch(categoria){


        case "armas":
            esquerda.classList.add("arsenal");
            break;


        case "gadgets":
            esquerda.classList.add("tecnologia");
            break;


        case "consumiveis":
            esquerda.classList.add("medico");
            break;


        case "animais":
            esquerda.classList.add("bio");
            break;


        case "vestuario":
            esquerda.classList.add("store");
            break;


        case "municoes":
            esquerda.classList.add("deposito");
            break;


        case "armaduras":
            esquerda.classList.add("protecao");
            break;

    }

}
// =========================
// SUBCATEGORIAS (FIX)
// =========================
function atualizarSubcategorias(){

    const categoria =
        ST0.loja.categoria;



    // =========================
    // ESCONDE TODAS
    // =========================

    document
    .querySelectorAll(".subcategorias")
    .forEach(div=>{

        div.style.display="none";

    });



    const atual =
        document.getElementById(
            `sub-${categoria}`
        );


    if(!atual)
        return;



    atual.style.display="flex";



    // =========================
    // BOTÕES SUBCATEGORIA
    // =========================

    const botoes =
        atual.querySelectorAll(
            "button[data-sub]"
        );



    botoes.forEach(btn=>{


        btn.onclick=function(){


            const sub =
                this.dataset.sub;



            ST0.loja.subCategoria =
                sub;



            ST0.loja.origem =
                "todas";



            atualizarOrigemConsumiveis();



            salvarLoja?.();


            renderloja();



            botoes.forEach(b=>{

                b.classList.remove(
                    "active"
                );

            });


            this.classList.add(
                "active"
            );


        };


    });



    atualizarOrigemConsumiveis();


}




// =========================================================
// MOSTRA ORIGENS DE COMIDA / BEBIDA
// =========================================================


function atualizarOrigemConsumiveis(){


    const comida =
        document.getElementById(
            "origens-comidas"
        );


    const bebida =
        document.getElementById(
            "origens-bebidas"
        );



    if(comida)
        comida.style.display="none";


    if(bebida)
        bebida.style.display="none";



    if(
        ST0.loja.categoria !== "consumiveis"
    )
        return;



    if(
        ST0.loja.subCategoria === "comida"
        &&
        comida
    ){

        comida.style.display="flex";

        configurarBotoesOrigem(comida);

    }



    if(
        ST0.loja.subCategoria === "bebida"
        &&
        bebida
    ){

        bebida.style.display="flex";

        configurarBotoesOrigem(bebida);

    }


}




// =========================================================
// BOTÕES DE ORIGEM
// =========================================================


function configurarBotoesOrigem(container){


    container
    .querySelectorAll(
        "button[data-origem]"
    )
    .forEach(btn=>{


        btn.onclick=function(){


            ST0.loja.origem =
                this.dataset.origem;



            container
            .querySelectorAll("button")
            .forEach(b=>{

                b.classList.remove(
                    "active"
                );

            });



            this.classList.add(
                "active"
            );



            salvarLoja?.();


            renderloja();


        };


    });



}
function filtrarLoja() {

    const campo = document.getElementById("shopSearchInput");

    if (!campo) return;

    const termo = campo.value
        .trim()
        .toLowerCase();


    // =========================================
    // SEM PESQUISA
    // Mantém o filtro normal da loja
    // =========================================

    if (!termo) {

        renderloja(
            getItensLoja()
        );

        return;
    }


    // =========================================
    // PESQUISA GLOBAL
    // =========================================

    const catalogo = getCatalogo();

    let itens = [];


    // Percorre TODAS as categorias do catálogo
    Object.values(catalogo).forEach(lista => {

        if (!Array.isArray(lista)) return;

        itens.push(...lista);

    });


    // =========================================
    // REMOVE ITENS QUE O AGENTE NÃO PODE ACESSAR
    // =========================================

    itens = itens.filter(item =>
        podeAcessarItem(item)
    );


    // =========================================
    // PESQUISA
    // =========================================

    itens = itens.filter(item => {

        const nome =
            String(item.nome || "")
                .toLowerCase();

        const descricao =
            String(
                item.descricao ||
                item.desc ||
                ""
            ).toLowerCase();

        const tipo =
            String(item.tipo || "")
                .toLowerCase();

        const categoria =
            String(item.categoria || "")
                .toLowerCase();

        const subcategoria =
            String(item.subcategoria || "")
                .toLowerCase();


        return (
            nome.includes(termo) ||
            descricao.includes(termo) ||
            tipo.includes(termo) ||
            categoria.includes(termo) ||
            subcategoria.includes(termo)
        );

    });


    // =========================================
    // RENDERIZA RESULTADOS
    // =========================================

    renderloja(itens);

}

function renderFiltros(){

    const container =
        document.getElementById(
            "filtros"
        );


    if(!container)
        return;



    const itens =
        ST0_CATALOGO[loja.categoria] || [];



    const subcategorias = [

        ...new Set(

            itens
            .map(item=>item.subcategoria)
            .filter(Boolean)

        )

    ];



    // =========================
    // ORIGENS
    // COMIDA / BEBIDA
    // =========================


    let origens=[];



    if(
        loja.categoria === "consumiveis" &&
        (
            loja.subCategoria === "comida" ||
            loja.subCategoria === "bebida"
        )
    ){


        origens=[


            ...new Set(

                itens

                .filter(item=>{

                    return (

                        item.subcategoria ===
                        loja.subCategoria

                    );

                })

                .map(item=>
                    item.origem
                )

                .filter(Boolean)


            )


        ].sort();



    }





    container.innerHTML = `


    <div class="filtros-subcategorias">


        <button

            class="sub-filtro 
            ${
                loja.subCategoria === "todos"
                ? "active"
                : ""
            }"

            onclick="trocarFiltro('todos')"

        >

            Todos

        </button>



        ${
            subcategorias.map(sub=>`


                <button

                    class="
                    sub-filtro

                    ${
                    loja.subCategoria === sub
                    ? "active"
                    : ""
                    }

                    "

                    onclick="trocarFiltro('${sub}')"

                >

                    ${sub}

                </button>


            `).join("")
        }



    </div>





    ${
        (
            loja.categoria === "consumiveis" &&
            (
                loja.subCategoria === "comida" ||
                loja.subCategoria === "bebida"
            )
        )

        ?

        `


        <div class="filtros-origem">


            <button

                class="
                ${
                loja.origem === "todas"
                ? "active"
                : ""
                }
                "

                onclick="trocarOrigem('todas')"

            >

                Todas

            </button>



            ${
                origens.map(origem=>`


                    <button

                        class="
                        ${
                        loja.origem === origem
                        ? "active"
                        : ""
                        }
                        "

                        onclick="trocarOrigem('${origem}')"

                    >

                        ${origem}

                    </button>


                `).join("")
            }



        </div>


        `

        :

        ""

    }



    `;


}

function trocarFiltro(sub){


    if(!ST0.loja)
        return;



    ST0.loja.subCategoria =
        sub;



    // limpa origem ao trocar categoria

    ST0.loja.origem =
        "todas";



    document
    .querySelectorAll(".sub-filtro")
    .forEach(btn=>{


        btn.classList.remove(
            "active"
        );


    });



    const ativo =
        document.querySelector(
            `[onclick="trocarFiltro('${sub}')"]`
        );



    if(ativo)
        ativo.classList.add(
            "active"
        );



    renderFiltros();

    renderloja();


}

function obterCatalogoCompleto(){

    if(!window.ST0_CATALOGO)
        return [];


    return Object
    .values(ST0_CATALOGO)
    .flat();

}
// =========================
// PATENTES ST0
// =========================
const PATENTE_NIVEL = {

    NOVATO:0,
    RECRUTA:1,
    OPERATIVO:2,
    EXPERIENTE:3,
    VETERANO:4,
    ELITE:5,
    LENDARIO:6

};
function podeAcessarItem(item){

    if(!item)
        return false;


    if(!item.patente)
        return true;



    const patenteAgente =
        String(
            ST0.agente?.patente ??
            "novato"
        )
        .toUpperCase();



    const patenteItem =
        String(item.patente)
        .toUpperCase();



    const nivelAgente =
        PATENTE_NIVEL[patenteAgente];



    const nivelitem =
        PATENTE_NIVEL[patenteItem];



    if(nivelAgente == null){

        console.warn(
            "[PATENTE] agente sem nível:",
            patenteAgente
        );

        return false;

    }



    if(nivelitem == null){

        console.warn(
            "[PATENTE] item sem nível:",
            patenteItem,
            item.nome
        );

        return false;

    }



    return nivelAgente >= nivelitem;

}
//==================================================
// FILTRO POR ORIGEM
//==================================================
window.trocarOrigem=function(origem){

    ST0.loja.origem=origem;

    salvarLoja?.();

    renderFiltros();

    renderloja();

};

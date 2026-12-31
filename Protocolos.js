// ==================================================
// ST0 - PROTOCOLOS UI
// BLOCO 1
// Inicialização • Selects • Filtros
// ==================================================


let categoriaProtocolosAtual = "todos";

let categoriaCompradosAtual = "todos";

// ==================================================
// INIT PROTOCOLOS UI
// ==================================================

function initProtocolos(){


    ST0.protocolos ??= {};



    requestAnimationFrame(()=>{


        // =========================
        // CARREGAMENTO
        // =========================

        carregarProtocolos?.();



        garantirProtocolos?.();




        // =========================
        // SINCRONIZA RECURSOS
        // =========================

        sincronizarRecursosPatente?.();



        recalcularPP?.();


        recalcularFoco?.();





        // =========================
        // SINCRONIZA UI
        // =========================

        sincronizarProtocolosUI?.();



        atualizarSelectMatriz?.();



        atualizarSelectCategoriaMatriz?.();



        atualizarFocoUI?.();





        // =========================
        // RENDERS
        // =========================

        renderProtocolos?.();



        renderProtocolosComprados?.();



        renderProtocolosAtivos?.();




        atualizarPainelProtocolos?.();




        console.log(
            "[ST0] Protocolos UI inicializada."
        );



    });


}


window.initProtocolos =
initProtocolos;
// ==================================================
// FORMATAR TEXTO
// ==================================================

function formatarCategoria(cat){


    if(!cat)

        return "";



    return cat

        .toLowerCase()

        .split(" ")

        .map(
            palavra =>
            palavra.charAt(0)
            .toUpperCase()
            +
            palavra.slice(1)
        )

        .join(" ");


}



window.formatarCategoria =
formatarCategoria;

// ==================================================
// FILTRO CATÁLOGO
// ==================================================
function filtrarProtocolos(cat){

    categoriaProtocolosAtual = cat;


    const catalogo =
        document.getElementById(
            "painel-catalogo"
        );


    const comprados =
        document.getElementById(
            "aba-protocolos-comprados"
        );



    if(cat === "comprados"){


        if(catalogo)
            catalogo.style.display = "none";


        if(comprados)
            comprados.style.display = "block";


        renderProtocolosComprados?.();


        return;

    }



    if(catalogo)
        catalogo.style.display = "block";


    if(comprados)
        comprados.style.display = "none";



    renderProtocolos?.();


}


window.filtrarProtocolos =
filtrarProtocolos;
// ==================================================
// FILTRO BANCO ADQUIRIDO
// ==================================================
function filtrarComprados(cat){

    categoriaCompradosAtual = cat;

    renderProtocolosComprados();

}

window.filtrarComprados =
filtrarComprados;


// ==================================================
// SELECT MATRIZ OPERACIONAL
// ==================================================

function atualizarSelectMatriz(){



    garantirProtocolos();



    const select =

        document.getElementById(
            "selectMatriz"
        );



    if(!select)

        return;



    select.value =

        ST0.protocolos.matriz;



}

window.atualizarSelectMatriz =
atualizarSelectMatriz;

// ==================================================
// ALTERAR MATRIZ PELO SELECT
// ==================================================

function alterarMatrizUI(valor){



    alterarMatriz?.(valor);



    atualizarSelectMatriz();



    atualizarPainelProtocolos();

atualizarPainelAnaliseProtocolos?.();

}



window.alterarMatrizUI =
alterarMatrizUI;

// ==================================================
// SELECT CATEGORIA MATRIZ
// ==================================================

function atualizarSelectCategoriaMatriz(){



    garantirProtocolos();



    const select =

        document.getElementById(
            "categoriaMatriz"
        );



    if(!select)

        return;





    select.value =

        ST0.protocolos
        .categoriaMatriz ?? "";



}



window.atualizarSelectCategoriaMatriz =
atualizarSelectCategoriaMatriz;

// ==================================================
// ALTERAR CATEGORIA ESPECIALIZADA
// ==================================================

function alterarCategoriaMatrizUI(valor){



    window.alterarCategoriaMatriz?.(valor);



    atualizarSelectCategoriaMatriz();



    renderProtocolos();



    renderProtocolosComprados();



}

window.alterarCategoriaMatrizUI =
alterarCategoriaMatrizUI;

// ==================================================
// SINCRONIZAR TODOS OS SELECTS
// ==================================================

function sincronizarProtocolosUI(){



    garantirProtocolos();



    atualizarSelectMatriz();



    atualizarSelectCategoriaMatriz();



    atualizarPainelProtocolos();



    atualizarFocoUI?.();



}



window.sincronizarProtocolosUI =
sincronizarProtocolosUI;
// ==================================================
// ST0 - PROTOCOLOS UI
// BLOCO 2
// Renderização
// ==================================================

// ==================================================
// RENDER CATÁLOGO DISPONÍVEL
// ==================================================
function renderProtocolos(){

    const container =
        document.getElementById(
            "lista-protocolos"
        );


    if(!container)
        return;



    const dados =
        getProtocolos();



    const comprados =
        new Set(
            ST0.protocolos?.comprados ?? []
        );



    const fragment =
        document.createDocumentFragment();



    let total = 0;



    for(
        const [categoria, protocolos]
        of Object.entries(dados)
    ){


        if(!Array.isArray(protocolos))
            continue;



        if(
            categoriaProtocolosAtual !== "todos"

            &&

            categoriaProtocolosAtual !== categoria
        )
            continue;



        protocolos.forEach(proto=>{


            if(comprados.has(proto.id))
                return;



            const wrapper =
                document.createElement(
                    "div"
                );


            wrapper.innerHTML =
                criarCardProtocolo(
                    {
                        ...proto,
                        categoria
                    },
                    false
                );


            fragment.appendChild(
                wrapper.firstElementChild
            );


            total++;

        });

    }



    container.innerHTML = "";



    if(total){

        container.appendChild(
            fragment
        );

    }else{

        container.innerHTML =
        `
        <div class="vazio-protocolos">
            NENHUM PROTOCOLO DISPONÍVEL
        </div>
        `;

    }

}


window.renderProtocolos =
renderProtocolos;
// ==================================================
// RENDER BANCO ADQUIRIDO
// ==================================================

function renderProtocolosComprados(){

    const container=
        document.getElementById(
            "lista-protocolos-comprados"
        );

    if(!container)
        return;

    const dados=
        getProtocolos();

    const comprados=
        new Set(
            ST0.protocolos?.comprados ?? []
        );

    const lista=[];

    for(const [categoria,protocolos] of Object.entries(dados)){

        if(!Array.isArray(protocolos))
            continue;

        protocolos.forEach(proto=>{

            if(!comprados.has(proto.id))
                return;

            const estado=
                ensureProtocoloState(proto.id);

            lista.push({

                ...proto,

                categoria,

                origem:
                    estado.origem
                    ?? "compra"

            });

        });

    }

    container.innerHTML=

        lista.length

        ?

        lista
        .map(proto=>

            criarCardProtocolo(
                proto,
                true
            )

        )
        .join("")

        :

        `
        <div class="vazio-protocolos">
            NENHUM PROTOCOLO ADQUIRIDO
        </div>
        `;

}

window.renderProtocolosComprados =
renderProtocolosComprados;

// ==================================================
// RENDER SLOTS ATIVOS
// BARRA LATERAL
// ==================================================

function renderProtocolosAtivos(){

    const container=document.getElementById("slots-protocolos");
    if(!container)return;

    const ativos=ST0.protocolos?.ativos??[];

    container.innerHTML="";

    if(!ativos.length){

        container.innerHTML=`
        <div class="slot-protocolo-vazio">
            NENHUM PROTOCOLO EQUIPADO
        </div>`;

        return;

    }

    let html="";

    ativos.forEach(id=>{

        const proto=buscarProtocolo?.(id);
        if(!proto)return;

        const estado=ensureProtocoloState?.(id);
const grausAtivos=[];

estado?.comprados?.forEach((comprado,index)=>{

    if(
        comprado &&
        proto.graus?.[index]
    ){

        grausAtivos.push({

            grau:index+1,

            dados:proto.graus[index],

            ativo:
            estado.ativos?.[index] ?? false

        });

    }

});
        const categoria=(proto.categoria??"geral")
            .toLowerCase()
            .replace(/\s+/g,"-");

        const imagem=`img/protocolos/${
            proto.imagem
                ?(/\.(png|jpe?g|webp|gif|svg|avif)$/i.test(proto.imagem)
                    ?proto.imagem
                    :`${proto.imagem}.webp`)
                :"default.webp"
        }`;

        html+=`
        <article class="slot-protocolo categoria-${categoria}">

            <div class="slot-glow"></div>

            <img
            class="slot-imagem"
            src="${imagem}"
            alt="${proto.nome??"PROTOCOLO"}"
            loading="lazy">

            <div class="slot-info">

                <div class="slot-nome">${proto.nome}</div>

                <div class="slot-detalhes">
                    <span>${formatarCategoria(proto.categoria)}</span>
                    <span>PP ${calcularPP?.(proto)??0}</span>
                </div>

                <div class="slot-graus">

                    ${
                        grausAtivos.length
                        ?grausAtivos.map(g=>`
                        <div class="grau-slot">G${g.grau}</div>
                        `).join("")
                        :`<div class="grau-slot vazio">OFF</div>`
                    }

                </div>

            </div>

            <div class="slot-botoes">

                <button
                class="slot-btn usar"
                onclick="ativarProtocolo('${id}')">
                    USAR
                </button>

                <button
                class="slot-btn remover"
                onclick="desequiparProtocolo('${id}')">
                    REMOVER
                </button>

            </div>

        </article>`;

    });

    container.innerHTML=html;

}

window.renderProtocolosAtivos =
renderProtocolosAtivos;
// ST0 - PROTOCOLOS UI
// BLOCO 3
// Cards • Graus • Ações
// ==================================================
function criarCardProtocolo(p,compradoOverride=false){

    console.count("CRIAR CARD");


    if(!p)
        return "";



    const comprado =

        compradoOverride ||

        ST0.protocolos?.comprados
        ?.includes(p.id);



    const equipado =

        ST0.protocolos?.ativos
        ?.includes(p.id);



    const cardAtual =

        document.getElementById(
            `proto-${p.id}`
        );



    const estavaVirada =

        cardAtual?.classList.contains(
            "virada"
        )
        ??
        false;



    const imagem =

    `img/protocolos/${
        p.imagem

        ?

        (
            /\.(png|jpe?g|webp|gif|avif|svg)$/i
            .test(p.imagem)

            ?

            p.imagem

            :

            `${p.imagem}.webp`

        )

        :

        "default.webp"
    }`;



    const status =

        equipado

        ?

        "ONLINE"

        :

        comprado

        ?

        "ARMAZENADO"

        :

        "BLOQUEADO";



    const tipo =

        p.tipo
        ??
        "PROTOCOLO";



    const descricao =

        p.descricao
        ??
        "";



    const categoria =

        formatarCategoria(
            p.categoria
            ??
            "GERAL"
        );



    const matriz =

        p.matriz

        ?

        formatarCategoria(
            p.matriz
        )

        :

        "";



    const classificacao =

        p.classificacao
        ??
        "";



    const pp =

        calcularPP?.(p)
        ??
        1;



    const foco =

        calcularCustoFoco?.(p)
        ??
        1;



    const ctx = {

        comprado,

        equipado,

        imagem,

        status,

        tipo,

        descricao,

        categoria,

        matriz,

        classificacao,

        pp,

        foco

    };



    return`

<article
id="proto-${p.id}"
class="proto-card categoria-${(p.categoria??"geral").toLowerCase()} ${comprado?"comprado":""} ${equipado?"ativo":""} ${estavaVirada?"virada":""}"
data-id="${p.id}">


<div class="proto-inner categoria-${(p.categoria??"geral").toLowerCase()}">


${renderFrenteProtocolo(p,ctx)}


${renderVersoProtocolo(p,ctx)}


</div>


</article>

`;

}
// ==================================================
// CRIAR CARD PROTOCOLO
// ==================================================
function renderFrenteProtocolo(p,ctx){

return`

<section
class="proto-front"
onclick="virarCarta('${p.id}')">

    <img
    class="proto-art"
    src="${ctx.imagem}"
    alt="${p.nome}">

    <div class="proto-overlay"></div>

    <div class="proto-frame-category"></div>

    <div class="proto-front-info">

        <div class="proto-front-top">

            <div class="proto-status">
                ${ctx.status}
            </div>

            <div class="proto-tipo">
                ${ctx.tipo}
            </div>

        </div>

        <div class="proto-front-center">

            <h2 class="proto-nome">

                ${p.nome}

            </h2>

            ${
                ctx.descricao
                ?`
                <div class="proto-descricao">

                    ${ctx.descricao}

                </div>
                `
                :""
            }

        </div>

        <div class="proto-front-bottom">

            <div class="proto-tag">

                <span>CATEGORIA</span>

                <strong>

                    ${ctx.categoria}

                </strong>

            </div>

            ${
                ctx.matriz
                ?`
                <div class="proto-tag">

                    <span>MATRIZ</span>

                    <strong>

                        ${ctx.matriz}

                    </strong>

                </div>
                `
                :""
            }

        </div>

    </div>

</section>

`;

}
function renderVersoProtocolo(p,ctx){

return`

<section class="proto-back">

    <div class="proto-frame-category"></div>

    <header class="proto-header">

        <button
        class="proto-voltar"
        onclick="event.stopPropagation();virarCarta('${p.id}')">

            ◀

        </button>

        <div class="proto-header-info">

            <h2>

                ${p.nome}

            </h2>

            <div class="proto-classificacao">

                ${ctx.classificacao}

            </div>

        </div>

    </header>

    <nav class="proto-tabs">

        <button
        class="proto-tab ativo"
        onclick="event.stopPropagation();trocarAbaProtocolo('${p.id}','visao',this)">

            VISÃO

        </button>

        <button
        class="proto-tab"
        onclick="event.stopPropagation();trocarAbaProtocolo('${p.id}','graus',this)">

            GRAUS

        </button>

        <button
        class="proto-tab"
        onclick="event.stopPropagation();trocarAbaProtocolo('${p.id}','tecnicas',this)">

            TÉCNICAS

        </button>

        <button
        class="proto-tab"
        onclick="event.stopPropagation();trocarAbaProtocolo('${p.id}','dossie',this)">

            DOSSIÊ

        </button>

    </nav>

    <div class="proto-body">

        <div
        class="proto-aba proto-aba-visao ativo"
        data-aba="visao">

            ${renderVisaoProtocolo(p,ctx)}

        </div>

        <div
        class="proto-aba proto-aba-graus"
        data-aba="graus">

            ${renderGraus(p)}

        </div>

        <div
        class="proto-aba proto-aba-tecnicas"
        data-aba="tecnicas">

            ${renderTecnicas(p)}

        </div>

        <div
        class="proto-aba proto-aba-dossie"
        data-aba="dossie">

            ${renderDossieProtocolo(p,ctx)}

        </div>

    </div>

    <footer class="proto-footer">

        ${
            !ctx.comprado
            ?`
            <button
            class="proto-btn adquirir proto-btn-full"
            onclick="event.stopPropagation();comprarProtocolo('${p.id}')">

                ADQUIRIR PROTOCOLO

            </button>
            `
            :`
            <button
            class="proto-btn conectar ${ctx.equipado?"online":""}"
            onclick="event.stopPropagation();equiparProtocolo('${p.id}')">

                ${ctx.equipado?"ONLINE":"CONECTAR"}

            </button>

            ${
                ctx.equipado
                ?`
                <button
                class="proto-btn remover"
                onclick="event.stopPropagation();desequiparProtocolo('${p.id}')">

                    REMOVER

                </button>
                `
                :""
            }
            `
        }

    </footer>

</section>

`;

}

// ==================================================
// RenderGrau
// ==================================================

function renderGraus(p){
const graus=Array.isArray(p.graus)?p.graus:[];
if(!graus.length)return`<div class="proto-empty">Nenhum grau registrado.</div>`;
const estado=ensureProtocoloState(p.id);
const indice=Math.min(estado.grauSelecionado??0,graus.length-1);
const grau=graus[indice];
const desbloqueado=estado.comprados[indice];
const podeComprar=indice===0||estado.comprados[indice-1];
const custo=grau.custo??grau.foco??1;
const bonus=Array.isArray(grau.bonus)?grau.bonus:Array.isArray(grau.efeito)?grau.efeito:[];
const tecnica=(p.tecnicas??[]).find(t=>Number(t.grau??1)===Number(grau.grau??indice+1));

const seletor=graus.map((g,i)=>`
<button
type="button"
class="proto-grau-btn ${i===indice?"ativo":""} ${estado.comprados[i]?"desbloqueado":""} ${!estado.comprados[i]&&!(i===0||estado.comprados[i-1])?"bloqueado":""}"
onclick="selecionarGrauProtocolo('${p.id}',${i})">

<div class="proto-grau-dot"></div>

<div class="proto-grau-label">
${["I","II","III","IV"][i]??i+1}
</div>

</button>
`).join("");

return`

<div class="proto-graus">

<div class="proto-graus-top">

<div class="proto-graus-selector">

${seletor}

</div>

</div>

<div class="proto-grau-info">

<div class="proto-grau-identidade">

<div class="proto-grau-header">

<div class="proto-grau-numero">

${grau.titulo??`GRAU ${indice+1}`}

</div>

<h2 class="proto-grau-nome">

${grau.nome??""}

</h2>

</div>

<div class="proto-grau-actions">

${
desbloqueado
?`
<div class="proto-status-online">

<span class="proto-status-dot"></span>

PROTOCOLO OPERACIONAL

</div>
`
:`
<button
type="button"
class="proto-grau-buy ${!podeComprar?"bloqueado":""}"
${!podeComprar?"disabled":""}
onclick="
event.preventDefault();
event.stopPropagation();
comprarGrauProtocolo('${p.id}',${indice},${custo});
">

${podeComprar?`DESBLOQUEAR • ${custo} FOCO`:"GRAU ANTERIOR NECESSÁRIO"}

</button>
`
}

</div>

</div>

<div class="proto-divider"></div>

<div class="proto-grau-section">

<div class="proto-panel-title">

CAPACIDADE

</div>

<div class="proto-grau-description">

${grau.descricao??"Nenhuma descrição disponível."}

</div>

</div>

${
tecnica?`

<div class="proto-divider"></div>

<div class="proto-grau-section">

<div class="proto-panel-title">

PRIMEIRA TÉCNICA

</div>

<div class="proto-grau-tech">

<div class="proto-grau-tech-top">

<div class="proto-grau-tech-header">

<h3 class="proto-grau-tech-title">

${tecnica.nome}

</h3>

</div>

<div class="proto-grau-tech-pp">

<span>PP</span>

<strong>${tecnica.pp??1}</strong>

</div>

</div>

<div class="proto-grau-tech-stats">

<div class="proto-tech-stat">

<span>ALCANCE</span>

<strong>${tecnica.alcance??"—"}</strong>

</div>

<div class="proto-tech-stat">

<span>DURAÇÃO</span>

<strong>${tecnica.duracao??"Instantâneo"}</strong>

</div>

</div>

${
desbloqueado
?`
${tecnica.descricao?`

<div class="proto-grau-tech-desc">

${tecnica.descricao}

</div>

`:""}

${Array.isArray(tecnica.efeitos)&&tecnica.efeitos.length?`

<div class="proto-grau-effects">

${tecnica.efeitos.map(e=>`

<div class="proto-grau-effect">

${e}

</div>

`).join("")}

</div>

`:""}

`
:`

<div class="proto-tech-preview">

<div class="proto-tech-preview-overlay">

CLASSIFICADO

</div>

${tecnica.descricao?`

<div class="proto-grau-tech-desc bloqueado">

${tecnica.descricao}

</div>

`:""}

${Array.isArray(tecnica.efeitos)&&tecnica.efeitos.length?`

<div class="proto-grau-effects bloqueado">

${tecnica.efeitos.map(e=>`

<div class="proto-grau-effect">

${e}

</div>

`).join("")}

</div>

`:""}

<div class="proto-footer-lock">

<span class="proto-footer-dot"></span>

DESBLOQUEIE O GRAU PARA ACESSAR A TÉCNICA COMPLETA

</div>

</div>

`
}

</div>

</div>

`:""}

${
bonus.length?`

<div class="proto-divider"></div>

<div class="proto-grau-section">

<div class="proto-panel-title">

BÔNUS

</div>

<div class="proto-grau-bonus-list">

${bonus.map(b=>`

<div class="proto-grau-bonus">

<span>▣</span>

<p>${b}</p>

</div>

`).join("")}

</div>

</div>

`:""}

<div class="proto-divider"></div>

<div class="proto-grau-footer">

${
desbloqueado
?`

<div class="proto-footer-online">

<span class="proto-footer-dot"></span>

PROTOCOLO OPERACIONAL

</div>

`
:`

<div class="proto-footer-lock">

<span class="proto-footer-dot"></span>

CUSTO DE DESBLOQUEIO:

<strong>${custo} FOCO</strong>

</div>

`
}

</div>

</div>

</div>

`;
}

// ==================================================
// ObterGrau
// ==================================================
function renderConteudoProtocolo(id,aba){

const protocolo=buscarProtocolo(id);
if(!protocolo)return"";

const comprado=ST0.protocolos?.comprados?.includes(protocolo.id);
const equipado=ST0.protocolos?.ativos?.includes(protocolo.id);

const ctx={
comprado,
equipado,
imagem:`img/protocolos/${protocolo.imagem?(/\.(png|jpe?g|webp|gif|avif|svg)$/i.test(protocolo.imagem)?protocolo.imagem:`${protocolo.imagem}.webp`):"default.webp"}`,
status:equipado?"ONLINE":comprado?"ARMAZENADO":"BLOQUEADO",
tipo:protocolo.tipo??"PROTOCOLO",
descricao:protocolo.descricao??"",
categoria:formatarCategoria(protocolo.categoria??"GERAL"),
matriz:protocolo.matriz?formatarCategoria(protocolo.matriz):"",
classificacao:protocolo.classificacao??"",
pp:calcularPP?.(protocolo)??1,
foco:calcularCustoFoco?.(protocolo)??1
};

switch(aba){

case"visao":
return renderVisaoProtocolo(protocolo,ctx);

case"graus":
return renderGraus(protocolo);

case"tecnicas":
return renderTecnicas(protocolo);

case"dossie":
return renderDossieProtocolo(protocolo,ctx);

default:
return renderVisaoProtocolo(protocolo,ctx);

}

}

function obterGrau(proto,index){

const grau=proto?.graus?.[index]??{};

const descricao=

grau.descricao??

(Array.isArray(grau.efeito)

?grau.efeito[0]

:"");

const bonus=

Array.isArray(grau.bonus)

?grau.bonus

:Array.isArray(grau.efeito)

?grau.efeito.slice(1)

:[];

return{

grau:grau.grau??index+1,

titulo:grau.titulo??`GRAU ${["I","II","III","IV"][index]}`,

nome:grau.nome??"",

descricao,

bonus,

tecnicas:Array.isArray(grau.tecnicas)?grau.tecnicas:[]

};

}

function renderTecnicas(p){
const estado=ensureProtocoloState(p.id);

const tecnicas=(p.tecnicas??[])
.map((t,i)=>({
tipo:"Ataque",
pp:1,
alcance:"—",
duracao:"Instantâneo",
resistencia:"",
efeitos:[],
...t,
__index:i,
__grau:Number(t.grau??1),
__ordem:Number(t.ordem??i)
}))
.sort((a,b)=>a.__grau-b.__grau||a.__ordem-b.__ordem);

const grupos=[];

tecnicas.forEach(t=>{
let g=grupos.find(x=>x.grau===t.__grau);
if(!g){
g={
grau:t.__grau,
titulo:["I","II","III","IV"][t.__grau-1]??`${t.__grau}`,
desbloqueado:!!estado.comprados[t.__grau-1],
tecnicas:[]
};
grupos.push(g);
}
g.tecnicas.push(t);
});

grupos.sort((a,b)=>a.grau-b.grau);

return`

<div class="proto-tech-filter">

<button
type="button"
class="proto-tech-filter-btn ativo"
onclick="filtrarTecnicas('${p.id}',0,this)">
0
</button>

${[1,2,3,4].map(g=>{

const grupo=grupos.find(x=>x.grau===g);
const desbloqueado=!!estado.comprados[g-1];

return`

<button
type="button"
class="proto-tech-filter-btn ${desbloqueado?"":"bloqueado"}"
onclick="filtrarTecnicas('${p.id}',${g},this)">

${["I","II","III","IV"][g-1]}

</button>

`;

}).join("")}

</div>

<div class="proto-techs-list">

${grupos.map(g=>`

<div
class="proto-tech-group ${g.desbloqueado?"":"bloqueado"}"
data-grau="${g.grau}">

<div class="proto-tech-group-title">

GRAU ${g.titulo}

${g.desbloqueado
?`<span class="proto-tech-status online">OPERACIONAL</span>`
:`<span class="proto-tech-status lock">CLASSIFICADO</span>`}

</div>

<div class="proto-tech-list">
${g.tecnicas.map(t=>{

const equipado=ST0.protocolos?.ativos?.includes(p.id);
const ativa=!!estado.ativos?.[t.__index];

return`

<div class="proto-tech-card ${ativa?"ativa":""} ${g.desbloqueado?"":"bloqueado"}">

<div class="proto-tech-header">

<div class="proto-tech-info">

<div class="proto-tech-nome">
${t.nome??"TÉCNICA"}
</div>

<div class="proto-tech-tipo">
${t.tipo}
</div>

</div>

<div class="proto-tech-pp">
PP ${t.pp}
</div>

</div>

${t.descricao?`

<div class="proto-tech-desc ${g.desbloqueado?"":"bloqueado"}">

${t.descricao}

</div>

`:""}

<div class="proto-tech-stats">

<div class="proto-tech-stat">

<span>ALCANCE</span>

<strong>${t.alcance}</strong>

</div>

<div class="proto-tech-stat">

<span>DURAÇÃO</span>

<strong>${t.duracao}</strong>

</div>

${t.resistencia?`

<div class="proto-tech-stat">

<span>RESISTÊNCIA</span>

<strong>${t.resistencia}</strong>

</div>

`:""}

</div>

${Array.isArray(t.efeitos)&&t.efeitos.length?`

<div class="proto-tech-effects ${g.desbloqueado?"":"bloqueado"}">

${t.efeitos.map(e=>`

<div class="proto-tech-effect">

${e}

</div>

`).join("")}

</div>

`:""}

<div class="proto-tech-actions">
${
g.desbloqueado
?(
equipado
?`

<button
type="button"
class="proto-tech-ativar ${ativa?"ativo":""}"
onclick="
event.stopPropagation();
toggleTecnicaProtocolo('${p.id}',${t.__index},undefined,this);
">

${ativa?"DESATIVAR":"ATIVAR"}

</button>

`
:`

<div class="proto-tech-bloqueio">

EQUIPE O PROTOCOLO PARA USAR

</div>

`
)
:`

<div class="proto-tech-classificado">

<div class="proto-tech-classificado-title">

CLASSIFICADO

</div>

<div class="proto-tech-classificado-text">

DESBLOQUEIE O GRAU ${g.titulo} PARA ACESSAR ESTA TÉCNICA

</div>

</div>

`
}

</div>

</div>

`;

}).join("")}

</div>

</div>

`).join("")}

</div>

`;

}
//==================================================
// VISÃO
//==================================================
function renderVisaoProtocolo(p,ctx){

return`

<div class="proto-visao">

<div class="proto-resumo">

${p.descricao??"Nenhum registro disponível."}

</div>

<div class="proto-status-card ${ctx.equipado?"online":ctx.comprado?"armazenado":"offline"}">

<div class="proto-status-led"></div>

<div class="proto-status-info">

<div class="proto-status-label">

STATUS DO PROTOCOLO

</div>

<div class="proto-status-valor">

${ctx.status}

</div>

</div>

</div>

<div class="proto-info-grid">

<div class="proto-info-card">

<div class="proto-info-label">

TIPO

</div>

<div class="proto-info-valor">

${ctx.tipo}

</div>

</div>

<div class="proto-info-card">

<div class="proto-info-label">

CATEGORIA

</div>

<div class="proto-info-valor">

${ctx.categoria}

</div>

</div>

<div class="proto-info-card">

<div class="proto-info-label">

MATRIZ

</div>

<div class="proto-info-valor">

${ctx.matriz||formatarCategoria("ESTÁVEL")}

</div>

</div>

<div class="proto-info-card destaque">

<div class="proto-info-label">

PP

</div>

<div class="proto-info-numero">

${ctx.pp}

</div>

</div>

<div class="proto-info-card destaque">

<div class="proto-info-label">

FOCO

</div>

<div class="proto-info-numero">

${ctx.foco}

</div>

</div>

</div>

<div class="proto-divider"></div>

<div class="proto-section">

<div class="proto-section-title">

PROGRESSÃO

</div>

<div class="proto-progressao">

${(p.graus??[]).map(g=>{

const preview=
g.preview
??(Array.isArray(g.tecnicas)?g.tecnicas[0]:null);

return`

<div class="proto-progress-item">

<div class="proto-progress-header">

<div class="proto-progress-grau">

${g.titulo??`GRAU ${g.grau??""}`}

</div>

<h3>

${g.nome??""}

</h3>

</div>

${
g.descricao
?`
<div class="proto-progress-desc">

${g.descricao}

</div>
`
:""
}

${
preview
?`

<div class="proto-preview">

<div class="proto-preview-label">

TÉCNICA EMBLEMÁTICA

</div>

<div class="proto-preview-card">

⚡ ${typeof preview==="string"?preview:preview.nome}

</div>

</div>

`
:""
}

</div>

`;

}).join("")}

</div>

</div>

<div class="proto-divider"></div>

<div class="proto-panel">

<div class="proto-title">

INFORMAÇÕES ADICIONAIS

</div>

<div class="proto-extra-grid">

<div class="proto-extra-item">

<strong>

CLASSIFICAÇÃO

</strong>

<span>

${ctx.classificacao||"SEM CLASSIFICAÇÃO"}

</span>

</div>

${
p.modoBonus
?`

<div class="proto-extra-item">

<strong>

MODO

</strong>

<span>

${formatarCategoria(p.modoBonus)}

</span>

</div>

`
:""
}

${
p.passivo
?`

<div class="proto-extra-item proto-extra-full">

<strong>

PASSIVO

</strong>

<span>

${p.passivo}

</span>

</div>

`
:""
}

</div>

</div>

</div>

`;

}
//==================================================
// EVOLUÇÃO
//==================================================

function renderEvolucaoProtocolo(
p,
estado,
comprado
){

const graus=

Array.isArray(p.graus)
?p.graus
:[];

if(!graus.length){

return`

<div class="sem-graus">

NENHUM GRAU CADASTRADO

</div>

`;

}

//==========================================
// GRAU ATUAL
//==========================================

estado.grauAtual ??= 0;

if(estado.grauAtual<0)
estado.grauAtual=0;

if(estado.grauAtual>=graus.length)
estado.grauAtual=
graus.length-1;

const index=
estado.grauAtual;

const g=
graus[index];

const liberado=
estado.comprados?.[index]??false;

const ativo=
estado.ativos?.[index]??false;

const custo=

calcularCustoGrau?.(
p,
index
)??index+2;


//==========================================
// INDICADORES
//==========================================

const indicadores=

graus.map((_,i)=>{

let classe="";

if(i===index)
classe="ativo";

else if(
estado.comprados?.[i]
)
classe="liberado";

return`

<span

class="${classe}"

></span>

`;

}).join("");


//==========================================
// EFEITOS
//==========================================

const efeitos=

Array.isArray(g.efeito)

?

g.efeito

.map(e=>

`<div class="proto-efeito">

${e}

</div>`

)

.join("")

:

`

<div class="proto-efeito">

${g.efeito??""}

</div>

`;


//==========================================
// HTML
//==========================================

return`

<div class="proto-evolucao">


<div class="proto-evolucao-nav">


<button

class="proto-nav-btn"

${index===0?"disabled":""}

onclick="

alterarGrauProtocolo(

'${p.id}',

-1

)

"

>

◀

</button>


<div class="proto-grau-info">

<h3>

GRAU ${index+1}

</h3>

<h2>

${g.nome}

</h2>

</div>


<button

class="proto-nav-btn"

${

index>=graus.length-1

?

"disabled"

:

""

}

onclick="

alterarGrauProtocolo(

'${p.id}',

1

)

"

>

▶

</button>


</div>



<div class="proto-grau">


<div class="proto-grau-topo">


<div>

<h3>

MÓDULO

</h3>

<h2>

${g.nome}

</h2>

</div>


<div class="proto-grau-status">

${

liberado

?

"LIBERADO"

:

"BLOQUEADO"

}

</div>


</div>



<div class="proto-efeitos">

${efeitos}

</div>



<div class="proto-progress">

${indicadores}

</div>



${

comprado

?

`

<div class="proto-grau-acoes">

${

!liberado

?

`

<button

onclick="

comprarGrauProtocolo(

'${p.id}',

${index},

${custo}

)

"

>

DESBLOQUEAR

<br>

${custo} FOCO

</button>

`

:

`

<label>

<input

type="checkbox"

${ativo?"checked":""}

onchange="

toggleGrau(

'${p.id}',

${index},

this.checked

)

"

>

ATIVO

</label>

`

}

</div>

`

:

""

}


</div>


</div>

`;

}


//==================================================
// ALTERAR GRAU
//==================================================

function alterarGrauProtocolo(
id,
direcao
){

const estado=

ensureProtocoloState(id);

const protocolo=

buscarProtocolo(id);

if(!protocolo)
return;

const total=

protocolo.graus?.length??0;

estado.grauAtual??=0;

estado.grauAtual+=direcao;

if(estado.grauAtual<0)
estado.grauAtual=0;

if(estado.grauAtual>=total)
estado.grauAtual=
total-1;

renderConteudoProtocolo(

id,

"evolucao"

);

}
//==================================================
// DOSSIÊ
//==================================================

function renderDossieProtocolo(p){

const d=
p.dossie??{};

//==========================================
// PÁGINAS
//==========================================

const paginas=[

{

titulo:"DESCRIÇÃO",

texto:

p.descricao??

"Nenhum registro disponível."

},

{

titulo:"ORIGEM",

texto:

d.origem??

"CLASSIFICADO"

},

{

titulo:"REGISTRO",

texto:

d.registro??

"Nenhum dado registrado."

},

{

titulo:"RISCO",

texto:

d.risco??

"DESCONHECIDO"

}

];

//==========================================
// OBSERVAÇÕES
//==========================================

if(

Array.isArray(
d.observacoes
)

&&

d.observacoes.length

){

paginas.push({

titulo:"OBSERVAÇÕES",

texto:

`<ul>

${

d.observacoes

.map(o=>

`<li>${o}</li>`

)

.join("")

}

</ul>`

});

}

//==========================================
// PÁGINA ATUAL
//==========================================

const estado=

ensureProtocoloState(
p.id
);

estado.dossiePagina??=0;

if(
estado.dossiePagina<0
)
estado.dossiePagina=0;

if(
estado.dossiePagina>=
paginas.length
)
estado.dossiePagina=
paginas.length-1;

const pagina=

paginas[
estado.dossiePagina
];

//==========================================
// INDICADORES
//==========================================

const indicadores=

paginas.map((_,i)=>

`

<span

class="${
i===estado.dossiePagina
?
"ativo"
:
""
}"

></span>

`

).join("");


//==========================================
// HTML
//==========================================

return`

<div class="proto-dossie">


<div class="proto-dossie-nav">


<button

class="proto-dossie-btn"

${

estado.dossiePagina===0

?

"disabled"

:

""

}

onclick="

alterarPaginaDossie(

'${p.id}',

-1

)

"

>

◀

</button>


<h3>

${pagina.titulo}

</h3>


<button

class="proto-dossie-btn"

${

estado.dossiePagina>=
paginas.length-1

?

"disabled"

:

""

}

onclick="

alterarPaginaDossie(

'${p.id}',

1

)

"

>

▶

</button>


</div>



<div class="proto-dossie-card">

${

pagina.texto.startsWith("<")

?

pagina.texto

:

`

<p>

${pagina.texto}

</p>

`

}

</div>



<div class="proto-dossie-pages">

${indicadores}

</div>


</div>

`;

}


//==================================================
// ALTERAR PÁGINA
//==================================================

function alterarPaginaDossie(
id,
direcao
){

const protocolo=

buscarProtocolo(id);

if(!protocolo)
return;

const estado=

ensureProtocoloState(id);

const total=

4+

(

Array.isArray(

protocolo.dossie?.observacoes

)

&&

protocolo.dossie.observacoes.length

?

1

:

0

);

estado.dossiePagina??=0;

estado.dossiePagina+=direcao;

if(
estado.dossiePagina<0
)
estado.dossiePagina=0;

if(
estado.dossiePagina>=total
)
estado.dossiePagina=
total-1;

renderConteudoProtocolo(

id,

"dossie"

);

}
//==================================================
// VIRAR CARTA
//==================================================
function virarCarta(id,e){

console.trace("VIRAR CARTA");

if(e){
e.preventDefault();
e.stopPropagation();
}

const card=document.getElementById(`proto-${id}`);
if(!card)return;

card.classList.toggle("virada");

if(card.classList.contains("virada")){

const btn=card.querySelector(".proto-tab.ativo");
if(btn)btn.click();

}

    tocarSomSistema(
        "virar"
    );
}

//==================================================
// TROCAR ABA
//==================================================

function trocarAbaProtocolo(id,aba,botao){

const card=document.getElementById(`proto-${id}`);
if(!card)return;

card.querySelectorAll(".proto-tab").forEach(tab=>{
tab.classList.remove("ativo");
});

botao.classList.add("ativo");

card.querySelectorAll(".proto-aba").forEach(div=>{
div.classList.remove("ativo");
});

const destino=card.querySelector(`.proto-aba[data-aba="${aba}"]`);

if(destino){

destino.innerHTML=renderConteudoProtocolo(id,aba);
destino.classList.add("ativo");

}

}

//==================================================
// INICIALIZAR CARTAS
//==================================================

function inicializarCardsProtocolos(){

document

.querySelectorAll(
".proto-card"
)

.forEach(card=>{

const id=

card.dataset.id;

if(!id)
return;


//==========================================
// PRIMEIRA ABA
//==========================================

const botao=

card.querySelector(
'.proto-tab[data-aba="visao"]'
);

botao?.classList.add(
"ativo"
);

renderConteudoProtocolo(
id,
"visao"
);

});

}


//==================================================
// RECARREGAR APÓS COMPRA
//==================================================
function atualizarCardProtocolo(id){

const card=document.getElementById(`proto-${id}`);
if(!card)return;

const protocolo=buscarProtocolo(id);
if(!protocolo)return;

const comprado=ST0.protocolos?.comprados?.includes(id);
const equipado=ST0.protocolos?.ativos?.includes(id);

const ctx={

comprado,
equipado,

imagem:`img/protocolos/${
protocolo.imagem
?(/\.(png|jpe?g|webp|gif|avif|svg)$/i.test(protocolo.imagem)
?protocolo.imagem
:`${protocolo.imagem}.webp`)
:"default.webp"
}`,

status:
equipado
?"ONLINE"
:comprado
?"ARMAZENADO"
:"BLOQUEADO",

tipo:protocolo.tipo??"PROTOCOLO",
descricao:protocolo.descricao??"",
categoria:formatarCategoria(protocolo.categoria??"GERAL"),
matriz:protocolo.matriz
?formatarCategoria(protocolo.matriz)
:"",
classificacao:protocolo.classificacao??"",
pp:calcularPP?.(protocolo)??1,
foco:calcularCustoFoco?.(protocolo)??1

};

/* ===== VISÃO ===== */

const visao=card.querySelector('.proto-aba[data-aba="visao"]');
if(visao)
visao.innerHTML=renderVisaoProtocolo(protocolo,ctx);

/* ===== GRAUS ===== */

const graus=card.querySelector('.proto-aba[data-aba="graus"]');
if(graus)
graus.innerHTML=renderGraus(protocolo);

/* ===== TÉCNICAS ===== */

const tecnicas=card.querySelector('.proto-aba[data-aba="tecnicas"]');
if(tecnicas)
tecnicas.innerHTML=renderTecnicas(protocolo);

/* ===== DOSSIÊ ===== */

const dossie=card.querySelector('.proto-aba[data-aba="dossie"]');
if(dossie)
dossie.innerHTML=renderDossieProtocolo(protocolo,ctx);

/* ===== STATUS DA FRENTE ===== */

const status=card.querySelector(".proto-status");
if(status)
status.textContent=ctx.status;

/* ===== BOTÕES ===== */

const footer=card.querySelector(".proto-footer");
if(footer){

footer.innerHTML=!comprado
?`
<button
class="proto-btn adquirir proto-btn-full"
onclick="event.stopPropagation();comprarProtocolo('${id}')">
ADQUIRIR PROTOCOLO
</button>
`
:`
<button
class="proto-btn conectar ${equipado?"online":""}"
onclick="event.stopPropagation();equiparProtocolo('${id}')">
${equipado?"ONLINE":"CONECTAR"}
</button>

${equipado?`
<button
class="proto-btn remover"
onclick="event.stopPropagation();desequiparProtocolo('${id}')">
REMOVER
</button>
`:""}
`;

}

card.classList.toggle("comprado",comprado);
card.classList.toggle("ativo",equipado);

}
//==================================================
// RECARREGAR TODAS
//==================================================

function atualizarCardsProtocolos(){

document

.querySelectorAll(
".proto-card"
)

.forEach(card=>{

const id=

card.dataset.id;

if(id){

atualizarCardProtocolo(
id
);

}

});

}



//==================================================
// REFRESH APÓS ALTERAÇÕES
//==================================================



window.criarCardProtocolo =
criarCardProtocolo;


// ==================================================
// ST0 - PROTOCOLOS UI
// BLOCO 4
// Painel • Recursos • Sincronização Final
// ==================================================
function voltarCatalogoProtocolos(){

    const catalogo =
    document.getElementById(
        "aba-protocolos-catalogo"
    );


    const comprados =
    document.getElementById(
        "aba-protocolos-comprados"
    );


    if(catalogo)
        catalogo.style.display="block";


    if(comprados)
        comprados.style.display="none";


    renderProtocolos?.();

}


window.voltarCatalogoProtocolos =
voltarCatalogoProtocolos;
function abrirProtocolosComprados(){

    const catalogo =
    document.getElementById(
        "aba-protocolos-catalogo"
    );


    const comprados =
    document.getElementById(
        "aba-protocolos-comprados"
    );


    if(catalogo)
        catalogo.style.display="none";


    if(comprados)
        comprados.style.display="block";


    renderProtocolosComprados?.();

}


window.abrirProtocolosComprados =
abrirProtocolosComprados;

// ==================================================
// ATUALIZAR FOCO UI
// ==================================================

function atualizarFocoUI(){


    garantirProtocolos();



    const elemento =

        document.getElementById(
            "focoAtual"
        );



    if(!elemento)

        return;




    elemento.textContent =

        `

        ${ST0.protocolos.focoAtual}

        /

        ${ST0.protocolos.focoMax}

        `;



}



window.atualizarFocoUI =
atualizarFocoUI;


// ==================================================
// ATUALIZAR HUD PROTOCOLOS
// ==================================================

function atualizarPainelProtocolos(){

    garantirProtocolos();

    const p=ST0.protocolos;
    if(!p)return;

    const atualizarTexto=(ids,text)=>{

        ids.forEach(id=>{

            const elemento=document.getElementById(id);
            if(elemento)
                elemento.textContent=text;

        });

    };

    const atualizarBarra=(ids,valor,max)=>{

        const porcentagem=max>0
            ?Math.min((valor/max)*100,100)
            :0;

        ids.forEach(id=>{

            const barra=document.getElementById(id);

            if(barra)
                barra.style.width=`${porcentagem}%`;

        });

    };

    atualizarTexto(
        ["ppAtualAgente","ppAtualProtocolos","ppAtualLateral"],
        `${p.ppAtual} / ${p.ppMax}`
    );

    atualizarTexto(
        ["focoAtualAgente","focoAtualProtocolos","focoAtualLateral"],
        `${p.focoAtual} / ${p.focoMax}`
    );

    atualizarTexto(
        ["ativosAtualAgente","ativosAtualProtocolos","ativosLateral"],
        `${p.ativos.length} / ${getLimiteProtocolos()}`
    );

    atualizarTexto(
        ["matrizAtualAgente","matrizAtualProtocolos","matrizAtualLateral"],
        (p.matriz??"ESTÁVEL").toUpperCase()
    );

    atualizarBarra(
        ["barraPP"],
        p.ppAtual,
        p.ppMax
    );

    atualizarBarra(
        ["barraFoco"],
        p.focoAtual,
        p.focoMax
    );

    atualizarBarra(
        ["barraProtocolos"],
        p.ativos.length,
        getLimiteProtocolos()
    );

}
window.atualizarPainelProtocolos =
atualizarPainelProtocolos;

// ==================================================
// SINCRONIZAR SELECTS E UI
// ==================================================

function sincronizarProtocolosUI(){



    garantirProtocolos();





    atualizarSelectMatriz();



    atualizarSelectCategoriaMatriz();



    atualizarPainelProtocolos();



    atualizarFocoUI();



}



window.sincronizarProtocolosUI =
sincronizarProtocolosUI;

// ==================================================
// ATUALIZAR APÓS MUDANÇA DE CATEGORIA
// ==================================================

function atualizarCategoriaProtocolos(){



    atualizarSelectCategoriaMatriz();



    renderProtocolos();



    renderProtocolosComprados();



    atualizarPainelProtocolos();



}



window.atualizarCategoriaProtocolos =
atualizarCategoriaProtocolos;

function filtrarComprados(categoria = "todos"){


    const lista =
    document.getElementById(
        "lista-protocolos-comprados"
    );


    if(!lista)
        return;



    const comprados =
    ST0.protocolos?.comprados ?? [];



    let protocolos = [];



    if(window.PROTOCOLOS){

        protocolos =
        window.PROTOCOLOS.filter(
            p =>
            comprados.includes(p.id)
        );

    }



    if(categoria !== "todos"){


        protocolos =
        protocolos.filter(
            p =>

            limparTexto(
                p.categoria
            )

            ===

            limparTexto(
                categoria
            )

        );


    }





    if(protocolos.length === 0){


        lista.innerHTML = `

        <div class="sem-protocolos">

            NENHUM PROTOCOLO REGISTRADO

        </div>

        `;


        return;

    }






    lista.innerHTML =

    protocolos

    .map(

        p =>

        criarCardProtocolo(
            p,
            true
        )

    )

    .join("");



}
/* ==================================================
   ST0 // FILTRO PROTOCOLOS COMPRADOS
   BANCO OPERACIONAL
================================================== */
function filtrarComprados(
    categoria="todos"
){


    const lista =
    document.getElementById(
        "lista-protocolos-comprados"
    );


    if(!lista)
        return;



    const comprados =
    ST0.protocolos?.comprados ?? [];




    const catalogo =

    Object.values(
        window.ST0_PROTOCOLOS ?? {}
    )

    .flat();





    console.log(
        "COMPRADOS:",
        comprados
    );


    console.log(
        "CATALOGO:",
        catalogo
    );





    let protocolos =

    catalogo.filter(

        p =>

        comprados.includes(
            p.id
        )

    );






    if(categoria !== "todos"){


        protocolos =

        protocolos.filter(

            p =>

            normalizarCategoria(
                p.categoria
            )

            ===

            normalizarCategoria(
                categoria
            )

        );


    }







    if(protocolos.length === 0){


        lista.innerHTML = `

        <div class="sem-protocolos">

            NENHUM PROTOCOLO ADQUIRIDO

        </div>

        `;


        return;

    }






    lista.innerHTML =

    protocolos.map(

        p =>

        criarCardProtocolo(
            p,
            true
        )

    )

    .join("");



}
/* ==================================================
   NORMALIZADOR DE CATEGORIA
================================================== */


function normalizarCategoria(
    texto
){


    return String(
        texto ?? ""
    )

    .toLowerCase()

    .normalize("NFD")

    .replace(
        /[\u0300-\u036f]/g,
        ""
    )

    .trim()

    .replace(
        /\s+/g,
        "-"
    );


}
function atualizarPainelAnaliseProtocolos(){

    const titulo=document.getElementById("matrizAnaliseTitulo");
    const subtitulo=document.getElementById("matrizAnaliseSubtitulo");
    const status=document.getElementById("matrizAnaliseStatus");
    const nome=document.getElementById("matrizAnaliseNome");
    const descricao=document.getElementById("matrizAnaliseDescricao");
    const bonus=document.getElementById("matrizAnaliseBonus");
    const limitacoes=document.getElementById("matrizAnaliseLimitacoes");
    const observacoes=document.getElementById("matrizAnaliseObservacoes");

    const matriz=
        normalizarMatriz(
            ST0.protocolos?.matriz
        );

    const dados={

        estavel:{

            nome:"MATRIZ ESTÁVEL",

            status:"ESTÁVEL",

            descricao:
            "A configuração padrão da matriz. Não altera o funcionamento dos Protocolos, oferecendo total estabilidade durante as manifestações.",

            bonus:[

                "Não recebe modificadores de PP.",

                "Não altera os efeitos dos Protocolos.",

                "As manifestações permanecem totalmente sob controle."

            ],

            limitacoes:[

                "Não possui benefícios exclusivos."

            ],

            observacoes:
            "Indicada para agentes que priorizam segurança, previsibilidade e controle absoluto."

        },


        especializada:{

            nome:"MATRIZ ESPECIALIZADA",

            status:"ESPECIALIZADA",

            descricao:
            "A matriz direciona sua capacidade para uma única escola de Protocolos, aumentando sua eficiência nessa área em troca de menor versatilidade.",

            bonus:[

                "Protocolos da Escola Especializada custam -2 PP.",

                "Maior eficiência na escola escolhida."

            ],

            limitacoes:[

                "Protocolos das demais escolas custam +1 PP."

            ],

            observacoes:
            "A Escola Especializada é definida permanentemente durante a configuração da matriz."

        },


        instavel:{

            nome:"MATRIZ INSTÁVEL",

            status:"INSTÁVEL",

            descricao:
            "A matriz força sua estrutura além dos limites seguros, aumentando o potencial de todos os Protocolos em troca de menor controle sobre suas manifestações.",

            bonus:[

                "Todos os Protocolos recebem +1 nível de efeito.",

                "No início de cada cena realize um Teste de Estabilidade (1d6)."

            ],

            limitacoes:[

                "Resultado 1-3: a manifestação torna-se instável e pode fugir do controle do agente.",

                "Resultado 4-6: a manifestação permanece totalmente controlada durante a cena."

            ],

            observacoes:
            "Uma manifestação instável continua funcionando normalmente, porém seus efeitos podem se expandir além da intenção original do usuário."

        },


        
        anomalia:{

            nome:"MATRIZ ANÔMALA",

            status:"ANÔMALA",

            descricao:
            "Uma matriz que preserva características mais próximas das alterações provocadas pelo Prometheus, aumentando sua afinidade com manifestações anômalas.",

            bonus:[

                "Protocolos da categoria Anomalia custam -2 PP.",

                "Protocolos Anomalia recebem +1 nível de efeito."

            ],

            limitacoes:[

                "A matriz concede +2 níveis de Rastro."

            ],

            observacoes:
            "Quanto maior a influência do Prometheus sobre a matriz, mais intensa se torna sua assinatura anômala."

        }

    };

    const info=dados[matriz];

    if(!info)
        return;

    titulo&&(titulo.textContent=info.nome);
    subtitulo&&(subtitulo.textContent=info.descricao);
    status&&(status.textContent=info.status);
    nome&&(nome.textContent=info.nome);
    descricao&&(descricao.textContent=info.descricao);

    if(bonus){

        bonus.innerHTML="";

        info.bonus.forEach(item=>{

            const li=document.createElement("li");
            li.textContent=item;
            bonus.appendChild(li);

        });

    }

    if(limitacoes){

        limitacoes.innerHTML="";

        if(info.limitacoes.length){

            info.limitacoes.forEach(item=>{

                const li=document.createElement("li");
                li.textContent=item;
                limitacoes.appendChild(li);

            });

        }else{

            limitacoes.innerHTML="<li>Nenhuma limitação.</li>";

        }

    }

    observacoes&&(observacoes.textContent=info.observacoes);

}
// ==================================================
// ATUALIZAR APÓS MATRIZ
// ==================================================

function atualizarMatrizUI(){



    atualizarSelectMatriz();



    atualizarPainelProtocolos();



    renderProtocolos();



    renderProtocolosComprados();



}



window.atualizarMatrizUI =
atualizarMatrizUI;

function abrirDropdown(el){

    const box =
    el.parentElement;


    document
    .querySelectorAll(".st0-dropdown")
    .forEach(d=>{
        if(d!==box)
            d.classList.remove("aberto");
    });


    box.classList.toggle("aberto");

}

function selecionarDropdown(
    opcao,
    valor,
    destino
){

    const box =
    opcao.closest(".st0-dropdown");


    const texto =
    opcao.textContent.trim();



    box.dataset.value =
    valor;



    box
    .querySelector(
        ".dropdown-display strong"
    )
    .textContent =
    texto;



    box.classList.remove(
        "aberto"
    );



    if(destino==="matrizProtocolo"){

        alterarMatriz(valor);

    }



    if(destino==="escolaEspecializada"){

        alterarEscolaEspecializada(valor);

    }

}



document.addEventListener(
"click",
e=>{

if(!e.target.closest(".st0-dropdown")){


document
.querySelectorAll(".st0-dropdown")
.forEach(d=>
d.classList.remove("aberto")
);


}

});
// ==================================================
// REFRESH COMPLETO
// ==================================================
function atualizarProtocolosUI(){


    sincronizarProtocolosUI();



    renderProtocolos();



    renderProtocolosComprados();



    renderProtocolosAtivos();



    atualizarPainelAnaliseProtocolos();


}


window.atualizarProtocolosUI =
atualizarProtocolosUI;

// ==================================================
// EXPORTAÇÃO VISUAL
// ==================================================

function exportarProtocolosUI(){



    salvarProtocolos?.();



    console.log(

        "[ST0] Exportação de protocolos concluída."

    );


}



window.exportarProtocolosUI =
exportarProtocolosUI;

// ==================================================
// FINALIZAÇÃO
// ==================================================

window.initProtocolos = initProtocolos;

window.renderProtocolos = renderProtocolos;

window.renderProtocolosComprados =
renderProtocolosComprados;

window.renderProtocolosAtivos =
renderProtocolosAtivos;

window.criarCardProtocolo =
criarCardProtocolo;

//==================================================
// ROLETA DE PROTOCOLOS
//==================================================

const ROLETA_PROTOCOLOS=[

    //==================================
    // ASSALTO
    //==================================

    "fenix",
    "zeus",
    "ymir",
    "fujin",
    "nova",
    "hercules",
    "banshee",
    "prisma",
    "ruptura",
    "c4",

    //==================================
    // DEFESA
    //==================================

    "campo_integridade",
    "barreira_direcional",
    "campo_dissipacao",
    "absorcao_cinetica",
    "adamanto",
    "egide",
    "perseu",
    "vetor",

    //==================================
    // MOBILIDADE
    //==================================

    "supervelocidade",
    "teletransporte",
    "voo",
    "faseamento",
    "propulsao_cinetica",
    "reflexos_sobre_humanos",
    "portal_espacial",
    "elasticidade",
    "escalada",
    "ancoragem",

    //==================================
    // CONTROLE
    //==================================

    "tempestade",
    "eclipse",
    "fumaca",
    "gaia",
    "gravidade",
    "leviata",
    "marionete",
    "minotauro",
    "polaris",
    "silencio",

    //==================================
    // TECNOLOGIA
    //==================================

    "enxame_mecanico",
    "arsenal_integrado",
    "analise_absoluta",
    "camuflagem_digital",
    "ia_assistente_tatica",
    "invasao_de_sistemas",
    "nanoteliga_de_reparo",
    "cibernetica",
    "guerra_eletronica",
    "holografia",

    //==================================
    // EVOLUÇÃO
    //==================================

    "adaptacao",
    "cura",
    "feromonios",
    "hemocinese",
    "mutacao",
    "osteocinese",
    "quimerismo",
    "regeneracao",
    "simbiose",
    "toxinas",

    //==================================
    // MÍSTICO
    //==================================

    "astromancia",
    "bruxaria",
    "cartomancia",
    "encantamento",
    "grimorio",
    "necromancia",
    "ritualismo",
    "runas",
    "selamento",
    "xamanismo",

    //==================================
    // MENTAL
    //==================================

    "projecao_astral",
    "clarividencia",
    "cognicao",
    "neurocinese",
    "precognicao",
    "psiometria",
    "psionica",
    "sincronia",
    "telecinese",
    "telepatia",

    //==================================
    // ANOMALIAS
    //==================================

    "dominio_temporal",
    "manipulacao_espacial",
    "manipulacao_dimensional",
    "manipulacao_causalidade",
    "manipulacao_probabilidade",
    "anulacao",
    "entropia",
    "distorcao",
    "inversao"

];
const PESO_CATEGORIAS = {

    assalto:16,

    defesa:14,
    mobilidade:14,
    controle:13,

    tecnologia:11,

    evolucao:9,
    mistico:8,

    mentais:7,

    anomalias:4

};

//==================================================
// SORTEAR PROTOCOLO
//==================================================

function montarListaRoleta(ignorarComprados=false){

    const lista=[];

    Object.entries(getProtocolos()).forEach(([categoria,protocolos])=>{

        const disponiveis=protocolos.filter(proto=>
            ROLETA_PROTOCOLOS.includes(proto.id) &&
            (ignorarComprados || !ST0.protocolos?.comprados?.includes(proto.id))
        );

        disponiveis.forEach(proto=>{
            lista.push({
                id:proto.id,
                peso:(PESO_CATEGORIAS[categoria] ?? 1)/disponiveis.length
            });
        });

    });

    return lista;

}

function sortearDaLista(lista){

    let valor=Math.random()*lista.reduce((s,p)=>s+p.peso,0);

    for(const item of lista){
        valor-=item.peso;
        if(valor<=0) return item.id;
    }

    return lista.at(-1)?.id ?? null;

}

function sortearProtocolo(){

    return sortearDaLista(montarListaRoleta());

}

//==================================================
// GIRAR ROLETA
//==================================================

const CHANCE_MANIFESTACAO={

    eco:1,

    humano:0.55,

    humano_modificado:0.55,

    clone:0.40,

    androide:0.15

};
function mostrarPopupRoleta(titulo, html){

    document.getElementById("popupRoleta")?.remove();

    const fundo = document.createElement("div");
    fundo.id = "popupRoleta";
    fundo.style.cssText = `
        position:fixed;
        inset:0;
        z-index:2147483647;

        display:flex;
        justify-content:center;
        align-items:center;

        padding:20px;

        background:rgba(0,0,0,.75);
        backdrop-filter:blur(3px);
    `;

    const caixa = document.createElement("div");
    caixa.style.cssText = `
        width:100%;
        max-width:460px;
        max-height:85vh;
        overflow:auto;

        background:#111111;
        color:#f2f2f2;

        border:1px solid #806522;
        border-radius:8px;

        box-shadow:
            0 0 20px rgba(0,0,0,.55),
            inset 0 0 0 1px rgba(212,175,55,.08);

        padding:20px;

        font-family:Rajdhani,sans-serif;
    `;

    caixa.innerHTML = `
        <h2 style="
            margin:0 0 18px;
            text-align:center;
            color:#d4af37;
            font-size:24px;
            letter-spacing:1px;
            text-transform:uppercase;
            border-bottom:1px solid #2d2d2d;
            padding-bottom:10px;
        ">
            ${titulo}
        </h2>

        <div style="
            color:#d8d8d8;
            font-size:17px;
            line-height:1.5;
        ">
            ${html}
        </div>
    `;

    const fechar = document.createElement("button");

    fechar.type = "button";
    fechar.textContent = "OK";

    fechar.style.cssText = `
        display:block;
        margin:22px auto 0;

        width:120px;
        height:36px;

        background:#1b1b1b;
        color:#d4af37;

        border:1px solid #806522;
        border-radius:6px;

        font-family:inherit;
        font-size:14px;
        font-weight:700;
        letter-spacing:.8px;

        cursor:pointer;

        transition:.18s;
    `;

    fechar.onmouseenter = () => {
        fechar.style.background = "#242424";
        fechar.style.borderColor = "#d4af37";
    };

    fechar.onmouseleave = () => {
        fechar.style.background = "#1b1b1b";
        fechar.style.borderColor = "#806522";
    };

    fechar.onclick = () => fundo.remove();

    caixa.appendChild(fechar);
    fundo.appendChild(caixa);
    document.body.appendChild(fundo);

}

function girarRoletaProtocolos(origem){

    origem ??= ST0.agente?.origem;

    const chance=CHANCE_MANIFESTACAO[origem];

    if(chance===undefined){
        mostrarPopupRoleta("MANIFESTAÇÃO","Escolha uma origem na ficha.");
        return false;
    }

    if(Math.random()>=chance){
        mostrarPopupRoleta("MANIFESTAÇÃO","Nenhum Protocolo se manifestou.");
        return false;
    }

    const id=sortearProtocolo();

    if(!id){
        mostrarPopupRoleta("ROLETA","Todos os Protocolos da roleta já foram obtidos.");
        return false;
    }

    desbloquearProtocolo(id,origem);

    renderProtocolosComprados?.();

    const p=buscarProtocolo(id);

    const arquivo=!p.imagem
        ? "default.webp"
        : /\.(png|jpe?g|webp|gif|avif|svg)$/i.test(p.imagem)
            ? p.imagem
            : `${p.imagem}.webp`;

    mostrarPopupRoleta("PROTOCOLO MANIFESTADO",`
        <img src="img/protocolos/${arquivo}" alt="${p.nome}"
             style="display:block;max-width:100%;max-height:40vh;margin:0 auto 12px">
        <h3>${p.nome}</h3>
        <strong>${formatarCategoria(p.categoria)}</strong>
        <p>${p.descricao ?? ""}</p>
    `);

    return id;

}
//==================================================
// MANIFESTAÇÃO
//==================================================

function manifestarEco(){

    return girarRoletaProtocolos("eco");

}

//==================================================
// DEBUG
//==================================================

function manifestarEcoDebug(){

    const id=
        sortearProtocolo();

    if(!id){

        console.warn(
            "[ECO] Nenhum protocolo disponível."
        );

        return null;

    }

    const protocolo=
        buscarProtocolo(id);

    console.table(protocolo);

    return protocolo;

}

//==================================================
// TESTE ESTATÍSTICO
//==================================================

function testarRoletaProtocolos(quantidade=100000){

    const lista=montarListaRoleta(true);
    const resultado={};

    for(let i=0;i<quantidade;i++){
        const id=sortearDaLista(lista);
        resultado[id]=(resultado[id] ?? 0)+1;
    }

    console.table(
        Object.entries(resultado)
            .sort((a,b)=>b[1]-a[1])
            .map(([id,total])=>{
                const p=buscarProtocolo(id);
                return {
                    categoria:p?.categoria,
                    nome:p?.nome ?? id,
                    chance:(total/quantidade*100).toFixed(2)+"%"
                };
            })
    );

}

function alternarDisplay3(botao){

const display=botao.closest(".monitor-status");

display.classList.toggle("fechado");

const fechado=display.classList.contains("fechado");

botao.textContent=fechado?"+":"−";

localStorage.setItem("st0-display3",fechado?"0":"1");

}
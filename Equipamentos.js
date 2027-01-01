let invCategoriaAtual = "todos";

const INV = () => {
    garantirEquipamentos();
    return ST0.equipamentos.itens;
};

const EQUIP = () => {
    garantirEquipamentos();
    return ST0.equipamentos.equipados;
};

function garantirEquipamentos(){

    ST0.equipamentos ??= {};


    ST0.equipamentos.itens ??= [];


    ST0.equipamentos.equipados ??= {

        armaPrimaria:null,

        armaSecundaria:null,

        armadura:null,

        gadgets:[],

        consumiveis:[]

    };


    ST0.equipamentos.creditos ??= 1000;


    ST0.equipamentos.pesoAtual ??= 0;


    ST0.equipamentos.pesoMax ??= 15;


    return ST0.equipamentos;

}

//==================================================
// FIND ITEM
//==================================================

function findItem(uid,inv=INV()){

if(!uid)
return null;

return inv.find(item=>

item.uid===uid||
item.id===uid

)||null;

}

//==================================================
// EQUIPAR ITEM
//==================================================

// A marca "equipado" deve refletir o que está de fato nos slots
function sincronizarEquipados(){

    const e=EQUIP();

    const emUso=[
        e.armaPrimaria,
        e.armaSecundaria,
        e.armadura,
        ...(e.gadgets??[]),
        ...(e.consumiveis??[])
    ];

    INV().forEach(item=>{

        if(["armas","armaduras","gadgets","consumiveis"].includes(item.categoria))
            item.equipado=emUso.includes(item.uid);

    });

}

function equiparItem(uid){

    sincronizarEquipados();

    const item=findItem(uid);

    if(!item || item.categoria==="municoes")
        return;

    if(item.equipado)
        return;

    switch(item.categoria){

        case"armas":
            equiparArma(uid);
            break;

        case"armaduras":
            EQUIP().armadura=uid;
            break;

        case"gadgets":
            equiparLista("gadgets",uid,2);
            break;

        case"consumiveis":
            equiparLista("consumiveis",uid,2);
            break;

        default:
            return;

    }

    item.equipado=true;

    // desmarca o item que saiu do slot
    sincronizarEquipados();

    syncInventario();

    salvarEquipamentos();

    renderEquipamentos();

    window.atualizarEstado?.();

}
//==================================================
// EQUIPAR ARMA
//==================================================

function equiparArma(uid){

    const e=EQUIP();

    if(e.armaPrimaria===uid||e.armaSecundaria===uid)
        return;

    if(!e.armaPrimaria){

        e.armaPrimaria=uid;
        return;

    }

    if(!e.armaSecundaria){

        e.armaSecundaria=uid;
        return;

    }

    const antiga=findItem(e.armaSecundaria);

    if(antiga)
        antiga.equipado=false;

    e.armaSecundaria=e.armaPrimaria;
    e.armaPrimaria=uid;

}
//==================================================
// EQUIPAR LISTA
//==================================================

function equiparLista(chave,uid,limite){

const lista=EQUIP()[chave]??=[];

if(lista.includes(uid))
return;

if(lista.length<limite){

lista.push(uid);

}else{

lista.shift();
lista.push(uid);

}

}
//==================================================
// CARD BASE
//==================================================

function criarCard(item,modo="inventario",slot=""){

const div=document.createElement("div");

div.className=
`inventory-card modo-${modo}
${
item?.categoria==="gadgets"
?"gadget-item"
:""
}`;


if(!item || typeof item!=="object"){

div.innerHTML=`

<div class="equip-slot-vazio">

<div class="equip-slot-titulo">
${slot||"Slot"}
</div>

<div class="equip-slot-texto">
SLOT VAZIO
</div>

</div>

`;

return div;

}


const exibir =
item.categoria==="armas"
?calcularArma(item)
:item.categoria==="armaduras"
?calcularArmadura(item)
:item;


div.innerHTML=`

${renderTitulo(exibir,modo,slot)}

${renderImagem(exibir,modo)}

${renderConteudo(exibir,modo)}

${renderBotoes(exibir,item,modo)}

`;


ligarEventosCard(div,item);


return div;

}

//==================================================
// CARD Alcance Final
//==================================================


//==================================================
// CONTEÚDO DO CARD
//==================================================
const RENDERERS={

    armas:renderArma,

    armaduras:renderArmadura,

    gadgets:renderGadget,

    consumiveis:renderConsumivel,

    municoes:renderMunicao,

    vestuario:renderVestuario,

    mods_armas:renderModificacao,

    mods_armaduras:renderModificacao,

    modificacoes:renderModificacaoCorporal

};

function renderConteudo(item,modo="inventario"){

    if(!item)
        return "";

    const categoria=
        (item.categoria??"")
        .toLowerCase();

    if(categoria==="animais"){

        if(item.tipo==="equipamento")
            return renderEquipamentoAnimal(item,modo);

        if(item.tipo==="treinamento")
            return renderTreinamentoAnimal(item,modo);

        return renderAnimal(item,modo);

    }

    const renderer=
        RENDERERS[categoria];

    return renderer
        ?renderer(item,modo)
        :"";

}
/*==================================================
RENDER TÍTULO
==================================================*/
function renderTitulo(item,modo,nomeSlot){

    let categoria="EQUIPAMENTO";


    switch(item.categoria){

        case "armas":
            categoria="ARMA";
        break;


        case "armaduras":
            categoria="ARMADURA";
        break;


        case "municoes":
            categoria="MUNIÇÃO";
        break;


        case "gadgets":
            categoria="GADGET";
        break;


        case "consumiveis":
            categoria="CONSUMÍVEL";
        break;


        case "vestuario":
            categoria="VESTUÁRIO";
        break;


        case "mods_armas":
            categoria="MOD DE ARMA";
        break;


        case "mods_armaduras":
            categoria="MOD DE ARMADURA";
        break;


        case "modificacoes":
            categoria="IMPLANTE CORPORAL";
        break;

    }



    return`

<div class="inv-card-header">

<div class="inv-title-area">


${modo==="equipado"?`

<div class="slot-name">

${nomeSlot}

</div>

`:""}



<div class="inv-title">

${item.nome}

</div>



<div class="inv-subtitle">

${item.subcategoria?.toUpperCase()||categoria}

</div>


</div>



<div class="inv-tag">

${categoria}

</div>


</div>

`;

}


/*==================================================
RENDER BOTÕES
==================================================*/
function renderBotoes(exibir,item,modo="inventario"){

    const botoes=[];

    const add=(classe,texto,acao,extra="")=>{

        botoes.push(`

<button
class="${classe}"
data-action="${acao}"
data-uid="${item.uid}"
${extra}>

${texto}

</button>

`);

    };

    const categoria=(item.categoria||"").toLowerCase();

    const arma=categoria==="armas";
    const armadura=categoria==="armaduras";
    const gadget=categoria==="gadgets";
    const consumivel=categoria==="consumiveis";


    const itemComMods=arma||armadura;


    const arco=

        arma &&

        item.tipoMunicao==="arco";


    const armaDeFogo=

        arma &&

        !arco &&

        item.capacidade!=null &&

        item.tipoMunicao!=null;



    const habilidades=

        armadura

            ?modsAtivos(item)

            :[];


    const possuiHabilidades=

        habilidades.length>0;


    const ativa=

        possuiHabilidades

            ?habilidadeAtiva(item)

            :null;



    const usosBarra=(atual,maximo)=>{

        let barra="";

        for(let i=0;i<maximo;i++)

            barra+=i<atual?"■":"□";

        return barra;

    };



    switch(modo){


        //========================================
        // LOJA
        //========================================

        case"loja":


            add(
                "btn-comprar",
                "Comprar",
                "comprar"
            );


            add(
                "btn-info",
                "Info",
                "info"
            );


            add(
                "btn-carrinho",
                "Carrinho",
                "carrinho"
            );


        break;



        //========================================
        // INVENTÁRIO
        //========================================

        case"inventario":


            if(
                categoria!=="municoes"
            )

                add(
                    "btn-equipar",
                    "Equipar",
                    "equipar"
                );


            if(itemComMods)

                add(
                    "btn-mods",
                    "Mods",
                    "mods"
                );



            if(possuiHabilidades){


                add(

                    "btn-habilidades",

                    `${ativa.nome} ${ativa.usos.atual}/${ativa.usos.maximo}`,

                    "habilidades"

                );


                if(habilidades.length>1)

                    add(

                        "btn-trocar",

                        "Trocar",

                        "trocar-habilidade"

                    );


                add(

                    "btn-recarregar",

                    "Recarregar",

                    "recarregar-habilidades"

                );

            }



            if(gadget||consumivel)

                add(
                    "btn-usar",
                    "Usar",
                    "usar"
                );



            add(
                "btn-info",
                "Info",
                "info"
            );


            add(
                "btn-vender",
                "Vender",
                "vender"
            );


        break;



        //========================================
        // EQUIPADO
        //========================================
case"equipado":


    if(arco){


        add(

            "btn-atirar",

            "Atirar",

            "atirar"

        );


        add(

            "btn-recarga",

            item.flechaSelecionada

                ?"Preparar Flecha"

                :"Selecionar Flecha",

            "recarregar"

        );


        add(

            "btn-flecha",

            "Trocar Flecha",

            "trocar-flecha"

        );


    }else if(armaDeFogo){


        add(

            "btn-atirar",

            "Atirar",

            "atirar"

        );


        add(

            "btn-recarga",

            "Recarregar",

            "recarregar"

        );


        add(

            "btn-carregador",

            "Trocar Carregador",

            "trocar-carregador"

        );


    }


            if(itemComMods)

                add(

                    "btn-mods",

                    "Mods",

                    "mods"

                );



            if(possuiHabilidades){


                add(

                    "btn-habilidades",

                    `${ativa.nome} ${ativa.usos.atual}/${ativa.usos.maximo}`,

                    "habilidades"

                );


                if(habilidades.length>1)

                    add(

                        "btn-trocar",

                        "Trocar",

                        "trocar-habilidade"

                    );


                add(

                    "btn-recarregar",

                    "Recarregar",

                    "recarregar-habilidades"

                );

            }



            if(gadget){


                add(

                    "btn-usar",

                    "Usar",

                    "usar"

                );


                add(

                    "btn-rec-gadget",

                    "Recarga",

                    "recarregar-gadget"

                );

            }



            if(consumivel)

                add(

                    "btn-usar",

                    "Usar",

                    "usar"

                );



            add(

                "btn-info",

                "Info",

                "info"

            );


            add(

                "btn-guardar",

                "Guardar",

                "desequipar"

            );


        break;


    }



    const blocoHabilidades=

        possuiHabilidades

            ?`

<div class="card-habilidades">

${habilidades.map(h=>{


    const barra=

        h.usos

            ?usosBarra(

                h.usos.atual,

                h.usos.maximo

            )

            :"";


    const ativaClasse=

        item.habilidadeAtiva===h.slot

            ?" ativa"

            :"";



return`

<div class="card-habilidade${ativaClasse}">

<div class="card-habilidade-topo">

<b>${h.nome}</b>

<span>${SLOT_NOMES[h.slot]??h.slot}</span>

</div>


${
barra

?

`

<div class="card-habilidade-usos">

<span>${barra}</span>

<small>${h.usos.atual}/${h.usos.maximo}</small>

</div>

`

:""

}


</div>

`;

}).join("")}

</div>

`

:"";



    return`

<div class="card-actions">

${botoes.join("")}

</div>


${blocoHabilidades}

`;

}
//==================================================
// INFO ITEM
//==================================================


function abrirInfoItem(item){

if(!item)return;

const modal=document.getElementById("modal-info");
const titulo=document.getElementById("modal-info-title");
const body=document.getElementById("modal-info-body");

if(!modal||!titulo||!body)return;

let exibir;

switch((item.categoria??"").toLowerCase()){

case"armas":
exibir=calcularArma(item);
break;

case"armaduras":
exibir=calcularArmadura(item);
break;

default:
exibir=item;

}

titulo.textContent=exibir.nome;

const lista=v=>Array.isArray(v)?v:v?[v]:[];

const box=(titulo,texto)=>`
<div class="weapon-section">
<div class="weapon-section-title">${titulo}</div>
<div class="weapon-desc">${texto}</div>
</div>`;

let html="";

switch((exibir.categoria??"").toLowerCase()){

case"municoes":

html+=box(
"INFORMAÇÕES",
`
<b>Tipo:</b> ${exibir.tipoMunicao??"-"}<br>
<b>Categoria:</b> ${exibir.subcategoria??"-"}<br>
${exibir.calibre?`<b>Calibre:</b> ${exibir.calibre}<br>`:""}
${exibir.tipoFlecha?`<b>Flecha:</b> ${exibir.tipoFlecha}<br>`:""}
${exibir.tipoCarga?`<b>Carga:</b> ${exibir.tipoCarga}<br>`:""}
<b>Quantidade:</b> ${exibir.quantidade??0}<br>
<b>Peso:</b> ${(exibir.peso??0).toFixed(2)} kg
`
);

break;

case"gadgets":

html+=box(
"INFORMAÇÕES",
`
<b>Tipo:</b> ${exibir.tipo??exibir.funcao??"-"}<br>
${exibir.assinatura?`<b>Assinatura:</b> ${exibir.assinatura}<br>`:""}
<b>Cargas:</b> ${exibir.cargas??exibir.cargaMax??"∞"}<br>
<b>Peso:</b> ${(exibir.peso??0).toFixed(2)} kg<br>
<b>Patente:</b> ${exibir.patente??"-"}
`
);

break;

case"consumiveis":

html+=box(
"INFORMAÇÕES",
`
${exibir.tipo?`<b>Tipo:</b> ${exibir.tipo}<br>`:""}
<b>Peso:</b> ${(exibir.peso??0).toFixed(2)} kg<br>
<b>Patente:</b> ${exibir.patente??"-"}
`
);

break;

}
if(exibir.descricao)
html+=box("DESCRIÇÃO",exibir.descricao);

if(exibir.propriedade)
html+=box("PROPRIEDADE",exibir.propriedade);

const tracos=lista(exibir.tracos??exibir.traco);
const efeitos=lista(exibir.efeitos??exibir.efeito);

if(tracos.length)
html+=box(
"TRAÇOS",
tracos.map(x=>"• "+x).join("<br>")
);

if(efeitos.length)
html+=box(
"EFEITOS",
efeitos.map(x=>"• "+x).join("<br><br>")
);

const mods=Object.values(exibir.mods??{})
.map(id=>buscarMod(id))
.filter(Boolean);

if(mods.length){

html+=`
<div class="weapon-section">
<div class="weapon-section-title">
MODIFICAÇÕES INSTALADAS
</div>
<div class="weapon-cards">
`;

for(const mod of mods){

const bonus=Object.entries(mod.bonus??{})
.map(([k,v])=>`${k}: ${v>0?"+":""}${v}`)
.join("<br>");

html+=`
<div class="weapon-card">

<div class="weapon-card-title">
${mod.nome}
</div>

${bonus?
`<div class="weapon-card-list">
<b>BÔNUS</b><br>
${bonus}
</div>`
:""}

${mod.descricao?
`<div class="weapon-card-desc">
${mod.descricao}
</div>`
:""}

${lista(mod.tracos??mod.traco).length?
`<div class="weapon-card-list">
<b>TRAÇOS</b><br>
${lista(mod.tracos??mod.traco).join("<br>")}
</div>`
:""}

${lista(mod.efeitos??mod.efeito).length?
`<div class="weapon-card-list">
<b>EFEITOS</b><br>
${lista(mod.efeitos??mod.efeito).join("<br>")}
</div>`
:""}

</div>
`;

}

html+=`
</div>
</div>
`;

}
switch((exibir.categoria??"").toLowerCase()){

case"armas":{

const carregador=buscarCarregadorEquipado(item.uid);
const flecha=buscarFlechaEquipada(item.uid);

const mostrarMunicao=(titulo,municao)=>{

html+=box(
titulo,
`
${municao.descricao??""}

${lista(municao.tracos??municao.traco).length?
`<br><br><b>TRAÇOS</b><br>${lista(municao.tracos??municao.traco).map(x=>"• "+x).join("<br>")}`
:""}

${lista(municao.efeitos??municao.efeito).length?
`<br><br><b>EFEITOS</b><br>${lista(municao.efeitos??municao.efeito).map(x=>"• "+x).join("<br>")}`
:""}
`
);

};

if(carregador){

const municao=ST0.equipamentos.itens.find(i=>
i.categoria==="municoes"&&
i.id===carregador.municao
);

if(municao)
mostrarMunicao(
"MUNIÇÃO EQUIPADA",
municao
);

}else if(flecha){

mostrarMunicao(
"FLECHA EQUIPADA",
flecha
);

}else{

html+=box(
"PROJÉTIL",
"Nenhuma munição equipada."
);

}

break;

}

}

body.innerHTML=html;

modal.classList.add("ativo");

}
function fecharInfoItem(){

    document
        .getElementById("modal-info")
        ?.classList.remove("ativo");

}
//==================================================
// EVENTOS DOS CARDS
//==================================================
function ligarEventosCard(card,item){

    const acoes={

        equipar:()=>equiparItem(item.uid),

        desequipar:()=>desequiparItem(item.uid),


        mods:()=>abrirEditorMods(item),


        habilidades:()=>usarHabilidadeItem(item),


        "trocar-habilidade":()=>{

            trocarHabilidade(item);

            renderEquipamentos();

        },


        "recarregar-habilidades":()=>{

            restaurarUsosMods(item);

            renderEquipamentos();

        },


        info:()=>abrirInfoItem(item),


        atirar:()=>atirarArma(item.uid),


        recarregar:()=>recarregarArma(item.uid),


        "trocar-flecha":()=>{

            const arma=calcularArma(item);


            if(
                arma.tipoMunicao==="arco"
            ){

                abrirPopupFlechas(

                    item,

                    arma

                );

            }

        },

        "trocar-carregador":()=>{

    const arma=
        calcularArma(item);


    const carregadores=
        buscarCarregadores(
            arma.tipoMunicao
        ).filter(
            c=>
                c.capacidade===arma.capacidade
        );


    abrirPopupCarregadores(

        item,

        arma,

        carregadores

    );

},


        "recarregar-gadget":()=>recarregarGadget(item.uid),


        usar:()=>{

            if(
                item.categoria==="gadgets"
            )

                usarGadget(item.uid);

            else if(
                item.categoria==="consumiveis"
            )

                usarConsumivel(item.uid);

        },


        vender:()=>venderItem(item.uid),


        remover:()=>removerItem(item.uid),


        inspecionar:()=>{},


        comprar:()=>comprarItem(item.id,1),


        carrinho:()=>adicionarAoCarrinho(item,1)

    };


    card.querySelectorAll("[data-action]").forEach(btn=>{

        btn.onclick=()=>{

            acoes[btn.dataset.action]?.();

        };

    });

}
//==================================================
// RENDER EQUIPAMENTOS
//==================================================
function renderEquipamentos(){

ST0.equipamentos??={};

ST0.equipamentos.tela??="inventario";

sincronizarEquipados();


if(
ST0.equipamentos.tela==="modificacoes"
){

renderModificacoes();

atualizarSwitchEquipamentos();

return;

}


const inv=INV();

if(!Array.isArray(inv))
    return;


const equipados=EQUIP();

equipados.gadgets??=[];
equipados.consumiveis??=[];


let lista=inv.filter(

item=>!isEquipped(item)

);


if(invCategoriaAtual!=="todos")

lista=lista.filter(

item=>item.categoria===invCategoriaAtual

);



const grupos={};


lista=lista.reduce((resultado,item)=>{


if(item.categoria!=="municoes"){

resultado.push(item);

return resultado;

}



const grupo=grupos[item.id];



if(grupo){

grupo.quantidade+=item.quantidade??0;

grupo.caixas++;

return resultado;

}



grupos[item.id]={

...structuredClone(item),

quantidade:item.quantidade??0,

caixas:1,

grupo:true,

itens:[item]

};


resultado.push(
grupos[item.id]
);


return resultado;


},[]);



const container=
document.getElementById(
"lista-equipamentos"
);


if(!container)
    return;



container.replaceChildren();



if(lista.length){


const fragment=
document.createDocumentFragment();


for(const item of lista)


fragment.appendChild(

criarCard(
item,
"inventario"
)

);



container.appendChild(fragment);



}else{


container.innerHTML=`

<div class="inventario-vazio"></div>

`;

}



renderSlots(
equipados,
inv
);


recalcularPeso();

atualizarPesoUI?.();

atualizarBancoUI();


atualizarSwitchEquipamentos();

}


//====================================//
//             Trocar Tela             //
//====================================//

function trocarTelaEquipamentos(tela){

if(
tela!=="inventario" &&
tela!=="modificacoes"
)
return;


ST0.equipamentos??={};

ST0.equipamentos.tela=tela;



const inventario=
document.getElementById(
"tela-inventario-equip"
);


const modificacoes=
document.getElementById(
"tela-modificacoes-equip"
);



if(!inventario || !modificacoes)
    return;



if(tela==="modificacoes"){


inventario.classList.add(
"oculto"
);


modificacoes.classList.remove(
"oculto"
);


renderModificacoes();


}else{


modificacoes.classList.add(
"oculto"
);


inventario.classList.remove(
"oculto"
);


renderEquipamentos();


}



atualizarSwitchEquipamentos();

}

//====================================//
//        Atualizar Switch             //
//====================================//
function atualizarSwitchEquipamentos(){

const botoes=
document.querySelectorAll(
".equipamentos-switch button"
);


botoes.forEach(btn=>{

btn.classList.remove("ativo");

});



const ativo=
document.querySelector(
`[data-tela-equip="${ST0.equipamentos.tela}"]`
);


ativo?.classList.add("ativo");

}


//===========================//
//       Render Modificacoes //
//===========================//
function renderModificacoes(){


const container =
document.getElementById(
"lista-modificacoes"
);



if(!container)
    return;



container.replaceChildren();



container.innerHTML = `


<div class="modificacoes-container">



<!--==================================================
PAINEL ESQUERDO
===================================================-->

<section class="mods-disponiveis">


<header class="panel-header">

<h2>
DISPONÍVEIS
</h2>

<span>
BANCO DE MODIFICAÇÕES NS
</span>

</header>



<div class="mods-filtro">


<input 
type="text"
id="pesquisa-modificacoes
placeholder="PESQUISAR MODIFICAÇÃO..."
>


<div class="mods-categorias">


<button class="mod-cat ativo">
TODOS
</button>


<button class="mod-cat">
NEURAL
</button>


<button class="mod-cat">
ÓPTICO
</button>


<button class="mod-cat">
PRÓTESES
</button>


</div>


</div>



<div id="lista-modificacoes-disponiveis">


</div>



</section>





<!--==================================================
PAINEL CENTRAL
===================================================-->



<section class="mods-corpo">


<header class="panel-header">


<h2>
CORPO OPERACIONAL
</h2>


<span>
BIO-MAPPING SYSTEM
</span>


</header>




<div class="mapa-corporal">



<div class="corpo-silhueta">

</div>




<div 
class="slot-corpo neural"
data-slot="neural"
>


<div class="slot-ponto"></div>


<span>
NEURAL
</span>


<strong>
SLOT VAZIO
</strong>


</div>





<div 
class="slot-corpo optico"
data-slot="optico"
>


<div class="slot-ponto"></div>


<span>
ÓPTICO
</span>


<strong>
SLOT VAZIO
</strong>


</div>





<div 
class="slot-corpo braco-direito"
data-slot="bracoDireito"
>


<div class="slot-ponto"></div>


<span>
BRAÇO DIREITO
</span>


<strong>
SLOT VAZIO
</strong>


</div>





<div 
class="slot-corpo braco-esquerdo"
data-slot="bracoEsquerdo"
>


<div class="slot-ponto"></div>


<span>
BRAÇO ESQUERDO
</span>


<strong>
SLOT VAZIO
</strong>


</div>





<div 
class="slot-corpo torso"
data-slot="torso"
>


<div class="slot-ponto"></div>


<span>
TORÇO
</span>


<strong>
SLOT VAZIO
</strong>


</div>





<div 
class="slot-corpo perna-direita"
data-slot="pernaDireita"
>


<div class="slot-ponto"></div>


<span>
PERNA DIREITA
</span>


<strong>
SLOT VAZIO
</strong>


</div>





<div 
class="slot-corpo perna-esquerda"
data-slot="pernaEsquerda"
>


<div class="slot-ponto"></div>


<span>
PERNA ESQUERDA
</span>


<strong>
SLOT VAZIO
</strong>


</div>



</div>


</section>





<!--==================================================
PAINEL DIREITO
===================================================-->



<section class="mods-info">



<header class="panel-header">

<h2>
DIAGNÓSTICO
</h2>

<span>
STATUS CORPORAL
</span>


</header>




<div id="info-modificacao">


<h3>
SISTEMA ONLINE
</h3>


<p>
Selecione uma modificação ou slot corporal.
</p>


</div>



</section>



</div>


`;



renderListaModificacoes();

renderSlotsCorporais();

atualizarDiagnosticoModificacao();



}

document
.getElementById("btnInventarioEquip")
?.addEventListener(
"click",
()=>{

trocarTelaEquipamentos(
"inventario"
);

}
);



document
.getElementById("btnModificacoesEquip")
?.addEventListener(
"click",
()=>{

trocarTelaEquipamentos(
"modificacoes"
);

}
);
//====================================//
//          Equipar Armadura
//===================================//
function equiparArmadura(uid){

    EQUIP().armadura =
        uid;
atualizarEstado();
}

function agruparItensInventario(itens){

    const resultado=[];
    const grupos={};

    for(const item of itens){

        if(item.categoria!=="municoes"){

            resultado.push(item);

            continue;

        }

        const chave=item.id;

        if(!grupos[chave]){

            grupos[chave]={

                ...structuredClone(item),

                __grupo:true,

                __itens:[],

                caixas:0,

                quantidade:0

            };

            resultado.push(grupos[chave]);

        }

        grupos[chave].caixas++;

        grupos[chave].quantidade+=item.quantidade??1;

        grupos[chave].__itens.push(item);

    }

    return resultado;

}
//==================================================
// DESEQUIPAR ITEM
//==================================================

function desequiparItem(uid){

const e=EQUIP();

const removerLista=lista=>{

const i=lista.indexOf(uid);

if(i!==-1)
lista.splice(i,1);
};

if(e.armaPrimaria===uid){

e.armaPrimaria=e.armaSecundaria??null;
e.armaSecundaria=null;

}

else if(e.armaSecundaria===uid){

e.armaSecundaria=null;

}

else if(e.armadura===uid){

e.armadura=null;

}

else{

removerLista(e.gadgets??[]);
removerLista(e.consumiveis??[]);

}

const item=findItem(uid);

if(item)
item.equipado=false;

syncInventario();
salvarEquipamentos();
renderEquipamentos();


    window.atualizarEstado?.();

}


function agruparPorCategoria(lista) {
    return lista.reduce((acc, item) => {
        (acc[item.categoria] ??= []).push(item);
        return acc;
    }, {});
}



function usarItem(item) {
    if (item.categoria === "gadgets") return usarGadget(item.id);
    if (item.categoria === "consumiveis") return usarConsumivel(item.id);
}




function initInventarioTabs(){

    const tabs=document.querySelectorAll(".inv-tab");

    if(!tabs.length)
        return;

    tabs.forEach(btn=>{

        btn.onclick=()=>{

            tabs.forEach(tab=>
                tab.classList.remove("active")
            );

            btn.classList.add("active");

            invCategoriaAtual=btn.dataset.cat;

            renderEquipamentos();

        };

    });

}


function recarregarGadget(uid){

    const gadget =
        ST0.equipamentos.itens
        .find(i => i.uid === uid);



    if(!gadget){

        mostrarPopupCredito(
            "Gadget não encontrado."
        );

        return;

    }



    if(
        gadget.categoria !== "gadgets" &&
        gadget.categoria !== "gadget"
    ){

        return;

    }



    const max =
        gadget.cargasMax ??
        gadget.cargas ??
        1;



    gadget.cargasMax =
        max;



    gadget.cargas =
        gadget.cargasMax;



    mostrarPopupCredito(
        `${gadget.nome}: cargas restauradas (${gadget.cargas}/${gadget.cargasMax})`
    );



    renderEquipamentos();
    atualizarPesoUI();
    salvarEquipamentos();

}
function adicionarItem(item){

    if(!item)
        return false;


    ST0.equipamentos ??={};
    ST0.equipamentos.itens ??=[];


    const novoItem=structuredClone(item);


    novoItem.uid=

        crypto.randomUUID?.()

        ??

        (
            Date.now()
            +"_"+
            Math.random()
            .toString(36)
            .substring(2)
        );


    novoItem.idOriginal=item.id;



    // ==========================
    // MODS EQUIPAMENTOS
    // ==========================

    if(

        novoItem.categoria==="mods_armas"

        ||

        novoItem.categoria==="mods_armaduras"

    ){

        ST0.mods ??={};
        ST0.mods.inventario ??={};


        ST0.mods.inventario[novoItem.id]=

            (ST0.mods.inventario[novoItem.id]??0)

            +

            (Number(novoItem.quantidade)||1);


        salvarMods?.();


        return true;

    }



    // ==========================
    // MODIFICAÇÕES CORPORAIS
    // ==========================

    if(novoItem.categoria==="modificacoes"){


        ST0.modificacoes ??={};

        ST0.modificacoes.inventario ??={};



        ST0.modificacoes.inventario[novoItem.id]=

            (ST0.modificacoes.inventario[novoItem.id]??0)

            +

            (Number(novoItem.quantidade)||1);



        window.salvarModificacoes?.();


        return true;

    }



    // ==========================
    // ESTADO
    // ==========================

    novoItem.equipado=false;


    novoItem.quantidade=

        Number(item.quantidade)||1;



    // ==========================
    // ADICIONA
    // ==========================

    ST0.equipamentos.itens.push(
        novoItem
    );



    // ==========================
    // ATUALIZA
    // ==========================

    finalizarAdicaoInventario();


    return true;

}
function buscarItem(categoria,id){

    if(!categoria||!id)
        return null;

    return (

        window.ST0_CATALOGO?.[categoria] ?? []

    ).find(

        item=>item.id===id

    ) ?? null;

}

function finalizarAdicaoInventario(){

    syncInventario();

    renderEquipamentos();

    atualizarPesoUI?.();

    atualizarCreditos();

    salvarEquipamentos();

    if(typeof salvarST0 === "function"){
        salvarST0();
    }
}

//==================================================
// RENDER SLOT
//==================================================

function renderSlot(id,titulo,uid,inv){

const slot=document.getElementById(id);

if(!slot)
return;

const item=uid?findItem(uid,inv):null;

slot.replaceChildren(

criarCard(item,"equipado",titulo)

);

}
//==================================================
// RENDER LISTA DE SLOTS
//==================================================

function renderListaSlots(id,titulo,itens=[],limite,inv){

const slot=document.getElementById(id);

if(!slot)
return;

slot.replaceChildren();

for(let i=0;i<limite;i++){

slot.appendChild(

criarCard(

itens[i]?findItem(itens[i],inv):null,

"equipado",

`${titulo} ${i+1}`

)

);

}

}
//==================================================
// RENDER SLOTS
//==================================================

function renderSlots(equipados,inv){

    if(!equipados || !Array.isArray(inv))
        return;

    equipados.gadgets ??= [];
    equipados.consumiveis ??= [];

    renderSlot(
        "slot-arma-primaria",
        "Arma Primária",
        equipados.armaPrimaria,
        inv
    );

    renderSlot(
        "slot-arma-secundaria",
        "Arma Secundária",
        equipados.armaSecundaria,
        inv
    );

    renderSlot(
        "slot-armadura",
        "Armadura",
        equipados.armadura,
        inv
    );

    renderListaSlots(
        "slot-gadgets",
        "Gadget",
        equipados.gadgets,
        2,
        inv
    );

    renderListaSlots(
        "slot-consumiveis",
        "Consumível",
        equipados.consumiveis,
        2,
        inv
    );

}
// =================================================
// SISTEMA DE PESO
// ==================================================

function checkPeso(item){

    if(!item)
        return false;


    recalcularPeso();


    const pesoAtual =
        ST0.equipamentos.pesoAtual ?? 0;


    const pesoMax =
        calcularPesoMax();



    let pesoItem =
        Number(item.peso ?? 0);



    if(item.categoria !== "municoes"){

        pesoItem *=
        Number(item.quantidade ?? 1);

    }



    return (
        pesoAtual + pesoItem
    ) <= pesoMax;

}
// ==================================================
// PESO MÁXIMO
// ==================================================

function atualizarPesoMaximoUI(){

    const pesoMax =
        calcularPesoMax();



    ST0.equipamentos.pesoMax =
        pesoMax;



    const el =
        document.getElementById(
            "peso-max"
        );


    if(el){

        el.textContent =
            pesoMax.toFixed(1);

    }

}

// ==================================================
// RECALCULAR PESO INVENTÁRIO
// ==================================================
function recalcularPeso(){

    ST0.equipamentos ??= {};
    ST0.equipamentos.itens ??=[];


    let total = 0;


    for(const item of ST0.equipamentos.itens){


        if(!item)
            continue;


        const peso =
            Number(item.peso ?? 0);


        const quantidade =
            Number(item.quantidade ?? 1);



        // munição já representa caixa/pacote
        if(item.categoria === "municoes"){

            total += peso;

            continue;

        }



        total +=
            peso * quantidade;


    }



    ST0.equipamentos.pesoAtual =
        total;



    return total;

}
// ==================================================
// CALCULAR LIMITE DE CARGA
// ==================================================

// ==================================================
// CALCULAR LIMITE DE CARGA
// ==================================================
function calcularPesoMax(){

    garantirAtributos?.();

    garantirProtocolos?.();

    garantirSistemaModificacoes?.();

    const atributos=
    ST0.atributos ?? {};

    const forca=
    Number(
        obterNivelAtributo?.("forca")
        ?? atributos.forca
        ?? 4
    );

    const tabela={

        4:15,
        6:25,
        8:40,
        10:60,
        12:85

    };

    let pesoMax=
    tabela[forca] ?? 15;


    const itens=
    ST0.equipamentos?.itens ?? [];


    /*==========================================
    BÔNUS DE EQUIPAMENTOS
    ==========================================*/

    for(const item of itens){

        if(!item)
            continue;


        if(
            item.id==="mochila_modular"
        ){

            pesoMax*=1.5;

        }


        if(

            item.nome==="Atlas Q-3"

            &&

            item.equipado===true

        ){

            pesoMax+=20;

        }


        if(

            item.bonusCarga

            &&

            item.equipado===true

        ){

            pesoMax+=Number(
                item.bonusCarga
            );

        }

    }


    /*==========================================
    BÔNUS DE PROTOCOLOS
    ==========================================*/

    pesoMax+=Number(
        calcularBonusCargaProtocolos?.() ?? 0
    );


    /*==========================================
    BÔNUS DE MODIFICAÇÕES
    ==========================================*/

    pesoMax+=
    obterBonusModificacao(
        "bonusCarga"
    );


    return Number(pesoMax) || 0;

}
function atualizarPesoUI(){

    garantirEquipamentos?.();
    garantirAtributos?.();
    garantirProtocolos?.();

    recalcularPeso();


    const pesoMax=
    Number(calcularPesoMax()) || 0;


    ST0.equipamentos.pesoMax=pesoMax;


    const pesoAtual=
    Number(ST0.equipamentos.pesoAtual) || 0;



    document.querySelectorAll(".peso-atual")
    .forEach(el=>{

        el.textContent=pesoAtual.toFixed(1);

    });



    document.querySelectorAll(".peso-max")
    .forEach(el=>{

        el.textContent=pesoMax.toFixed(1);

    });



    const percentual=
    Math.min(
        (pesoAtual/Math.max(pesoMax,1))*100,
        100
    );



    /*==========================================
    BARRA SEGMENTADA
    ==========================================*/


    document.querySelectorAll(".peso-bar")
    .forEach(bar=>{


        const segmentos=
        bar.querySelectorAll(".peso-segment");


        if(!segmentos.length)
            return;



        const ativos=
        Math.round(
            (percentual/100)*segmentos.length
        );



        segmentos.forEach((seg,i)=>{


            seg.className="peso-segment";


            if(i<ativos){


                if(percentual>=90){

                    seg.classList.add("danger");


                }else if(percentual>=70){


                    seg.classList.add("warning");


                }else{


                    seg.classList.add("on");


                }

            }


        });


    });



    /*==========================================
    TEXTO EXTRA
    ==========================================*/


    document.querySelectorAll(".pesoPercentual")
    .forEach(el=>{

        el.textContent=
        Math.round(percentual)+"%";

    });



    document.querySelectorAll(".statusInventario")
    .forEach(status=>{


        if(percentual<=50){

            status.textContent="OPERACIONAL";


        }else if(percentual<=70){


            status.textContent="CARGA MODERADA";


        }else if(percentual<=90){


            status.textContent="CARGA ELEVADA";


        }else if(percentual<100){


            status.textContent="LIMITE";


        }else{


            status.textContent="SOBRECARGA";


        }


    });



    const restante=
    Math.max(0,pesoMax-pesoAtual);



    document.querySelectorAll(".pesoLivre")
    .forEach(el=>{

        el.textContent=
        restante.toFixed(1)+" KG LIVRES";

    });


}
// ==================================================
//              ATIRAR ARMA
// ==================================================
//==================================================
// ATIRAR
//==================================================
function atirarArma(uid){

    const armaOriginal=ST0.equipamentos.itens.find(

        i=>i.uid===uid

    );

    if(!armaOriginal){

        mostrarPopupCredito(

            "Arma não encontrada."

        );

        return;

    }


    const arma=calcularArma(armaOriginal);


    if(
        !arma.tipoMunicao||
        !arma.capacidade
    ){

        mostrarPopupCredito(

            "Essa arma não usa munição."

        );

        return;

    }


    //====================================
    // ARCOS
    //====================================

    if(
        arma.tipoMunicao==="arco"
    ){

        if(
            !armaOriginal.flechaPreparada||
            armaOriginal.flechaPreparada<=0
        ){

            mostrarPopupCredito(

                "Nenhuma flecha preparada."

            );

            return;

        }


        const flecha=ST0.equipamentos.itens.find(

            i=>

                i.id===armaOriginal.flechaSelecionada

                &&

                (i.quantidade??0)>0

        );


        if(!flecha){

            armaOriginal.flechaPreparada=0;

            salvarEquipamentos();

            mostrarPopupCredito(

                "Sem flechas disponíveis."

            );

            renderEquipamentos();

            return;

        }


        flecha.quantidade--;

        armaOriginal.flechaPreparada--;

        somDisparo(arma);


        if(
            flecha.quantidade<=0
        ){

            ST0.equipamentos.itens=

                ST0.equipamentos.itens.filter(

                    i=>

                        i.uid!==flecha.uid

                );

        }


        renderEquipamentos();

        atualizarPesoUI();

        salvarEquipamentos();

        return;

    }


    //====================================
    // ARMAS DE FOGO
    //====================================

    const carregador=buscarCarregadorEquipado(uid);


    if(!carregador){

        mostrarPopupCredito(

            "Nenhum carregador equipado."

        );

        return;

    }


    if(
        carregador.atual<=0
    ){

        mostrarPopupCredito(

            "Carregador vazio."

        );

        return;

    }


    carregador.atual=Math.max(

        0,

        carregador.atual-1

    );

    somDisparo(arma);

    renderEquipamentos();

    atualizarPesoUI();

    atualizarCreditos?.();

    salvarEquipamentos();

}
//==================================================
// BUSCAR CARREGADORES
//==================================================
function buscarCarregadores(tipoMunicao){

    ST0.equipamentos.carregadores??={};

    ST0.equipamentos.carregadores[tipoMunicao]??=[];

    return ST0.equipamentos.carregadores[tipoMunicao];

}
//==================================================
// CRIAR CARREGADOR
//==================================================
function criarCarregador(
    tipoMunicao,
    capacidade,
    idMunicao,
    quantidade,
    tipo="carregador"
){

    const carregador={

        uid:crypto.randomUUID(),

        tipoMunicao,

        tipo,

        capacidade,

        atual:Math.min(
            quantidade,
            capacidade
        ),

        municao:idMunicao

    };


    buscarCarregadores(
        tipoMunicao
    ).push(
        carregador
    );


    salvarEquipamentos();


    return carregador;

}

function consumirMunicao(
    idMunicao,
    quantidade
){

    let restante=quantidade;

    const caixas=ST0.equipamentos.itens
        .filter(i=>

            i.categoria==="municoes"

            &&

            i.id===idMunicao

            &&

            (i.quantidade??0)>0

        )
        .sort(

            (a,b)=>

                a.quantidade-b.quantidade

        );

    for(const caixa of caixas){

        if(restante<=0)
            break;

        const usar=Math.min(

            caixa.quantidade,

            restante

        );

        caixa.quantidade-=usar;

        restante-=usar;

    }

    ST0.equipamentos.itens=
        ST0.equipamentos.itens.filter(i=>

            i.categoria!=="municoes"

            ||

            (i.quantidade??0)>0

        );

    salvarEquipamentos();

    return{

        consumido:quantidade-restante,

        restante

    };

}
function buscarFlechaEquipada(uidArma){

    const arma=ST0.equipamentos.itens.find(
        i=>i.uid===uidArma
    );

    if(!arma)
        return null;


    if(arma.tipoMunicao!=="arco")
        return null;


    const idFlecha=
        arma.flechaSelecionada ??
        arma.flechaEquipada ??
        arma.municao;


    if(!idFlecha)
        return null;


    const flechas=ST0.equipamentos.itens.filter(

        i=>

            i.categoria==="municoes"

            &&

            i.id===idFlecha

            &&

            (i.quantidade??0)>0

    );


    if(!flechas.length)
        return null;


    return {

        ...flechas[0],

        quantidade:

            flechas.reduce(

                (total,f)=>

                    total+(f.quantidade??0),

                0

            )

    };

}


function quantidadeFlechaDisponivel(idFlecha){

    return ST0.equipamentos.itens

        .filter(

            i=>

                i.categoria==="municoes"

                &&

                i.id===idFlecha

        )

        .reduce(

            (total,f)=>

                total+(f.quantidade??0),

            0

        );

}

function abrirPopupCarregadores(
    armaOriginal,
    arma
){

    if(
        arma.tipo==="Arco"
    ){

        abrirPopupFlechas(

            armaOriginal,

            arma

        );

        return;

    }


    if(
        arma.subcategoria==="revolveres"
    ){

        abrirPopupTambores(

            armaOriginal,

            arma

        );

        return;

    }


    abrirPopupCarregadoresPadrao(

        armaOriginal,

        arma,

        buscarCarregadores(

            arma.tipoMunicao

        ).filter(

            c=>

                c.capacidade===arma.capacidade

        )

    );

}
//==================================================
// BUSCAR CARREGADOR EQUIPADO
//==================================================
function buscarCarregadorEquipado(uidArma){

    const arma=
        ST0.equipamentos.itens.find(
            i=>i.uid===uidArma
        );

    if(!arma)
        return null;


    const armaCalculada=
        calcularArma(arma);


    if(
        armaCalculada.tipoMunicao==="arco" ||
        armaCalculada.tipoMunicao==="flechas"
    )
        return null;


    if(!arma.carregador)
        return null;


    const carregador=
        buscarCarregadores(
            armaCalculada.tipoMunicao
        ).find(
            c=>c.uid===arma.carregador
        )??null;


    if(
        !carregador ||

        carregador.tipoMunicao!==
        armaCalculada.tipoMunicao ||

        carregador.capacidade!==
        armaCalculada.capacidade
    ){

        arma.carregador=null;

        salvarEquipamentos();

        return null;

    }


    return carregador;

}
//==================================================
// EQUIPAR CARREGADOR
//==================================================

function equiparCarregador(
    uidArma,
    uidCarregador
){

    const arma=ST0.equipamentos.itens.find(
        i=>i.uid===uidArma
    );

    if(!arma)
        return false;


    const armaCalculada=calcularArma(arma);


    // =====================
    // ARMAS DE ARCO
    // =====================

    if(
        armaCalculada.tipoMunicao==="arco" ||
        armaCalculada.tipoMunicao==="flechas"
    ){

        const flecha=
            ST0.equipamentos.itens.find(
                i=>
                    i.uid===uidCarregador &&
                    i.categoria==="municoes"
            );

        if(!flecha)
            return false;

        if(
            flecha.tipoMunicao!=="arco"
        )
            return false;

        arma.flechaEquipada=flecha.id;

        salvarEquipamentos();

        return true;

    }


    // =====================
    // ARMAS COM CARREGADOR
    // =====================

    const carregador=
        buscarCarregadores(
            armaCalculada.tipoMunicao
        ).find(
            c=>c.uid===uidCarregador
        );

    if(!carregador)
        return false;

    if(
        carregador.tipoMunicao!==armaCalculada.tipoMunicao
    )
        return false;

    if(
        carregador.capacidade!==armaCalculada.capacidade
    )
        return false;
arma.carregador=carregador.uid;

somRecarga(arma);

    salvarEquipamentos();

    return true;

}

//==================================================
// RECARREGAR
//==================================================

function recarregarArma(uid){

    const armaOriginal=ST0.equipamentos.itens.find(
        i=>i.uid===uid
    );

    if(!armaOriginal)
        return;


    const arma=calcularArma(armaOriginal);


    if(
        !arma.tipoMunicao||
        !arma.capacidade
    ){

        mostrarPopupCredito(
            "Essa arma não usa munição."
        );

        return;

    }


    //==================================================
    // ARCO
    //==================================================

    if(
        arma.tipoMunicao==="arco"
    ){

        if(
            !armaOriginal.flechaSelecionada
        ){

            abrirPopupFlechas(
                armaOriginal,
                arma
            );

            return;

        }


        const quantidade=
            quantidadeFlechaDisponivel(
                armaOriginal.flechaSelecionada
            );


        if(
            quantidade<=0
        ){

            armaOriginal.flechaSelecionada=null;

            armaOriginal.flechaPreparada=0;

            salvarEquipamentos();

            abrirPopupFlechas(
                armaOriginal,
                arma
            );

            return;

        }


        armaOriginal.flechaPreparada=
            Math.min(
                arma.capacidade,
                quantidade
            );

        somRecarga(arma);

        salvarEquipamentos();

        renderEquipamentos();

        atualizarPesoUI();

        return;

    }


    //==================================================
    // CARREGADORES
    //==================================================
const carregadores=
    buscarCarregadores(
        arma.tipoMunicao
    ).filter(
        c=>
            c.capacidade===arma.capacidade
    );


const carregadorAtual=
    buscarCarregadorEquipado(
        armaOriginal.uid
    );


const municaoAnterior=
    carregadorAtual
    ?carregadorAtual.municao
    :null;


const carregadorDisponivel=
    carregadores
        .filter(
            c=>

                c.uid!==armaOriginal.carregador &&

                c.atual>0
        )
        .sort(
            (a,b)=>

                b.atual-a.atual
        )[0];


if(
    carregadorDisponivel
){

    equiparCarregador(
        armaOriginal.uid,
        carregadorDisponivel.uid
    );


    if(
        carregadorDisponivel.municao!==municaoAnterior
    ){

        const municao=
            ST0.equipamentos.itens.find(
                i=>
                    i.id===
                    carregadorDisponivel.municao
            );


        if(municao){

            mostrarPopupST0(

                `Munição equipada: ${municao.nome}`,

                "confirmar"

            );

        }

    }


    renderEquipamentos();

    atualizarPesoUI();

    return;

}

    //==================================================
    // SE NÃO HOUVER CARREGADOR DISPONÍVEL
    //==================================================

    abrirPopupCarregadores(
        armaOriginal,
        arma,
        carregadores
    );

}


//==================================================
// POPUP DE CARREGADORES
//==================================================
function abrirPopupCarregadoresPadrao(
    armaOriginal,
    arma,
    carregadores
){
console.log(
    "ORIGINAL",
    armaOriginal.capacidade,
    "CALCULADA",
    arma.capacidade
);
    const modal=document.getElementById("modal-municao");
    const titulo=document.getElementById("modal-municao-titulo");
    const subtitulo=document.getElementById("modal-municao-subtitulo");
    const footer=document.getElementById("popup-footer-info");
    const body=document.getElementById("modal-municao-body");

    let capacidadeFinal=arma.capacidade??1;

    if(arma.mods){

        for(const mod of arma.mods){

            if(mod.bonus?.capacidade){

                capacidadeFinal+=mod.bonus.capacidade;

            }

        }

    }

    if(
        !modal||
        !titulo||
        !body
    )
        return;

    titulo.textContent="Carregadores";

    if(subtitulo){

        subtitulo.textContent=

            `${arma.nome} • ${arma.subcategoria??""}`;

    }

    const limite=getLimiteCarregadores(
        arma
    );


    const quantidadeCarregadores=carregadores.filter(

        c=>c.capacidade===capacidadeFinal

    ).length;


    if(footer){

        footer.textContent=

            `${quantidadeCarregadores}/${limite} carregadores`;

    }


    body.className="popup-body popup-body-magazines";

    body.innerHTML="";


    for(const carregador of carregadores){

        if(carregador.capacidade!==capacidadeFinal)
            continue;


        body.appendChild(

            criarCardCarregador(

                armaOriginal,

                arma,

                carregador

            )

        );

    }


    if(
        quantidadeCarregadores<limite
    ){

        body.appendChild(

            criarCardNovoCarregador(

                armaOriginal,

                arma

            )

        );

    }


    modal.classList.add("ativo");

}
//==================================================
//             POPUP DE TAMBOR
//==================================================

function abrirPopupTambores(
    armaOriginal,
    arma
){

    const modal=document.getElementById("modal-municao");
    const titulo=document.getElementById("modal-municao-titulo");
    const subtitulo=document.getElementById("modal-municao-subtitulo");
    const footer=document.getElementById("popup-footer-info");
    const body=document.getElementById("modal-municao-body");

    if(
        !modal||
        !titulo||
        !body
    )
        return;

    let tambores=buscarCarregadores(
        arma.tipoMunicao
    ).filter(

        c=>c.tipo==="tambor"

    );

    if(!tambores.length){

        const tambor={

            uid:crypto.randomUUID(),

            tipo:"tambor",

            tipoMunicao:arma.tipoMunicao,

            capacidade:arma.capacidade,

            atual:0,

            municao:null

        };

        buscarCarregadores(
            arma.tipoMunicao
        ).push(
            tambor
        );

        salvarEquipamentos();

        tambores=[tambor];

    }

    titulo.textContent="Tambores";

    if(subtitulo){

        subtitulo.textContent=

            `${arma.nome} • Tambores`;

    }

    body.className="popup-body popup-body-magazines";

    body.innerHTML="";

    if(footer){

        footer.textContent=

            `${tambores.length} tambor(es)`;

    }

    for(const tambor of tambores){

        body.appendChild(

            criarCardCarregador(

                armaOriginal,

                arma,

                tambor

            )

        );

    }

    if(tambores.length<3){

        const novo=document.createElement("div");

        novo.className="magazine magazine-new";

        novo.innerHTML=`

            <div class="magazine-shell">

                <div class="magazine-plus">

                    +

                </div>

            </div>

            <div class="magazine-info">

                <div class="magazine-name">

                    Criar tambor

                </div>

                <div class="magazine-description">

                    Tambor reserva

                </div>

            </div>

        `;

        novo.onclick=()=>{

            buscarCarregadores(
                arma.tipoMunicao
            ).push({

                uid:crypto.randomUUID(),

                tipo:"tambor",

                tipoMunicao:arma.tipoMunicao,

                capacidade:arma.capacidade,

                atual:0,

                municao:null

            });

            salvarEquipamentos();

            abrirPopupTambores(

                armaOriginal,

                arma

            );

        };

        body.appendChild(novo);

    }

    modal.classList.add("ativo");

}

//==================================================
//            CLASSE DO CARREGADOR
//==================================================
function getClasseCarregador(arma){

    const subcategoria=(arma.subcategoria||"")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g,"")
        .toLowerCase();

    const nome=(arma.nome||"").toLowerCase();

    const calibre=(arma.calibre||"")
        .toLowerCase();

    const tipoMunicao=(arma.tipoMunicao||"")
        .toLowerCase();

    switch(subcategoria){

        case"pistolas":
            return"ammo-pistol";

        case"revolveres":
            return"ammo-cylinder";

        case"escopetas":
            return"ammo-shotgun";

        case"rifles":
            return"ammo-rifle";

        case"smgs":
            return"ammo-smg";

        case"precisao":

            if(
                calibre==="flecha"
                ||
                tipoMunicao==="flecha"
            )
                return"ammo-bow";

            return"ammo-sniper";

        case"pesadas":

            if(
                nome.includes("granada")
                ||
                tipoMunicao==="granada"
            )
                return"ammo-grenade";

            if(
                nome.includes("missil")
                ||
                nome.includes("míssil")
                ||
                tipoMunicao==="missil"
            )
                return"ammo-rocket";

            return"ammo-heavy";

    }

    return"ammo-rifle";

}
//==================================================
//       RENDER VISUAL DO CARREGADOR
//==================================================


function renderVisualCarregador(
    atual,
    capacidade
){

    const MAX_VISIVEIS=24;

    const passo=Math.max(

        1,

        Math.ceil(

            capacidade/

            MAX_VISIVEIS

        )

    );

    const balas=Math.ceil(

        atual/

        passo

    );

    const visiveis=Math.min(

        capacidade,

        MAX_VISIVEIS

    );

    let html="";

    for(
        let i=0;
        i<balas;
        i++
    ){

        html+=`

            <div class="bullet"></div>

        `;

    }

    for(
        let i=balas;
        i<visiveis;
        i++
    ){

        html+=`

            <div class="spring"></div>

        `;

    }

    return html;

}
//==================================================
//            CRIA CARD DE CARREGADOR
//==================================================
function criarCardCarregador(
    armaOriginal,
    arma,
    carregador
){

    const municao=ST0.equipamentos.itens.find(i=>

        i.categoria==="municoes"

        &&

        i.id===carregador.municao

    );

    const equipado=

        armaOriginal.carregador===carregador.uid;

    const vazio=

        carregador.atual<=0;

    const div=document.createElement("div");

    div.className=`
        magazine
        ${equipado?"equipado":""}
        ${vazio?"empty":""}
    `;

    div.innerHTML=`

        <div class="magazine-shell ${getClasseCarregador(arma)}">

            ${renderVisualCarregador(

                carregador.atual,

                carregador.capacidade

            )}

        </div>

        <div class="magazine-info">

            <div class="magazine-count">

                ${carregador.atual}/${carregador.capacidade}

            </div>

            <div class="magazine-name">

                ${municao?.nome??"Sem munição"}

            </div>

            ${
                equipado

                ?

                `

                    <div class="magazine-equipped">

                        EQUIPADO

                    </div>

                `

                :

                vazio

                ?

                `

                    <div class="magazine-equipped">

                        RECARREGAR

                    </div>

                `

                :

                ""

            }

        </div>

    `;

    div.onclick=()=>{

        if(vazio){

            abrirPopupMunicoesRecarregarCarregador(

                armaOriginal,

                arma,

                carregador

            );

            return;

        }

        equiparCarregador(

            armaOriginal.uid,

            carregador.uid

        );

        fecharPopupMunicao();

        renderEquipamentos();

    };

    return div;

}

function criarCardNovoCarregador(
    armaOriginal,
    arma
){

    const div=document.createElement("div");

    div.className="magazine magazine-new";

    div.innerHTML=`

        <div class="magazine-shell">

            <div class="magazine-plus">

                +

            </div>

        </div>

        <div class="magazine-info">

            <div class="magazine-name">

                Criar carregador

            </div>

            <div class="magazine-description">

                Escolher munição

            </div>

        </div>

    `;

    div.onclick=()=>{

        abrirPopupMunicoesNovoCarregador(

            armaOriginal,

            arma

        );

    };

    return div;

}

//==================================================
//          ABRIR POPUP DE FLECHAS
//==================================================
function abrirPopupFlechas(
    armaOriginal,
    arma
){

    const modal=document.getElementById("modal-municao");
    const titulo=document.getElementById("modal-municao-titulo");
    const subtitulo=document.getElementById("modal-municao-subtitulo");
    const body=document.getElementById("modal-municao-body");
    const footer=document.getElementById("popup-footer-info");


    if(
        !modal||
        !titulo||
        !body
    )
        return;


    titulo.textContent="Selecionar Flecha";


    if(subtitulo){

        subtitulo.textContent=

            arma.nome;

    }


    body.classList.add("popup-aljava");

    body.innerHTML="";


    const grupos={};


    for(const item of ST0.equipamentos.itens){

        if(
            item.categoria!=="municoes"
        )
            continue;


        if(
            item.tipoMunicao!==arma.tipoMunicao
        )
            continue;


        if(
            (item.quantidade??0)<=0
        )
            continue;


        if(!grupos[item.id]){

            grupos[item.id]={

                id:item.id,

                uid:item.uid,

                nome:item.nome,

                quantidade:0

            };

        }


        grupos[item.id].quantidade+=item.quantidade;

    }


    const flechas=

        Object.values(grupos);



    if(!flechas.length){

        body.innerHTML=`

            <div class="popup-empty">

                Nenhuma flecha disponível.

            </div>

        `;


    }else{


        for(const flecha of flechas){


            const selecionada=

                armaOriginal.flechaSelecionada===flecha.id;



            const card=document.createElement("div");


            card.className=`

                popup-item

                aljava-flecha-card

                ${selecionada?"equipado":""}

            `;



            card.innerHTML=`

                <div class="aljava-flecha">

                </div>


                <div class="aljava-info">


                    <strong>

                        ${flecha.nome}

                    </strong>


                    <span>

                        ${flecha.quantidade} disponível(is)

                    </span>


                    ${
                        selecionada

                        ?

                        `

                        <div class="aljava-selecionada">

                            SELECIONADA

                        </div>

                        `

                        :

                        ""

                    }


                </div>

            `;



            card.onclick=()=>{


                armaOriginal.flechaSelecionada=

                    flecha.id;


                armaOriginal.flechaPreparada=

                    arma.capacidade??1;


                salvarEquipamentos();

                renderEquipamentos();

                fecharPopupMunicao();

            };


            body.appendChild(card);


        }

    }



    if(footer){

        footer.textContent=

            `${flechas.length} tipo(s) de flecha`;

    }



    modal.classList.add("ativo");

}
// ==================================================
//      POPUP - RECARREGAR CARREGADOR
// ==================================================
function abrirPopupMunicoesRecarregarCarregador(
    armaOriginal,
    arma,
    carregador
){

    const modal=document.getElementById("modal-municao");
    const titulo=document.getElementById("modal-municao-titulo");
    const subtitulo=document.getElementById("modal-municao-subtitulo");
    const footer=document.getElementById("popup-footer-info");
    const body=document.getElementById("modal-municao-body");


    if(
        !modal||
        !titulo||
        !body
    )
        return;


    titulo.textContent=

        carregador.tipo==="tambor"

        ?

        "Recarregar tambor"

        :

        "Recarregar carregador";


    if(subtitulo){

        subtitulo.textContent=

            `${arma.nome} • ${
                carregador.tipo==="tambor"
                ?
                "Tambor"
                :
                arma.tipoMunicao
            }`;

    }


    body.className="popup-body popup-body-ammo";

    body.innerHTML="";


    const grupos={};


    for(const item of ST0.equipamentos.itens){

        if(
            item.categoria!=="municoes"
        )
            continue;


        if(
            item.tipoMunicao!==arma.tipoMunicao
            &&
            item.subcategoria!=="especial"
        )
            continue;


        if(
            (item.quantidade??0)<=0
        )
            continue;


        const chave=item.id;


        if(!grupos[chave]){

            grupos[chave]={

                id:item.id,

                nome:item.nome,

                quantidade:0,

                especial:item.subcategoria==="especial"

            };

        }


        grupos[chave].quantidade+=item.quantidade;

    }


    const municoes=Object.values(grupos);


    if(footer){

        footer.textContent=

            `${carregador.atual}/${carregador.capacidade} projéteis`;

    }


    if(!municoes.length){

        mostrarPopupCredito(
            "Sem munição compatível."
        );

        fecharPopupMunicao();

        return;

    }


    for(const municao of municoes){

        const faltando=

            carregador.capacidade-

            carregador.atual;


        const adicionar=Math.min(

            faltando,

            municao.quantidade

        );


        const div=document.createElement("div");


        div.className="ammo-option";


        div.innerHTML=`

            <div class="ammo-icon">

                ●

            </div>


            <div class="ammo-info">

                <div class="ammo-name">

                    ${municao.nome}

                </div>


                <div class="ammo-description">

                    ${municao.quantidade} projéteis disponíveis

                </div>

            </div>


            <div class="ammo-count">

                +${adicionar}

            </div>


            <div class="ammo-arrow">

                ▶

            </div>

        `;


        div.onclick=()=>{


            if(adicionar<=0)

                return;



            carregador.atual+=adicionar;


            carregador.municao=municao.id;



            consumirMunicao(

                municao.id,

                adicionar

            );

if(
    carregador.tipo!=="tambor"
    ||
    armaOriginal.carregador===carregador.uid
){

    armaOriginal.carregador=

        carregador.uid;

}
            renderEquipamentos();


            atualizarPesoUI();


            atualizarCreditos?.();


            salvarEquipamentos();


            if(

    carregador.tipo==="tambor"

){

    abrirPopupCarregadores(

        armaOriginal,

        arma,

        buscarCarregadores(
            arma.tipoMunicao
        )

    );

}
else{

                abrirPopupCarregadores(

                    armaOriginal,

                    arma,

                    buscarCarregadores(
                        arma.tipoMunicao
                    ).filter(

                        c=>c.capacidade===arma.capacidade

                    )

                );

            }


        };


        body.appendChild(div);

    }


    modal.classList.add("ativo");

}
//==================================================
// FECHAR POPUP MUNIÇÃO / CARREGADORES
//==================================================

function fecharPopupMunicao(){

    document
        .getElementById("modal-municao")
        ?.classList.remove("ativo");

}
//==================================================
// LIMITE DE CARREGADORES
//==================================================

function getLimiteCarregadores(arma){

    const tipo=(arma.subcategoria??"")
        .toLowerCase();

    switch(tipo){

        case "pistolas":
            return 4;

        case "revolveres":
            return 2;

        case "smgs":
            return 5;

        case "rifles":
            return 6;

        case "precisao":
            return 4;

        case "escopetas":
            return 4;

        case "pesadas":
            return 2;

        default:
            return 4;

    }

}
// ==================================================
//      POPUP - NOVO CARREGADOR
// ==================================================
function abrirPopupMunicoesNovoCarregador(
    armaOriginal,
    arma
){

    const modal=document.getElementById("modal-municao");
    const titulo=document.getElementById("modal-municao-titulo");
    const subtitulo=document.getElementById("modal-municao-subtitulo");
    const footer=document.getElementById("popup-footer-info");
    const body=document.getElementById("modal-municao-body");

    const capacidadeFinal=arma.capacidade??1;

    const carregadores=

        buscarCarregadores(
            arma.tipoMunicao
        ).filter(

            c=>c.capacidade===capacidadeFinal

        );

    const limite=

        getLimiteCarregadores(
            arma
        );

    if(carregadores.length>=limite){

        mostrarPopupCredito(

            `Limite de ${limite} carregadores atingido.`

        );

        fecharPopupMunicao();

        return;

    }

    if(
        !modal||
        !titulo||
        !body
    )
        return;

    titulo.textContent="Selecionar munição";

    if(subtitulo){

        subtitulo.textContent=

            `${arma.nome} • ${arma.tipoMunicao}`;

    }

    body.className="popup-body popup-body-ammo";

    body.innerHTML="";


    const grupos={};


    for(const item of ST0.equipamentos.itens){

        if(
            item.categoria!=="municoes"
        )
            continue;


        if(
            item.tipoMunicao!==arma.tipoMunicao

            &&

            item.subcategoria!=="especial"
        )
            continue;


        if(
            (item.quantidade??0)<=0
        )
            continue;


        const chave=item.id;


        if(!grupos[chave]){

            grupos[chave]={

                id:item.id,

                nome:item.nome,

                quantidade:0

            };

        }


        grupos[chave].quantidade+=item.quantidade;

    }


    const municoes=

        Object.values(
            grupos
        );


    if(footer){

        footer.textContent=

            `${municoes.length} tipo(s) de munição`;

    }


    if(!municoes.length){

        mostrarPopupCredito(
            "Sem munição compatível."
        );

        fecharPopupMunicao();

        return;

    }


    for(const municao of municoes){

        const div=document.createElement("div");

        div.className="ammo-option";

        div.innerHTML=`

            <div class="ammo-icon">

                ●

            </div>

            <div class="ammo-info">

                <div class="ammo-name">

                    ${municao.nome}

                </div>

                <div class="ammo-description">

                    ${municao.quantidade} projéteis disponíveis

                </div>

            </div>

            <div class="ammo-count">

                ${Math.min(

                    capacidadeFinal,

                    municao.quantidade

                )}

            </div>

            <div class="ammo-arrow">

                ▶

            </div>

        `;


        div.onclick=()=>{


            const quantidade=Math.min(

                capacidadeFinal,

                municao.quantidade

            );


            if(quantidade<=0)
                return;


            const resultado=

                consumirMunicao(

                    municao.id,

                    quantidade

                );


            if(resultado.consumido<=0)
                return;


            const carregador=

                criarCarregador(

                    arma.tipoMunicao,

                    capacidadeFinal,

                    municao.id,

                    resultado.consumido,

                    arma.subcategoria==="revolveres"

                    ?

                    "tambor"

                    :

                    "carregador"

                );


            equiparCarregador(

                armaOriginal.uid,

                carregador.uid

            );


            renderEquipamentos();

            atualizarPesoUI();

            atualizarCreditos?.();

            salvarEquipamentos();


            abrirPopupCarregadores(

                armaOriginal,

                arma,

                buscarCarregadores(

                    arma.tipoMunicao

                ).filter(

                    c=>c.capacidade===capacidadeFinal

                )

            );

        };


        body.appendChild(div);

    }


    modal.classList.add("ativo");

}
// ==================================================
//      POPUP - CARREGADORES PADRÃO
// ==================================================
function abrirPopupCarregadoresPadrao(
    armaOriginal,
    arma,
    carregadores
){

    const modal=document.getElementById("modal-municao");
    const titulo=document.getElementById("modal-municao-titulo");
    const subtitulo=document.getElementById("modal-municao-subtitulo");
    const footer=document.getElementById("popup-footer-info");
    const body=document.getElementById("modal-municao-body");

    const capacidadeFinal=arma.capacidade??1;

    if(
        !modal||
        !titulo||
        !body
    )
        return;

    titulo.textContent="Selecionar Carregador";

    if(subtitulo){

        subtitulo.textContent=
            arma.nome;

    }

    const limite=getLimiteCarregadores(
        arma
    );

    const carregadoresValidos=
        carregadores.filter(
            c=>
                c.capacidade===capacidadeFinal
        );

    const quantidadeCarregadores=
        carregadoresValidos.length;

    if(footer){

        footer.textContent=
            `${quantidadeCarregadores}/${limite} carregadores`;

    }

    body.className=
        "popup-body popup-body-magazines";

    body.innerHTML="";


    if(!quantidadeCarregadores){

        body.innerHTML=`

            <div class="popup-empty">

                Nenhum carregador disponível.

            </div>

        `;

    }else{

        for(const carregador of carregadoresValidos){

            body.appendChild(

                criarCardCarregador(

                    armaOriginal,

                    arma,

                    carregador

                )

            );

        }

    }


    if(
        quantidadeCarregadores<limite
    ){

        body.appendChild(

            criarCardNovoCarregador(

                armaOriginal,

                arma

            )

        );

    }

    modal.classList.add("ativo");

}
// ==================================================
// USAR GADGET
// ==================================================
function usarGadget(uid){

const gadget=
    ST0.equipamentos.itens
    .find(i=>i.uid===uid);


if(!gadget){

mostrarPopupCredito(
"Gadget não encontrado."
);

return;

}


if(
gadget.categoria!=="gadgets" &&
gadget.categoria!=="gadget"
){

return;

}



/*================================
 GARANTE CAPACIDADE DA BATERIA
================================*/

gadget.cargasMax =
    gadget.cargasMax ??
    gadget.cargaMax ??
    gadget.cargasInicial ??
    gadget.cargas ??
    1;



/*================================
 GARANTE CARGA ATUAL
================================*/

gadget.cargas =
    gadget.cargas ??
    gadget.cargaAtual ??
    gadget.cargasMax;



if(gadget.cargas<=0){

mostrarPopupCredito(
"Sem cargas disponíveis."
);

return;

}



/*================================
 CONSUME CARGA
================================*/

gadget.cargas--;


/* mantém compatibilidade */

gadget.cargaAtual=
    gadget.cargas;



gadget.cargaMax=
    gadget.cargasMax;



mostrarPopupCredito(

gadget.cargas>0

?

`${gadget.nome}: carga usada (${gadget.cargas}/${gadget.cargasMax})`

:

`${gadget.nome}: descarregado.`

);



renderEquipamentos();

atualizarPesoUI();

salvarEquipamentos();

}

// ==================================================
// RECARREGAR GADGET
// ==================================================


function recarregarGadget(uid){

const gadget=
    ST0.equipamentos.itens
    .find(i=>i.uid===uid);



if(!gadget){

mostrarPopupCredito(
"Gadget não encontrado."
);

return;

}


gadget.cargasMax ??=
    gadget.cargaMax ??
    gadget.cargas ??
    1;



gadget.cargas=
    gadget.cargasMax;


gadget.cargaAtual=
    gadget.cargas;



mostrarPopupCredito(
`${gadget.nome}: carga restaurada (${gadget.cargas}/${gadget.cargasMax})`
);



renderEquipamentos();

atualizarPesoUI();

salvarEquipamentos();

}



// ==================================================
// USAR CONSUMÍVEL
// ==================================================

function usarConsumivel(uid){

const item=
    ST0.equipamentos.itens
    .find(i=>i.uid===uid);



if(!item){

mostrarPopupCredito(
"Consumível não encontrado."
);

return;

}



if(
item.categoria!=="consumiveis" &&
item.categoria!=="consumivel"
){

return;

}



item.usosMax ??=
    item.usos ?? 1;



item.usosAtuais ??=
    item.usosMax;



if(item.usosAtuais<=0){

mostrarPopupCredito(
"Esse item não possui usos."
);

return;

}



item.usosAtuais--;

item.usos=
    item.usosAtuais;



mostrarPopupCredito(
`${item.nome}: uso realizado (${item.usosAtuais}/${item.usosMax})`
);



if(item.usosAtuais<=0){

ST0.equipamentos.itens=
    ST0.equipamentos.itens
    .filter(i=>i.uid!==uid);



const equipados=
    ST0.equipamentos.equipados;


equipados.consumiveis=
    (equipados.consumiveis??[])
    .filter(x=>x!==uid);



mostrarPopupCredito(
`${item.nome} acabou.`
);

}



renderEquipamentos();

atualizarPesoUI();

salvarEquipamentos();

}

// ==================================================
// VERIFICA ITEM EQUIPADO
// ==================================================

//==================================================
// ITEM EQUIPADO
//==================================================

function isEquipped(item){

if(!item)
return false;

const e=EQUIP();

const uid=item.uid;
const id=item.id;

const igual=valor=>

valor===uid||
valor===id;

return(

igual(e.armaPrimaria)||

igual(e.armaSecundaria)||

igual(e.armadura)||

(e.gadgets??[]).some(igual)||

(e.consumiveis??[]).some(igual)

);

}

// ==================================================
// VENDER ITEM
// ==================================================
function venderItem(id, quantidade=1){

    ST0.equipamentos??={};
    ST0.equipamentos.itens??=[];

    const inventario=ST0.equipamentos.itens;

    const item=inventario.find(
        i=>i.id===id||i.uid===id
    );

    if(!item)
        return;

    //==========================================
    // NÃO PERMITE VENDER EQUIPADO
    //==========================================

    if(
        typeof isEquipped==="function"
        &&
        isEquipped(item)
    ){

        mostrarPopupCredito?.(
            "Desequipe o item antes de vender."
        );

        return;

    }

    const ehMunicao=item.categoria==="municoes";

    const qtdAtual=

        ehMunicao

        ?1

        :(item.quantidade??1);

    const qtdVenda=Math.min(
        quantidade,
        qtdAtual
    );

    if(qtdVenda<=0)
        return;

    const valorVenda=
        Math.floor((item.preco??0)*0.5)
        *qtdVenda;

    if(ehMunicao){

        const index=inventario.indexOf(item);

        if(index!==-1)
            inventario.splice(index,1);

    }else{

        item.quantidade=qtdAtual-qtdVenda;

        if(item.quantidade<=0){

            const index=inventario.indexOf(item);

            if(index!==-1)
                inventario.splice(index,1);

        }

    }

    ST0.equipamentos.creditos=
        (ST0.equipamentos.creditos??0)
        +valorVenda;

    mostrarPopupCredito?.(
        `+${valorVenda} CR`
    );

    recalcularPeso?.();

    atualizarPesoUI?.();

    atualizarCreditos?.();

    renderEquipamentos?.();

    salvarEquipamentos?.();

    window.atualizarEstado?.();

}
// ==================================================
// REMOVER ITEM
// ==================================================

function removerItem(uid){

    ST0.equipamentos.itens =
        ST0.equipamentos.itens
        .filter(
            i=>i.uid !== uid
        );


    const e =
        ST0.equipamentos.equipados;


    if(e.armaPrimaria === uid)
        e.armaPrimaria=null;

    if(e.armaSecundaria === uid)
        e.armaSecundaria=null;

    if(e.armadura === uid)
        e.armadura=null;


    e.gadgets =
        (e.gadgets ?? [])
        .filter(x=>x!==uid);


    e.consumiveis =
        (e.consumiveis ?? [])
        .filter(x=>x!==uid);


    recalcularPeso();
    atualizarPesoUI();
    renderEquipamentos();
    salvarEquipamentos();

    window.atualizarEstado?.();

}


// ==================================================
// SINCRONIZA INVENTÁRIO
// ==================================================


function syncInventario(){

    ST0.equipamentos ??= {};

    ST0.equipamentos.itens ??= [];

    ST0.equipamentos.equipados ??= {

        armaPrimaria:null,

        armaSecundaria:null,

        armadura:null,

        gadgets:[],

        consumiveis:[]

    };

    recalcularPeso();

    atualizarPesoUI?.();

    salvarEquipamentos();

}
// ==================================================
// Atualizar Créditos
// ==================================================

function atualizarDisplayCredito(){

    const el=document.getElementById("creditos");

    if(!el)
        return;

    const valorAtual=
        Number(el.textContent.replace(/\D/g,""))||0;

    const valorReal=
        ST0.equipamentos.creditos??0;

    animarSaldo(
        el,
        valorAtual,
        valorReal,
        500
    );

}


//==================================================
// POPUP DE CRÉDITO
//==================================================
function mostrarPopupST0(
    texto,
    tipo="normal"
){

    mostrarPopupCredito(
        texto,
        tipo
    );


    switch(tipo){

        case "alerta":
            tocarSomSistema("alerta");
            break;


        case "confirmar":
            tocarSomSistema("confirmar");
            break;


        default:
            tocarSomSistema("abrir");
            break;

    }

}

function mostrarPopupCredito(
    texto,
    tipo="normal"
){

    console.log("POPUP:", texto, tipo);

    const popup =
        document.querySelector(
            ".popup-credito"
        );

    console.log("ELEMENTO:", popup);


    if(!popup)
        return;


    popup.innerHTML = texto;


    popup.className =
        "popup-credito";


    popup.classList.add(tipo);


    popup.classList.add(
        "ativo"
    );


    setTimeout(()=>{

        popup.classList.remove(
            "ativo"
        );

    },1800);

}

function gerarGrupo(){

    return String(

        Math.floor(

            1000 +

            Math.random() * 9000

        )

    );

}

function gerarNumeroCartao(){

    const grupo=()=>

        Math.floor(
            1000+
            Math.random()*9000
        );

    return `${grupo()} ${grupo()} ${grupo()} ${grupo()}`;

}
// ==================================================
// ORBITAL BANK - ST0 SYSTEM
// ==================================================

function atualizarCartaoOrbital(){

    const banco =
    ST0.equipamentos?.banco ?? {};



    const atualizar =
    (id,valor)=>{

        document
        .querySelectorAll("#"+id)
        .forEach(el=>{

            el.textContent = valor;

        });

    };



    atualizar(
        "bankCardTier",
        banco.categoria ?? "STANDARD"
    );



    atualizar(
        "bankClienteCard",
        (
            ST0.agente?.nome ??
            "AGENTE NÃO REGISTRADO"
        ).toUpperCase()
    );



    if(!banco.numeroCartao){

        banco.numeroCartao =
        gerarNumeroCartao();

    }



    atualizar(
        "bankCardNumber",
        banco.numeroCartao
    );



    if(!banco.validadeCartao){

        banco.validadeCartao =
        gerarValidadeCartao();

    }



    atualizar(
        "bankCardValidade",
        banco.validadeCartao
    );

const categoria =
getCategoriaBanco();


document
.querySelectorAll(".orbital-card")
.forEach(card=>{


    card.classList.remove(
        "tier-standard",
        "tier-select",
        "tier-gold",
        "tier-platinum",
        "tier-black",
        "tier-infinite"
    );


    const tiers={

        STANDARD:"tier-standard",
        SELECT:"tier-select",
        GOLD:"tier-gold",
        PLATINUM:"tier-platinum",
        BLACK:"tier-black",
        INFINITE:"tier-infinite"

    };


    if(tiers[categoria]){

        card.classList.add(
            tiers[categoria]
        );

    }

});

    salvarEquipamentos();

}

function gerarValidadeCartao(){

    const ano =
    3023 + Math.floor(Math.random()*5);


    const mes =
    String(
        Math.floor(Math.random()*12)+1
    ).padStart(2,"0");


    return `${mes}/${ano}`;

}



function initBanco(){

    ST0.equipamentos ??= {};

    ST0.equipamentos.banco ??= {};



    const banco =
    ST0.equipamentos.banco;



    // ==========================
    // FINANCEIRO
    // ==========================


    banco.saldo ??= 0;

    banco.divida ??= 0;

    banco.entrada ??= 0;

    banco.saida ??= 0;

    banco.pagamentoAutomatico ??= false;

    banco.historico ??= [];



    // ==========================
    // DADOS DA CONTA
    // ==========================


    banco.numeroCartao ??=
    `${gerarGrupo()} ${gerarGrupo()} ${gerarGrupo()} ${gerarGrupo()}`;



    banco.numeroConta ??=
    `OB-${gerarNumero(10)}`;



    banco.clienteId ??=
    `ORB-${gerarNumero(7)}`;



    banco.cvv ??=
    gerarNumero(3);




    const ano =
    3023 + Math.floor(Math.random()*5);



    const mes =
    String(
        Math.floor(Math.random()*12)+1
    ).padStart(2,"0");



    banco.validade ??=
    `${mes}/${ano}`;



    banco.bandeira ??=
    "ORBITAL PAY";

}


// ==================================================
// CONTROLE DO MODAL
// ==================================================
function openBank(){

    const modal =
    document.getElementById("bancoModal");


    if(!modal)
        return;


    modal.classList.add("active");


    atualizarBancoUI();

    atualizarCartaoOrbital();

}





function closeBank(){

    const modal =
    document.getElementById("bancoModal");


    if(!modal)
        return;


    modal.classList.remove("active");

}



function atualizarResumoBanco(){

    const banco =
        ST0.equipamentos?.banco ?? {};

    const carteira =
        Number(
            ST0.equipamentos?.creditos ?? 0
        );

    const limite =
        Number(
            getLimiteCredito()
        );

    const divida =
        Number(
            banco.divida ?? 0
        );

    const saldo =
        carteira - divida;


    const atualizar = (id, valor) => {

        document
            .querySelectorAll("#" + id)
            .forEach(elemento => {

                elemento.textContent =
                    valor.toLocaleString("pt-BR") + " CR";

            });

    };


    atualizar("bankCarteira", carteira);
    atualizar("bankSaldo", saldo);
    atualizar("bankLimite", limite);
    atualizar("bankDivida", divida);

}
// ==================================================
// SISTEMA DE ABAS BANCO
// ==================================================

function setBankTab(tab, event){

    document
    .querySelectorAll(".bank-page")
    .forEach(page => {

        page.classList.remove("active");

    });



    document
    .querySelectorAll(".bank-tab")
    .forEach(button => {

        button.classList.remove("active");

    });



    const pagina = document.getElementById(
        "tab-" + tab
    );


    if(pagina){

        pagina.classList.add("active");

    }



    if(event?.target){

        event.target.classList.add("active");

    }

}



// ==================================================
// LIMITE DE CRÉDITO POR PATENTE
// ==================================================

function getLimiteCredito(){

    const patente =
        (ST0.agente?.patente || "novato")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g,"")
        .toLowerCase();



   const limites = {

    novato: 10000,

    experiente: 20000,

    operativo: 35000,

    veterano: 60000,

    elite: 90000,

    lendario: 150000,

    "setor 0": 999999999

};


    return limites[patente] ?? 10000;

}



// ==================================================
// CRÉDITO DISPONÍVEL
// ==================================================

function getCreditoDisponivel(){

    const banco =
    ST0.equipamentos?.banco;


    if(!banco)
        return 0;



    return Math.max(

        0,

        getLimiteCredito()
        -
        (banco.divida ?? 0)

    );

}

// ==================================================
// DÍVIDA ATUAL
// ==================================================

function getDivida(){

    return (
        ST0.equipamentos?.banco?.divida
        ??
        0
    );

}
// ==================================================
// USAR CRÉDITO BANCÁRIO
// ==================================================

function usarCredito(valor){


    const banco =
        ST0.equipamentos.banco;



    valor =
        Number(valor);



    if(!valor || valor <= 0)
        return;



    const disponivel =
        getCreditoDisponivel();



    if(valor > disponivel){


        logBanco(
            "Limite de crédito insuficiente."
        );


        mostrarPopupCredito(
            "Crédito insuficiente."
        );


        return;

    }



    banco.divida += valor;



    ST0.equipamentos.creditos =
        (ST0.equipamentos.creditos ?? 0)
        +
        valor;



    logBanco(
        `+${valor} CR de crédito utilizado`
    );



    atualizarBancoUI();

    atualizarCreditos();

    salvarEquipamentos();

}


// ==================================================
// USAR CRÉDITO PERSONALIZADO
// ==================================================

function usarCreditoCustom(){

    const input =
    document.getElementById(
        "bankCreditoValor"
    );


    const valor =
    Number(input.value);



    if(!valor)
        return;



    const disponivel =
    getCreditoDisponivel();



    if(valor > disponivel){

        mostrarPopupCredito(
            `Limite disponível: ${disponivel} CR`
        );

        return;

    }



    usarCredito(valor);


    input.value="";

}

// ==================================================
// GASTOS
// ==================================================
function gastar(valor){

    ST0.equipamentos ??= {};
    ST0.equipamentos.banco ??= {};

    const banco =
    ST0.equipamentos.banco;

    valor =
    Number(valor);

    if(!valor || valor <= 0)
        return false;

    const saldo =
    ST0.equipamentos.creditos ?? 0;

    const disponivel =
    getCreditoDisponivel();

    /*==================================
    VERIFICAR SE É POSSÍVEL PAGAR
    ==================================*/

    if(saldo + disponivel < valor){

        logBanco(
            "Saldo e crédito insuficientes."
        );

        mostrarPopupCredito(
            "Saldo insuficiente."
        );

        return false;

    }

    /*==================================
    UTILIZA A CARTEIRA
    ==================================*/

    let restante = valor;

    if(saldo >= restante){

        ST0.equipamentos.creditos -= restante;

        restante = 0;

    }

    else{

        ST0.equipamentos.creditos = 0;

        restante -= saldo;

    }

    /*==================================
    UTILIZA O CRÉDITO
    ==================================*/

    if(restante > 0){

        banco.divida =
        (banco.divida ?? 0)
        + restante;

        logBanco(
            `+${restante} CR adicionados à dívida`
        );

    }

    /*==================================
    REGISTRO
    ==================================*/

    banco.saida =
    (banco.saida ?? 0)
    + valor;

    logBanco(
        `-${valor} CR gasto`
    );

    atualizarBancoUI();
    atualizarCreditos();
    salvarEquipamentos();

    return true;

}
// ==================================================
// DEPÓSITO BANCO
// ==================================================
// ==================================================
// DEPÓSITO BANCÁRIO
// ==================================================

function bankDepositar(valor){

    ST0.equipamentos ??= {};
    ST0.equipamentos.banco ??= {};

    const banco =
        ST0.equipamentos.banco;


    valor = Number(valor);


    if(!valor || valor <= 0)
        return false;



    ST0.equipamentos.creditos =
        (ST0.equipamentos.creditos ?? 0)
        + valor;



    banco.saldo =
        (banco.saldo ?? 0)
        + valor;



    banco.entrada =
        (banco.entrada ?? 0)
        + valor;



    banco.historico ??= [];

    banco.historico.push({

        tipo:"entrada",
        valor:valor,
        data:new Date().toLocaleString()

    });



    logBanco(
        `+${valor} CR depositados`
    );


    mostrarPopupCredito(
        `+${valor} CR adicionados`
    );


    atualizarBancoUI();
    atualizarCartaoOrbital();
    atualizarCreditos();

    salvarEquipamentos();


    return true;

}



// ==================================================
// DEPÓSITO PERSONALIZADO
// ==================================================

function bankDepositarCustom(){

    const input =
        document.getElementById(
            "bankDepositoValor"
        );


    if(!input)
        return;



    const valor =
        Number(input.value);



    if(bankDepositar(valor)){

        input.value="";

    }

}





// ==================================================
// SAQUE BANCÁRIO
// ==================================================

function bankSacar(valor){

    ST0.equipamentos ??= {};
    ST0.equipamentos.banco ??= {};

    const banco =
        ST0.equipamentos.banco;


    valor = Number(valor);



    if(!valor || valor <= 0)
        return false;



    const saldoBanco =
        banco.saldo ?? 0;



    if(saldoBanco < valor){

        mostrarPopupCredito(
            "Saldo insuficiente."
        );

        return false;

    }



    banco.saldo =
        saldoBanco - valor;



    ST0.equipamentos.creditos =
        Math.max(
            0,
            (ST0.equipamentos.creditos ?? 0)
            - valor
        );



    banco.saida =
        (banco.saida ?? 0)
        + valor;



    banco.historico ??= [];

    banco.historico.push({

        tipo:"saida",
        valor:valor,
        data:new Date().toLocaleString()

    });



    logBanco(
        `-${valor} CR sacados`
    );


    mostrarPopupCredito(
        `-${valor} CR removidos`
    );



    atualizarBancoUI();
    atualizarCartaoOrbital();
    atualizarCreditos();

    salvarEquipamentos();


    return true;

}





// ==================================================
// SAQUE PERSONALIZADO
// ==================================================

function bankSacarCustom(){

    const input =
        document.getElementById(
            "bankSaqueValor"
        );


    if(!input)
        return;



    const valor =
        Number(input.value);



    if(bankSacar(valor)){

        input.value="";

    }

}
// ==================================================
// PAGAR PARTE DA DÍVIDA
// ==================================================

function pagarDivida(valor){

    const banco =
        ST0.equipamentos.banco;


    valor = Number(valor);



    if(!valor || valor <= 0)
        return;



    if(banco.divida <= 0){

        logBanco(
            "Não existe dívida."
        );

        return;
    }


    const pagamento =
        Math.min(
            valor,
            banco.divida,
            ST0.equipamentos.creditos
        );



    if(pagamento <= 0){

        logBanco(
            "Saldo insuficiente."
        );

        return;

    }


    ST0.equipamentos.creditos -= pagamento;


    banco.divida -= pagamento;


    banco.saida =
        (banco.saida ?? 0) + pagamento;



    logBanco(
        `-${pagamento} CR dívida paga`
    );



    atualizarBancoUI();
    atualizarCreditos();

}

// ==================================================
// QUITAR TODA A DÍVIDA
// ==================================================

function quitarDivida(){

    const banco =
        ST0.equipamentos.banco;



    if(banco.divida <= 0){

        logBanco(
            "Sem dívida."
        );

        return;

    }



    const valor =
        banco.divida;



    if(
        ST0.equipamentos.creditos < valor
    ){

        logBanco(
            "Saldo insuficiente para quitar dívida."
        );

        return;

    }



    ST0.equipamentos.creditos -= valor;


    banco.divida = 0;


    banco.saida =
        (banco.saida ?? 0) + valor;



    logBanco(
        `-${valor} CR dívida quitada`
    );



    atualizarBancoUI();
    atualizarCreditos();

}


// ==================================================
// AUTO PAGAMENTO DE DÍVIDA
// ==================================================
function toggleAutoPay(){

    const banco =
    ST0.equipamentos.banco;


    banco.pagamentoAutomatico =
    !banco.pagamentoAutomatico;


    logBanco(
        `AutoPay ${
            banco.pagamentoAutomatico
            ? "ativado"
            : "desativado"
        }`
    );

const botao =
document.getElementById(
    "btnAutoPay"
);

botao?.classList.toggle(
    "ativo",
    banco.pagamentoAutomatico
);
    atualizarBancoUI();
    salvarEquipamentos();

}

function executarAutoPay(){

    const banco =
    ST0.equipamentos.banco;


    if(!banco.pagamentoAutomatico)
        return;


    if(banco.divida<=0)
        return;


    const pagamento =
    Math.min(
        banco.divida,
        ST0.equipamentos.creditos ?? 0
    );


    if(pagamento<=0)
        return;



    ST0.equipamentos.creditos -= pagamento;

    banco.divida -= pagamento;

    banco.saida =
        (banco.saida ?? 0)
        + pagamento;



    logBanco(
        `AutoPay: -${pagamento} CR`
    );

}
// ==================================================
// HISTÓRICO DO BANCO
// ==================================================

function logBanco(texto){

    const banco =
        ST0.equipamentos.banco;


    banco.historico ??= [];


    banco.historico.unshift({

        texto,

        data:
            new Date()
            .toLocaleTimeString("pt-BR")

    });



    // mantém somente os últimos registros

    if(banco.historico.length > 25){

        banco.historico.pop();

    }

}


// ==================================================
// RENDER HISTÓRICO
// ==================================================

function renderHistorico(){

    const log =
        document.getElementById("bankLog");


    const banco =
        ST0.equipamentos.banco;



    if(!log)
        return;



    log.innerHTML = "";



    if(
        !banco.historico ||
        banco.historico.length === 0
    ){

        log.innerHTML = `

            <div class="log-item">

                Nenhuma movimentação registrada.

            </div>

        `;


        return;

    }

    banco.historico.forEach(item => {


        const div =
            document.createElement("div");



        div.className =
            "log-item";



        div.innerHTML = `

            <span>
                ${item.texto}
            </span>

            <small>
                ${item.data}
            </small>

        `;



        log.appendChild(div);


    });

}


// ==================================================
// ATUALIZAÇÃO UI BANCO
// ==================================================
function atualizarBancoUI(){

    ST0.equipamentos ??= {};
    ST0.equipamentos.banco ??= {};

    const banco =
        ST0.equipamentos.banco;

    banco.categoria =
        getCategoriaBanco();

    const saldo =
        Number(
            ST0.equipamentos.creditos ?? 0
        );

    const limite =
        Number(
            getLimiteCredito()
        ) || 0;

    const divida =
        Number(
            banco.divida ?? 0
        );

    const disponivel =
        Math.max(
            0,
            Number(
                getCreditoDisponivel()
            ) || 0
        );

    const saldoLiquido =
        saldo - divida;

    const entrada =
        banco.entrada ?? 0;

    const saida =
        banco.saida ?? 0;


    const formatar = valor =>
        `${Number(valor).toLocaleString("pt-BR")} CR`;


    const atualizar = (id, valor) => {

        document
            .querySelectorAll("#" + id)
            .forEach(el => {

                el.textContent = valor;

            });

    };


    const categoria =
        getCategoriaBanco();


    atualizar(
        "bankStatusResumo",
        categoria
    );

    atualizar(
        "bankStatusTexto",
        banco.pagamentoAutomatico
            ? "AutoPay Ativado"
            : "AutoPay Desligado"
    );

    atualizar(
        "bankCliente",
        ST0.agente?.nome ?? "AGENTE"
    );

    atualizar(
        "bankClienteCard",
        (
            ST0.agente?.nome ??
            "AGENTE NÃO REGISTRADO"
        ).toUpperCase()
    );

    atualizar(
        "bankCarteira",
        formatar(saldo)
    );

    atualizar(
    "creditos-loja",
    formatar(saldo)
);

    atualizar(
        "bankDivida",
        formatar(divida)
    );

    atualizar(
        "bankSaldo",
        formatar(saldoLiquido)
    );

    atualizar(
        "bankDisponivelResumo",
        formatar(disponivel)
    );

    atualizar(
        "bankCarteiraMov",
        formatar(saldo)
    );

    atualizar(
        "bankSaldoMov",
        formatar(saldoLiquido)
    );

    atualizar(
        "bankLimiteCredito",
        formatar(limite)
    );

    atualizar(
        "bankDisponivel",
        formatar(disponivel)
    );

    atualizar(
        "bankDividaCredito",
        formatar(divida)
    );

    atualizar(
        "bankEntradas",
        formatar(entrada)
    );

    atualizar(
        "bankSaidas",
        formatar(saida)
    );

    atualizar(
        "bankOperacoes",
        String(
            banco.historico?.length ?? 0
        )
    );

    atualizarCartaoOrbital();

    renderHistorico();

}

function getCategoriaBanco(){

    const patente=
    (
        ST0.agente?.patente ??
        "Novato"
    )
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g,"")
    .toLowerCase()
    .trim();


    const categorias={

        novato:"STANDARD",
        experiente:"SELECT",
        operativo:"GOLD",
        veterano:"PLATINUM",
        elite:"BLACK",
        lendario:"INFINITE"

    };


    return categorias[patente] ?? "STANDARD";

}
// ==================================================
// SINCRONIZAÇÃO BANCO
// ==================================================

function syncBank(){

    atualizarBancoUI();

    atualizarCreditos();

}

// ==================================================
// INIT BANCO
// ==================================================

function initBanco(){


    ST0.equipamentos.banco ??= {};



    const banco =
        ST0.equipamentos.banco;



    banco.saldo ??= 0;

    banco.divida ??= 0;

    banco.entrada ??= 0;

    banco.saida ??= 0;

    banco.pagamentoAutomatico ??= false;

    banco.historico ??= [];

}


// ==================================================
// INIT EQUIPAMENTOS
// ==================================================

function initEquipamentos(){

    ST0.equipamentos ??= {};



    ST0.equipamentos.creditos ??= 1000;



    ST0.equipamentos.itens ??= [];



    ST0.equipamentos.equipados ??= {

        armaPrimaria:null,

        armaSecundaria:null,

        armadura:null,

        gadgets:[],

        consumiveis:[]

    };



    ST0.equipamentos.pesoAtual ??= 0;

    ST0.equipamentos.pesoMax ??= 15;



    initBanco();

}





// ==================================================
// INIT LOJA PRINCIPAL
// ==================================================

function initloja(){


    console.log(
        "[ST0 LOJA] Inicializando..."
    );



    initEquipamentos();



    ST0.loja ??= {

        categoria:"armas",

        subCategoria:"todos",

        carrinho:[]

    };



    const loja =
        ST0.loja;



    loja.carrinho ??= [];



    loja.categoria ??=
        "armas";


    loja.subCategoria ??=
        "todos";





    // espera catálogo carregar

    const esperaCatalogo =
        setInterval(()=>{


            if(
                !window.ST0_CATALOGO
            ){

                return;

            }



            clearInterval(
                esperaCatalogo
            );



            console.log(
                "[ST0 LOJA] Catálogo carregado"
            );



            iniciarEventosLoja();



            initInventarioTabs();



            atualizarSubcategorias();



            renderloja();



            renderCarrinho();



            renderEquipamentos();



            atualizarPesoUI();



            atualizarBancoUI();



            atualizarCreditos();



        },50);

}

// ==================================================
// AUTO START
// ==================================================

window.addEventListener(
    "load",
    ()=>{


        try{


            initloja();



        }catch(e){


            console.error(
                "[ST0 LOJA ERROR]",
                e
            );


        }


    }
);
// ==================================================
// EVENTOS PRINCIPAIS DA LOJA
// ==================================================

function iniciarEventosLoja(){


    const tabs =
        document.querySelectorAll(
            ".tab-loja"
        );



    if(!tabs.length){

        console.warn(
            "[LOJA] Nenhuma aba encontrada"
        );

        return;

    }




    tabs.forEach(btn=>{


        btn.onclick = ()=>{


            const categoria =
                btn.dataset.cat;



            if(!categoria)
                return;



            ST0.loja.categoria =
                categoria;



            ST0.loja.subCategoria =
                "todos";



            console.log(
                "[LOJA] Categoria:",
                categoria
            );



            atualizarSubcategorias();



            renderFiltros();



            renderloja();



        };


    });


}

// ==================================================
// SUBCATEGORIAS
// ==================================================

function atualizarSubcategorias(){


    const categoria =
        ST0.loja.categoria;




    document
    .querySelectorAll(
        ".subcategorias"
    )
    .forEach(div=>{

        div.style.display =
            "none";

    });





    const atual =
        document.getElementById(
            `sub-${categoria}`
        );



    if(!atual)
        return;



    atual.style.display =
        "flex";





    atual
    .querySelectorAll(
        "button"
    )
    .forEach(btn=>{


        btn.onclick = ()=>{


            ST0.loja.subCategoria =
                btn.dataset.sub;



            console.log(
                "[LOJA] Sub:",
                ST0.loja.subCategoria
            );



            renderloja();



        };


    });


}

// ==================================================
// TROCAR FILTRO
// ==================================================

function trocarFiltro(sub){


    ST0.loja.subCategoria =
        sub;



    renderloja();


}

// ==================================================
// FILTRO DE PESQUISA
// ==================================================

function filtrarLoja(){


    const campo =
        document.getElementById(
            "shopSearchInput"
        );



    if(!campo)
        return;




    const termo =
        campo.value
        .toLowerCase()
        .trim();




    let itens =
        getItensLoja();




    if(termo){


        itens =
        itens.filter(item=>{


            const nome =
                (
                    item.nome ??
                    ""
                )
                .toLowerCase();



            const descricao =
                (
                    item.descricao ??
                    ""
                )
                .toLowerCase();



            const tipo =
                (
                    item.subcategoria ??
                    ""
                )
                .toLowerCase();



            return (

                nome.includes(termo)

                ||

                descricao.includes(termo)

                ||

                tipo.includes(termo)

            );


        });


    }

    renderloja(itens);


}

// ==================================================
// GERAR FILTROS DINÂMICOS
// ==================================================

function renderFiltros(){


    const container =
        document.getElementById(
            "filtros"
        );



    if(!container)
        return;

    const categoria =
        ST0.loja.categoria;


    const lista =
        ST0_CATALOGO[categoria] || [];


    const subs =
        [
            ...new Set(

                lista

                .map(i=>i.subcategoria)

                .filter(Boolean)

            )
        ];


    container.innerHTML = `


        <button
        onclick="trocarFiltro('todos')">

            Todos

        </button>


        ${
            subs.map(sub=>`

                <button
                onclick="trocarFiltro('${sub}')">

                    ${sub}

                </button>


            `).join("")
        }


    `;

}

// ==================================================
// DETALHES POR CATEGORIA
// ==================================================


// ==================================================
// ITEM GENÉRICO
// ==================================================




// ==================================================
// VERIFICAR SE PODE COMPRAR
// ==================================================

function podeComprar(valor){


    valor =
        Number(valor);



    if(!valor || valor <= 0)
        return false;




    const saldo =
        ST0.equipamentos.creditos ?? 0;



    const disponivelCredito =
        getCreditoDisponivel();




    return (

        saldo +

        disponivelCredito

    ) >= valor;


}






// ==================================================
// PAGAMENTO CENTRAL
// ==================================================

function pagarCompra(valor, descricao="Compra ST0"){


    valor =
        Number(valor);



    if(!valor || valor <= 0)
        return false;




    const banco =
        ST0.equipamentos.banco;




    let restante =
        valor;




    // =====================================
    // USA CRÉDITOS NORMAIS PRIMEIRO
    // =====================================

    const saldo =
        ST0.equipamentos.creditos ?? 0;




    if(saldo > 0){


        const usar =
            Math.min(
                saldo,
                restante
            );



        ST0.equipamentos.creditos -= usar;



        restante -= usar;


    }






    // =====================================
    // USA CRÉDITO BANCÁRIO
    // =====================================

    if(restante > 0){



        const disponivel =
            getCreditoDisponivel();




        if(disponivel < restante){


            logBanco(
                "Compra recusada: limite insuficiente."
            );


            return false;


        }





        banco.divida += restante;



        logBanco(
            `+${restante} CR utilizado em crédito`
        );



    }







    banco.saida =
        (banco.saida ?? 0)
        +
        valor;





    logBanco(
        `${descricao}: -${valor} CR`
    );





    atualizarBancoUI();

    atualizarCreditos();



    return true;


}





// ==================================================
// PERSISTÊNCIA DA LOJA
// ==================================================


const LOJA_STORAGE_KEY = "ST0_LOJA";


// ==================================================
// SALVAR ESTADO DA LOJA
// ==================================================

function salvarLoja(){

const dados = {

    categoria:
        ST0.loja.categoria,

    subCategoria:
        ST0.loja.subCategoria,

    carrinho:
        ST0.loja.carrinho ?? []

};


    localStorage.setItem(

        LOJA_STORAGE_KEY,

        JSON.stringify(dados)

    );


}


// ==================================================
// CARREGAR ESTADO DA LOJA
// ==================================================

function carregarLoja(){



    const salvo =

        localStorage.getItem(
            LOJA_STORAGE_KEY
        );



    if(!salvo)
        return;

    try{


        const dados =
            JSON.parse(salvo);


        ST0.loja.categoria =

            dados.categoria ??
            "armas";


          ST0.loja.subCategoria =

            dados.subCategoria ??
            "todos";


          ST0.loja.carrinho =

            Array.isArray(dados.carrinho)

            ? dados.carrinho

            : [];

    }

    catch(e){


        console.warn(
            "[LOJA] erro ao carregar estado",
            e
        );



        loja.carrinho = [];


    }


}


// ==================================================
// LIMPAR LOJA
// ==================================================

function resetarLoja(){


    ST0.loja.categoria = "armas";

    ST0.loja.subCategoria = "todos";

    ST0.loja.carrinho = [];



    salvarLoja();


    renderloja?.();

    renderCarrinho?.();


}


// ==================================================
// AUTO SAVE
// ==================================================

function ativarAutoSaveLoja(){


    const eventos = [


        "click",

        "change",

        "input"


    ];





    eventos.forEach(evento => {


        document.addEventListener(

            evento,

            () => {


                salvarLoja();


            }

        );


    });



}


// ==================================================
// INIT PERSISTÊNCIA
// ==================================================

function initPersistenciaLoja(){


    carregarLoja();

    ativarAutoSaveLoja();

    renderCarrinho?.();

}
// ==================================================
// VALIDAÇÃO DE ITEM DO CATÁLOGO
// ==================================================

function validarItemLoja(item){


    if(!item)
        return false;

    if(!item.id)
        return false;


    const catalogo = 
        getTodosItensCatalogo();




    const original =

        catalogo.find(

            i =>
            i.id === item.id

        );





    if(!original){


        console.warn(
            "[LOJA] Item inexistente:",
            item
        );


        return false;


    }





    return true;


}

// ==================================================
// BUSCAR ITEM ORIGINAL
// ==================================================

function getItemCatalogo(id){



    return getTodosItensCatalogo()

    .find(

        item =>
        item.id === id

    );


}


// ==================================================
// PREÇO SEGURO
// ==================================================

function getPrecoSeguro(item){


    const original =
        getItemCatalogo(
            item.id
        );



    if(!original)
        return 0;




    const preco =
        Number(
            original.preco
        );



    if(
        !Number.isFinite(preco)
        ||
        preco < 0
    ){

        return 0;

    }



    return preco;


}






// ==================================================
// QUANTIDADE SEGURA
// ==================================================

function validarQuantidade(valor){



    valor =
        Number(valor);



    if(
        !Number.isFinite(valor)
        ||
        valor <= 0
    ){

        return 1;

    }




    return Math.floor(valor);


}

// ==================================================
// LIMPAR CARRINHO INVÁLIDO
// ==================================================

function validarCarrinho(){



    loja.carrinho =

    (loja.carrinho ?? [])

    .filter(item=>{


        return validarItemLoja(item);

    })

    .map(item=>{


        item.quantidade =

            validarQuantidade(
                item.quantidade
            );

        item.preco =

            getPrecoSeguro(item);

        return item;


    });



    salvarLoja();


}


// ==================================================
// VERIFICAR PREÇO REAL
// ==================================================

function verificarPrecoCompra(item){


    if(!validarItemLoja(item))
        return false;


    const precoReal =
        getPrecoSeguro(item);


    return (

        Number(item.preco)
        ===
        precoReal

    );


}



// ==================================================
// COMPRA SEGURA
// ==================================================

function validarCompra(item, quantidade){



    if(!validarItemLoja(item)){


        mostrarPopupCredito?.(
            "Item inválido."
        );


        return false;


    }


    quantidade =
        validarQuantidade(
            quantidade
        );

    if(
        quantidade <= 0
    ){

        return false;

    }


    return true;


}


/*==================================================
ST0 • SAVE EQUIPAMENTOS
==================================================*/

/*==================================================
SALVAR
==================================================*/
/*==================================================
SALVAR
==================================================*/

function salvarEquipamentos(){

    ST0.modificacoes ??= {};

    ST0.modificacoes.instaladas ??= {};

    salvarSistemaST0(

        ST0_SAVE_KEYS.equipamentos,

        {

            ...ST0.equipamentos,

            modificacoes:ST0.modificacoes

        }

    );

}

/*==================================================
CARREGAR
==================================================*/

function carregarEquipamentos(){

    const dados=
        carregarSistemaST0(
            ST0_SAVE_KEYS.equipamentos
        );

    if(!dados){

        ST0.equipamentos={

            itens:[],

            creditos:0,

            banco:{},

            equipados:{

                armaPrimaria:null,
                armaSecundaria:null,
                armadura:null,

                gadgets:[],
                consumiveis:[]

            }

        };

        ST0.modificacoes={

            instaladas:{},

            slotSelecionado:null

        };

        initBanco();

        return;

    }

    ST0.equipamentos=dados;

    ST0.equipamentos.itens ??= [];

    ST0.equipamentos.creditos ??= 0;

    ST0.equipamentos.banco ??= {};

    initBanco();

    ST0.equipamentos.equipados ??= {};

    const equipados=
    ST0.equipamentos.equipados;

    equipados.armaPrimaria ??= null;
    equipados.armaSecundaria ??= null;
    equipados.armadura ??= null;

    equipados.gadgets ??= [];
    equipados.consumiveis ??= [];



    ST0.modificacoes=
        dados.modificacoes ?? {};

    ST0.modificacoes.instaladas ??= {};

    ST0.modificacoes.slotSelecionado ??= null;



    delete ST0.equipamentos.modificacoes;



    console.log(
        "[ST0] Equipamentos carregados."
    );

}

window.salvarEquipamentos=salvarEquipamentos;
window.carregarEquipamentos=carregarEquipamentos;
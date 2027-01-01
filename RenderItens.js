//==================================================
// RENDER ARMA
//==================================================
function renderArma(item,modo="inventario"){

    if(!item)
        return "";

    const arma=item;

    let capacidade=
        arma.capacidade
        ??
        0;

    let atual=0;

    let municaoNome="";

if(
    arma.tipoMunicao==="arco"
){

    capacidade=
        arma.capacidade
        ??
        1;

    atual=

        arma.flechaPreparada
        ??
        0;


    const flecha=

        ST0.equipamentos.itens.find(

            i=>

                i.uid===arma.flechaSelecionada

        );


    municaoNome=

        flecha?.nome
        ??
        "Nenhuma flecha";

    }else{

        const carregador=

            buscarCarregadorEquipado(
                arma.uid
            );


        capacidade=

            carregador?.capacidade
            ??
            capacidade;


        atual=

            carregador?.atual
            ??
            0;


        const municao=

            ST0.equipamentos.itens.find(

                i=>

                    i.id===carregador?.municao

            );


        municaoNome=

            municao?.nome
            ??
            "Sem munição";

    }


    const modsObj=arma.mods??{};

    const mods=Object
        .values(modsObj)
        .filter(Boolean)
        .length;


    const totalMods=Object
        .keys(modsObj)
        .length;


    const dano=arma.dano??0;

    const perfuracao=arma.perfuracao??0;

    const alcance=getTextoAlcance(arma);

    const peso=(arma.peso??0).toFixed(2);



    switch(modo){


        case"inventario":

            return`

<div class="weapon-strip">

<div class="weapon-stat">
<span>Dano</span>
<strong>${dano}</strong>
</div>

<div class="weapon-stat">
<span>Perfuração</span>
<strong>${perfuracao}</strong>
</div>

<div class="weapon-stat">
<span>Alcance</span>
<strong>${alcance}</strong>
</div>

<div class="weapon-stat">
<span>Munição</span>
<strong>${atual}/${capacidade}</strong>
</div>

<div class="weapon-stat">
<span>Peso</span>
<strong>${peso} kg</strong>
</div>

<div class="weapon-stat">
<span>Mods</span>
<strong>${mods}/${totalMods}</strong>
</div>

</div>`;


        case"equipado":

            return`

${renderAmmoBar(arma)}

<div class="weapon-strip">

<div class="weapon-stat">
<span>Dano</span>
<strong>${dano}</strong>
</div>

<div class="weapon-stat">
<span>Perfuração</span>
<strong>${perfuracao}</strong>
</div>

<div class="weapon-stat">
<span>Munição</span>
<strong>${atual}/${capacidade}</strong>
</div>

<div class="weapon-stat">
<span>Tipo</span>
<strong>${municaoNome}</strong>
</div>

<div class="weapon-stat">
<span>Alcance</span>
<strong>${alcance}</strong>
</div>

<div class="weapon-stat">
<span>Mods</span>
<strong>${mods}/${totalMods}</strong>
</div>

</div>`;


        case"loja":

            return`

<div class="weapon-strip">

<div class="weapon-stat">
<span>Dano</span>
<strong>${dano}</strong>
</div>

<div class="weapon-stat">
<span>Perfuração</span>
<strong>${perfuracao}</strong>
</div>

<div class="weapon-stat">
<span>Alcance</span>
<strong>${alcance}</strong>
</div>

<div class="weapon-stat">
<span>Capacidade</span>
<strong>${arma.capacidade??0}</strong>
</div>

<div class="weapon-stat">
<span>Peso</span>
<strong>${peso} kg</strong>
</div>

</div>`;


        default:

            return`

<div class="weapon-strip">

<div class="weapon-stat">
<span>Dano</span>
<strong>${dano}</strong>
</div>

<div class="weapon-stat">
<span>Perfuração</span>
<strong>${perfuracao}</strong>
</div>

<div class="weapon-stat">
<span>Alcance</span>
<strong>${alcance}</strong>
</div>

</div>`;

    }

}
//==================================================
// RENDER Armadura
//==================================================
function renderArmadura(item,modo="inventario"){

    item=calcularArmadura(item);

    const mods=
        Object.values(item.mods ?? {})
            .filter(Boolean).length;

    const totalMods=
        Object.keys(item.mods ?? {})
            .length;

    const tracos=Array.isArray(item.tracos)
        ? item.tracos.join(", ")
        : (item.traco ?? "-");

    const efeitos=Array.isArray(item.efeitos)
        ? item.efeitos.join("<br>")
        : (item.efeito ?? "-");

    return `

<div class="weapon-strip">

    <div class="weapon-stat">
        <span>Resistência</span>
        <strong>+${item.bonusResistencia ?? item.resistencia ?? 0}</strong>
    </div>

    <div class="weapon-stat">
        <span>Mobilidade</span>
        <strong>${item.mobilidade ?? "-"}</strong>
    </div>

    <div class="weapon-stat">
        <span>Peso</span>
        <strong>${(item.peso ?? 0).toFixed(2)} kg</strong>
    </div>

    <div class="weapon-stat">
        <span>Mods</span>
        <strong>${mods}/${totalMods}</strong>
    </div>

</div>

${
modo==="loja"
?`

<div class="weapon-section">

    <div class="weapon-section-title">

        TRAÇOS

    </div>

    <div class="weapon-desc">

        ${tracos}

    </div>

</div>

<div class="weapon-section">

    <div class="weapon-section-title">

        EFEITOS

    </div>

    <div class="weapon-desc">

        ${efeitos}

    </div>

</div>

`
:""
}

`;

}
function barraUsos(atual,maximo){

atual=Math.max(0,atual??0);
maximo=Math.max(0,maximo??0);

if(maximo<=0)
    return "";


atual=Math.min(atual,maximo);


if(maximo>10){

const porcentagem=
(atual/maximo)*100;


return`

<div class="card-habilidade-usos">

<div class="barra-usos">

<div class="barra-usos-fill"
style="width:${porcentagem}%">
</div>

</div>

<small>
${atual}/${maximo}
</small>

</div>

`;

}


return`

<div class="card-habilidade-usos">

<div class="usos">

${
Array.from(
{length:maximo},
(_,i)=>`

<div class="uso ${i<atual?"ativo":""}">
</div>

`
).join("")
}

</div>

<small>
${atual}/${maximo}
</small>

</div>

`;

}
//==================================================
// RENDER GADGET
//==================================================
function renderGadget(item,modo="inventario"){

const tipo=item.tipo??item.funcao??"-";
const cargas=item.cargas??item.cargaMax??"∞";
const peso=`${item.peso??0} kg`;
const assinatura=item.assinatura??"-";
const patente=item.patente??"-";


if(modo==="equipado"||modo==="slot"){

return`

${renderChargeBar(item)}

<div class="gadget-card">

<div class="gadget-tipo">

<span>TIPO</span>

<strong>${tipo}</strong>

</div>


<div class="gadget-grid">

<div class="gadget-spec">

<span>CARGAS</span>

<strong>${cargas}</strong>

</div>


<div class="gadget-spec">

<span>ASSINATURA</span>

<strong>${assinatura}</strong>

</div>


</div>

</div>

`;

}



if(modo==="inventario"){

return`

${renderChargeBar(item)}

<div class="gadget-card">

<div class="gadget-tipo">

<span>TIPO</span>

<strong>${tipo}</strong>

</div>


<div class="gadget-grid">

<div class="gadget-spec">

<span>ASSINATURA</span>

<strong>${assinatura}</strong>

</div>


<div class="gadget-spec">

<span>CARGAS</span>

<strong>${cargas}</strong>

</div>


<div class="gadget-spec">

<span>PESO</span>

<strong>${peso}</strong>

</div>


<div class="gadget-spec">

<span>PATENTE</span>

<strong>${patente}</strong>

</div>


</div>

</div>

`;

}



return`

<div class="gadget-card">

<div class="gadget-tipo">

<span>TIPO</span>

<strong>${tipo}</strong>

</div>


<div class="gadget-grid">

<div class="gadget-spec">

<span>ASSINATURA</span>

<strong>${assinatura}</strong>

</div>


<div class="gadget-spec">

<span>CARGAS</span>

<strong>${cargas}</strong>

</div>


<div class="gadget-spec">

<span>PESO</span>

<strong>${peso}</strong>

</div>


<div class="gadget-spec">

<span>PATENTE</span>

<strong>${patente}</strong>

</div>


</div>


<div class="gadget-section">

<div class="gadget-section-title">
PROPRIEDADE
</div>

<div class="gadget-section-body">
${item.propriedade??"-"}
</div>

</div>


<div class="gadget-section">

<div class="gadget-section-title">
EFEITO
</div>

<div class="gadget-section-body">
${item.efeito??"-"}
</div>

</div>


</div>

`;

}
//==================================================
// RENDER MUNICAO
//==================================================
function renderMunicao(item,modo="inventario"){

    if(!item)
        return "";

    const tipo=item.tipoMunicao??"-";
    const calibre=item.calibre??"-";
    const quantidade=item.quantidade??0;
    const peso=(item.peso??0).toFixed(2);
    const sub=item.subcategoria??"";

    //====================================
    // INVENTÁRIO
    //====================================

    if(modo==="inventario"){

        return`

<div class="weapon-strip">

<div class="weapon-stat">
<span>Tipo</span>
<strong>${tipo}</strong>
</div>

<div class="weapon-stat">
<span>${
    sub==="flechas"
    ?"Flecha"
    :sub==="pesadas"
    ?"Carga"
    :"Calibre"
}</span>
<strong>${
    sub==="flechas"
    ?item.tipoFlecha??"-"
    :sub==="pesadas"
    ?item.tipoCarga??"-"
    :calibre
}</strong>
</div>

<div class="weapon-stat">
<span>Qtd.</span>
<strong>${quantidade}</strong>
</div>

<div class="weapon-stat">
<span>Peso</span>
<strong>${peso} kg</strong>
</div>

</div>`;

    }


    //====================================
    // ESPECIAIS
    //====================================

    if(sub==="especial"){

        return`

<div class="weapon-strip">

<div class="weapon-stat">
<span>Tipo</span>
<strong>${tipo}</strong>
</div>

<div class="weapon-stat">
<span>Traço</span>
<strong>${item.traco??"-"}</strong>
</div>

<div class="weapon-stat">
<span>Efeito</span>
<strong>${item.efeito??"-"}</strong>
</div>

<div class="weapon-stat">
<span>Qtd.</span>
<strong>${quantidade}</strong>
</div>

<div class="weapon-stat">
<span>Peso</span>
<strong>${peso} kg</strong>
</div>

</div>`;

    }


    //====================================
    // FLECHAS
    //====================================

    if(sub==="flechas"){

        return`

<div class="weapon-strip">

<div class="weapon-stat">
<span>Tipo</span>
<strong>${tipo}</strong>
</div>

<div class="weapon-stat">
<span>Flecha</span>
<strong>${item.tipoFlecha??"-"}</strong>
</div>

<div class="weapon-stat">
<span>Efeito</span>
<strong>${item.efeito??"-"}</strong>
</div>

<div class="weapon-stat">
<span>Qtd.</span>
<strong>${quantidade}</strong>
</div>

<div class="weapon-stat">
<span>Peso</span>
<strong>${peso} kg</strong>
</div>

</div>`;

    }


    //====================================
    // MUNIÇÕES PESADAS
    //====================================

    if(sub==="pesadas"){

        return`

<div class="weapon-strip">

<div class="weapon-stat">
<span>Tipo</span>
<strong>${tipo}</strong>
</div>

<div class="weapon-stat">
<span>Carga</span>
<strong>${item.tipoCarga??"-"}</strong>
</div>

<div class="weapon-stat">
<span>Efeito</span>
<strong>${item.efeito??"-"}</strong>
</div>

<div class="weapon-stat">
<span>Qtd.</span>
<strong>${quantidade}</strong>
</div>

<div class="weapon-stat">
<span>Peso</span>
<strong>${peso} kg</strong>
</div>

</div>`;

    }


    return`

<div class="weapon-strip">

<div class="weapon-stat">
<span>Tipo</span>
<strong>${tipo}</strong>
</div>

<div class="weapon-stat">
<span>Calibre</span>
<strong>${calibre}</strong>
</div>

<div class="weapon-stat">
<span>Qtd.</span>
<strong>${quantidade}</strong>
</div>

<div class="weapon-stat">
<span>Peso</span>
<strong>${peso} kg</strong>
</div>

</div>`;

}
/*==================================================
RENDER MUNIÇÃO
==================================================*/
function renderAmmoBar(item){

    const arma =
        item?.categoria === "armas"
            ? calcularArma(item)
            : item;


    if(
        !arma ||
        arma.capacidade == null ||
        arma.capacidade <= 0
    )
        return "";


    let capacidade = arma.capacidade;
    let atual = 0;


    if(
        arma.tipoMunicao === "arco"
    ){

        capacidade =
            arma.capacidade ??
            1;

        atual = Math.max(

            0,

            Math.min(

                arma.flechaPreparada ?? 0,

                capacidade

            )

        );

    }else{

        const carregador =
            buscarCarregadorEquipado(
                arma.uid
            );

        capacidade =

            carregador?.capacidade ??
            arma.capacidade ??
            0;

        atual = Math.max(

            0,

            Math.min(

                carregador?.atual ?? 0,

                capacidade

            )

        );

    }


    const subcategoria =
        (arma.subcategoria || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g,"")
        .toLowerCase();

    const nome =
        (arma.nome || "")
        .toLowerCase();

    const calibre =
        (arma.calibre || "")
        .toUpperCase();

    const tipoMunicao =
        (arma.tipoMunicao || "")
        .toUpperCase();


    let classe = "ammo-rifle";


    switch(subcategoria){

        case "pistolas":

            classe = "ammo-pistol";

        break;


        case "revolveres":

            classe = "ammo-revolver";

        break;


        case "escopetas":

            classe = "ammo-shotgun";

        break;


        case "rifles":

            classe = "ammo-rifle";

        break;


        case "smgs":

            classe = "ammo-smg";

        break;


        case "precisao":

            if(

                calibre === "FLECHA" ||

                tipoMunicao === "ARCO"

            ){

                classe = "ammo-bow";

            }else{

                classe = "ammo-sniper";

            }

        break;

case "pesadas":

    if(

        tipoMunicao === "GRANADA"

    ){

        classe = "ammo-heavy ammo-grenade";

    }else if(

        tipoMunicao === "MISSIL" ||

        tipoMunicao === "MÍSSIL" ||

        tipoMunicao === "FOGUETE" ||

        tipoMunicao === "ROCKET"

    ){

        classe = "ammo-heavy ammo-rocket";

    }else if(

        tipoMunicao === "PESADA"

    ){

        classe = "ammo-heavy ammo-belt";

    }else{

        classe = "ammo-heavy";

    }

break;

    }


    let html =
        `<div class="weapon-ammo ${classe}">`;


    for(
        let i = 0;
        i < capacidade;
        i++
    ){

        html += `
            <div class="ammo-seg ${i < atual ? "full" : "empty"}"></div>
        `;

    }


    html += `</div>`;


    return html;

}
//==================================================
// RENDER CONSUMIVEL
//==================================================
function renderConsumivel(item,modo="inventario"){

if(!item)
    return "";


const capitalizar=
(valor)=>
valor
?
String(valor)
.charAt(0)
.toUpperCase()
+
String(valor)
.slice(1)
.toLowerCase()
:
"-";


return`

<div class="gadget-card">

<div class="gadget-tipo">

<span>TIPO</span>

<strong>${capitalizar(item.tipo??"Consumível")}</strong>

</div>


<div class="gadget-grid">


<div class="gadget-spec">

<span>EFEITO</span>

<strong>${capitalizar(item.efeito)}</strong>

</div>


<div class="gadget-spec">

<span>DURAÇÃO</span>

<strong>${capitalizar(item.duracao??"Inst.")}</strong>

</div>


<div class="gadget-spec">

<span>USOS</span>

<strong>${item.usos??1}</strong>

</div>


<div class="gadget-spec">

<span>PATENTE</span>

<strong>${capitalizar(item.patente)}</strong>

</div>


</div>

</div>

`;

}
//==================================================
// RENDER VESTUARIO
//==================================================
function renderVestuario(item,modo="inventario"){

    if(!item)
        return "";


    const peso=
        (item.peso??0).toFixed(2);


    const efeito=
        item.efeito
        ??
        "Nenhum";


    const patente=

        item.patente

        ?

        item.patente.charAt(0).toUpperCase()
        +
        item.patente.slice(1)

        :

        "-";


    const tipo=

        item.subcategoria

        ?

        ({
            roupa:"Roupa",
            roupas:"Roupas",
            acessorios:"Acessórios"
        }[item.subcategoria.toLowerCase()]

        ??

        item.subcategoria.charAt(0).toUpperCase()
        +
        item.subcategoria.slice(1))

        :

        "-";



    switch(modo){


        case"inventario":

            return`

<div class="vestuario-strip">

<div class="vestuario-stat">
<span>Tipo</span>
<strong>${tipo}</strong>
</div>

<div class="vestuario-stat">
<span>Efeito</span>
<strong>${efeito}</strong>
</div>

<div class="vestuario-stat">
<span>Peso</span>
<strong>${peso} kg</strong>
</div>

<div class="vestuario-stat">
<span>Patente</span>
<strong>${patente}</strong>
</div>

</div>`;


        case"equipado":

            return`

<div class="vestuario-strip">

<div class="vestuario-stat">
<span>Tipo</span>
<strong>${tipo}</strong>
</div>

<div class="vestuario-stat">
<span>Efeito</span>
<strong>${efeito}</strong>
</div>

<div class="vestuario-stat">
<span>Peso</span>
<strong>${peso} kg</strong>
</div>

</div>`;


        case"loja":

            return`

<div class="vestuario-strip">

<div class="vestuario-stat">
<span>Tipo</span>
<strong>${tipo}</strong>
</div>

<div class="vestuario-stat">
<span>Efeito</span>
<strong>${efeito}</strong>
</div>

<div class="vestuario-stat">
<span>Peso</span>
<strong>${peso} kg</strong>
</div>

<div class="vestuario-stat">
<span>Patente</span>
<strong>${patente}</strong>
</div>

</div>`;


        default:

            return`

<div class="vestuario-strip">

<div class="vestuario-stat">
<span>Efeito</span>
<strong>${efeito}</strong>
</div>

</div>`;

    }

}
//==================================================
// RENDER ANIMAL
//==================================================
function renderAnimal(item){

    if(!item)
        return "";


    const patente=

        item.patente

        ?

        item.patente.charAt(0).toUpperCase()
        +
        item.patente.slice(1)

        :

        "-";


    return`

<div class="animal-strip">

<div class="animal-stat">

<span>Espécie</span>

<strong>${item.especie??"-"}</strong>

</div>

<div class="animal-stat">

<span>Porte</span>

<strong>${item.porte??"-"}</strong>

</div>

<div class="animal-stat">

<span>Patente</span>

<strong>${patente}</strong>

</div>

<div class="animal-stat">

<span>Capacidades</span>

<strong>

${
item.capacidadesNaturais?.length

?

item.capacidadesNaturais.join(", ")

:

"-"

}

</strong>

</div>

</div>

${
item.descricao

?

`

<div class="animal-descricao">

${item.descricao}

</div>

`

:

""

}

`;

}

//==================================================
// RENDER EQUIPAMENTO/TREINAMENTO ANIMAL
//==================================================
function renderEquipamentoAnimal(item){

    const compatibilidade =
        item.compatibilidade?.length
        ?
        item.compatibilidade
            .map(categoria => formatarTextoST0(categoria))
            .join(", ")
        :
        "Todas";


    const nomesBonus = {

        forca:"Força",
        agilidade:"Agilidade",
        vigor:"Vigor",
        inteligencia:"Inteligência",
        percepcao:"Percepção",
        vontade:"Vontade",
        aparar:"Aparar",
        resistencia:"Resistência",
        velocidade:"Velocidade",
        dano:"Dano"

    };


    return `

<div class="animal-info animal-equipamento">

    <div>
        <strong>Tipo</strong>
        <span>
            ${formatarTextoST0(item.tipoEquipamento ?? "-")}
        </span>
    </div>


    <div>
        <strong>Compatibilidade</strong>
        <span>
            ${compatibilidade}
        </span>
    </div>


    <div>
        <strong>Bônus</strong>
        <span>
            ${
                item.bonus
                ?
                Object.entries(item.bonus)
                    .map(([nome,valor])=>{

                        const atributo =
                            nomesBonus[nome] ??
                            formatarTextoST0(nome);

                        const bonus =
                            valor > 0
                            ? `+${valor}`
                            : valor;

                        return `${bonus} ${atributo}`;

                    })
                    .join(", ")
                :
                "-"
            }
        </span>
    </div>


    <div>
        <strong>Descrição</strong>
        <span>
            ${item.descricao ?? "-"}
        </span>
    </div>

</div>

`;

}
function renderTreinamentoAnimal(item){

    const nomesAtributos={

        forca:"Força",
        agilidade:"Agilidade",
        vigor:"Vigor",
        inteligencia:"Inteligência",
        percepcao:"Percepção",
        vontade:"Vontade",
        aparar:"Aparar",
        resistencia:"Resistência",
        velocidade:"Velocidade"

    };


    const bonusAtributos=
        item.dados?.atributos
        ?
        Object.entries(item.dados.atributos)
            .map(([atributo,bonus])=>
                `+${bonus} em testes de ${nomesAtributos[atributo] ?? formatarTextoST0(atributo)}`
            )
            .join(", ")
        :
        "-";


    return `

<div class="animal-info animal-treinamento">

    <div>
        <strong>Treinamento</strong>
        <span>
            ${item.nome ?? "-"}
        </span>
    </div>


    <div>
        <strong>Categoria</strong>
        <span>
            ${formatarTextoST0(item.categoria ?? "-")}
        </span>
    </div>


    <div>
        <strong>Bônus</strong>
        <span>
            ${bonusAtributos}
        </span>
    </div>


    <div>
        <strong>Descrição</strong>
        <span>
            ${item.descricao ?? "-"}
        </span>
    </div>

</div>

`;

}
//==================================================
// RENDER MODIFICAÇÃO
//==================================================
function renderModificacao(item,modo="inventario"){

    if(!item)
        return "";

    const loja=modo==="loja";

    const bonus=item.bonus ?? item.efeitos ?? {};

    const efeitos=Object.keys(bonus).length
        ? renderEfeitosMod(item)
        : `<div class="weapon-empty">
Nenhum efeito
</div>`;

    const TIPOS_ARMADURA={

        leves:"Leves",
        medias:"Médias",
        pesadas:"Pesadas",

        leve:"Leve",
        media:"Média",
        pesada:"Pesada"

    };

    const TIPOS_ARMAS={

        brancas:"Armas Brancas",
        escopetas:"Escopetas",
        pesadas:"Armas Pesadas",
        pistolas:"Pistolas",
        precisao:"Precisão",
        revolveres:"Revólveres",
        rifles:"Rifles",
        smgs:"SMGs"

    };

    const SLOTS={

        // Mods de armas
        mira:"Mira",
        boca:"Boca",
        cano:"Cano",
        corpo:"Corpo",
        empunhadura:"Empunhadura",
        carregador:"Carregador",
        coronha:"Coronha",
        acessorio:"Acessório",
        principal:"Principal",
        brancas:"Armas Brancas",

        // Mods de armaduras
        blindagem:"Blindagem",
        sistemas:"Sistemas",
        acessorios:"Acessórios"

    };

    const slot=SLOTS[item.slot] ?? "-";

    const compativel=Array.isArray(item.compativel)

        ? item.compativel
            .map(tipo=>{

                if(item.categoria==="mods_armaduras")

                    return TIPOS_ARMADURA[tipo] ?? tipo;

                return TIPOS_ARMAS[tipo] ?? tipo;

            })
            .join(" • ")

        : "Todas";

    const peso=(item.peso ?? 0).toFixed(2);

    return`

<div class="weapon-strip">

<div class="weapon-stat">
<span>Classe</span>
<strong>${item.classe ?? "-"}</strong>
</div>

<div class="weapon-stat">
<span>Slot</span>
<strong>${slot}</strong>
</div>

<div class="weapon-stat">
<span>Peso</span>
<strong>${peso} kg</strong>
</div>

${
loja
?`
<div class="weapon-stat">
<span>Compatível</span>
<strong>${compativel}</strong>
</div>
`
:""
}

</div>

<div class="weapon-section">

<div class="weapon-section-title">
EFEITOS
</div>

${efeitos}

</div>

${
loja
?`

<div class="weapon-section">

<div class="weapon-section-title">
DESCRIÇÃO
</div>

<div class="weapon-desc">

${item.descricao ?? "-"}

</div>

</div>

`
:""
}

`;

}

window.renderModificacao = renderModificacao;

//==================================================
// RENDER MODIFICAÇÃO CORPORAL
//==================================================
function renderModificacaoCorporal(item,modo="inventario"){

if(!item)return "";

const loja=modo==="loja";


const SUBCATEGORIAS={
neural:"Neural",
optico:"Óptico",
bracos:"Braços",
pernas:"Pernas",
torso:"Torso",
pele:"Pele e Revestimento",
sistemas:"Sistemas Internos",
experimentais:"Experimentais"
};


const categoria=SUBCATEGORIAS[item.subcategoria]??"-";


const compativel=
Array.isArray(item.compatibilidade)
?
item.compatibilidade.join(" • ")
:
"Todas";


const manutencao=item.manutencao
?
typeof item.manutencao==="object"
?
`${item.manutencao.tipo} • Nível ${item.manutencao.nivel}`
:
item.manutencao
:null;



const efeitos=item.efeitos?.length
?
item.efeitos.map(e=>
`<div class="mod-efeito">${typeof e==="string"?e:e.nome??e.efeito??"-"}</div>`
).join("")
:
`<div class="mod-vazio">Nenhum efeito</div>`;



return `

<div class="item-loja modificacao">


<div class="mod-header">

<h3 class="mod-nome">
${item.nome}
</h3>



</div>




<div class="mod-grid">


<div class="mod-info">

<span>CATEGORIA</span>

<strong>${categoria}</strong>

</div>



<div class="mod-info">

<span>LIMITE</span>

<strong>${item.limite??0}</strong>

</div>




${loja?

`

<div class="mod-info">

<span>COMPATIBILIDADE</span>

<strong>${compativel}</strong>

</div>



<div class="mod-info">

<span>FABRICANTE</span>

<strong>${item.fabricante??"-"}</strong>

</div>



${manutencao?

`
<div class="mod-info">

<span>MANUTENÇÃO</span>

<strong>${manutencao}</strong>

</div>
`
:""}

`
:""}



</div>





<div class="mod-bloco">


<div class="mod-titulo">

EFEITOS

</div>


<div class="mod-conteudo">

${efeitos}

</div>


</div>





${loja?

`
<div class="mod-bloco">


<div class="mod-titulo">

DESCRIÇÃO

</div>


<div class="mod-descricao">

${item.descricao??"-"}

</div>


</div>
`
:""}



</div>

`;

}
//==================================================
// IMAGEM
//==================================================
function renderImagem(item,modo="inventario"){

    if(!item)
        return"";


    if(
        item.categoria !== "armas"
    )
        return "";


    const classe={
        loja:"img-loja",
        inventario:"img-inventario",
        equipado:"img-equipado"
    }[modo]||"img-inventario";


    return`

<div class="weapon-preview ${classe}">

<div class="weapon-frame">

${
item.imagem
?`

<img
class="weapon-image"
src="${item.imagem}"
alt="${item.nome}"
draggable="false">

`
:`

<div class="weapon-no-image">

SEM IMAGEM

</div>

`
}

</div>

</div>

`;

}
/*==================================================
RENDER TAG CATEGORIA
==================================================*/

function renderTagCategoria(item){

const mapa={

armas:"ARMA",

armaduras:"ARMADURA",

municoes:"MUNIÇÃO",

gadgets:"GADGET",

consumiveis:"CONSUMÍVEL",

vestuario:"VESTUÁRIO"

};

return`

<div class="weapon-category">

${mapa[item.categoria]??"ITEM"}

</div>

`;

}
/*==================================================
RENDER ESPECIFICAÇÕES
==================================================*/

function renderEspecificacoes(item){

const arma=calcularArma(item);

const armaBranca=
arma.tipoMunicao==null||
arma.capacidade==null;

let html="";

const linha=(titulo,valor)=>{

if(
valor==null||
valor===""||
valor==="-"||
valor===0
)return;

html+=`

<div class="weapon-info-row">

<div class="weapon-info-label">

${titulo}

</div>

<div class="weapon-info-value">

${valor}

</div>

</div>

`;

};

linha("DANO",arma.dano);

if(!armaBranca){

const atual=
arma.municao?.atual??
arma.municao??
arma.capacidade;

linha("MUNIÇÃO",`${atual}/${arma.capacidade}`);

}

linha("CALIBRE",arma.calibre);
linha("CADÊNCIA",arma.cadencia);
linha("ALCANCE",arma.alcance);
linha("PESO",`${arma.peso} kg`);
linha("PATENTE",arma.patente);

return`

<div class="weapon-section">

<div class="weapon-section-title">

ESPECIFICAÇÕES

</div>

${html}

</div>

`;

}
/*==================================================
RENDER RESUMO MODS
==================================================*/

function renderResumoMods(item){

const arma=calcularArma(item);

const mods=Object.entries(arma.mods??{});
const total=mods.length;
const instalados=mods.filter(([,id])=>id);

return`

<div class="weapon-section">

<div class="weapon-section-title">

MODIFICAÇÕES

</div>

<div class="weapon-info-row">

<div class="weapon-info-label">

INSTALADAS

</div>

<div class="weapon-info-value">

${instalados.length}/${total}

</div>

</div>

${
instalados.length
?instalados.map(([slot,id])=>{

const mod=buscarMod(id);

return`

<div class="weapon-info-row">

<div class="weapon-info-label">

${slot.replaceAll("_"," ").toUpperCase()}

</div>

<div class="weapon-info-value">

${mod?.nome??"---"}

</div>

</div>

`;

}).join("")
:`

<div class="weapon-empty">

NENHUMA MODIFICAÇÃO

</div>

`
}

</div>

`;

}

/*==================================================
RENDER BONUS
==================================================*/

function renderBonus(item){

const arma=calcularArma(item);

const bonus=arma.bonus??{};

let html="";

Object.entries(bonus).forEach(([atributo,valor])=>{

if(!valor)
return;

html+=`

<div class="weapon-info-row">

<div class="weapon-info-label">

${atributo.replace(/([A-Z])/g," $1").toUpperCase()}

</div>

<div class="weapon-info-value ${valor>0?"bonus-pos":"bonus-neg"}">

${valor>0?"+":""}${valor}

</div>

</div>

`;

});

return`

<div class="weapon-section">

<div class="weapon-section-title">

BÔNUS

</div>

${
html.length
?html
:`

<div class="weapon-empty">

NENHUM BÔNUS

</div>

`
}

</div>

`;

}

/*==================================================
               RENDER CARGAS
==================================================*/
function renderChargeBar(gadget){

if(!gadget)
    return "";


const cargaMax=Number(
    gadget.cargasMax ??
    gadget.cargaMax ??
    gadget.cargasInicial ??
    0
);


if(cargaMax<=0)
    return "";


let atual=Number(
    gadget.cargas ??
    gadget.cargaAtual ??
    gadget.carga?.atual ??
    cargaMax
);


atual=Math.max(
    0,
    Math.min(atual,cargaMax)
);



return`

<div class="charge-bar charge-battery">

<div class="charge-cells">

${
Array.from(
{length:cargaMax},
(_,i)=>`

<div class="charge-cell ${i<atual?"full":"empty"}"></div>

`
).join("")
}

</div>


<div class="charge-text">
${atual}/${cargaMax}
</div>


</div>

`;

}
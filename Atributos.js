function garantirCriacao(){

    ST0.criacao ??= {};

    const dadosPatente = getDadosPatente(
        ST0.agente?.patente
    );

    ST0.criacao.totalAtributos ??=
        dadosPatente.atributos;

    ST0.criacao.totalPericias ??=
        dadosPatente.pericias;

    ST0.criacao.totalVantagens ??=
        dadosPatente.vantagens;

    ST0.criacao.pontosAtributo ??=
        ST0.criacao.totalAtributos;

    ST0.criacao.pontosPericia ??=
        ST0.criacao.totalPericias;

    ST0.criacao.vantagens ??=
        ST0.criacao.totalVantagens;

    ST0.criacao.vantagensCompradas ??={};

    ST0.criacao.confirmada ??= false;
}



function garantirAtributos(){

    ST0.atributos ??= {

        forca:6,
        agilidade:6,
        vigor:6,
        inteligencia:6,
        espirito:6

    };

    return ST0.atributos;

}

function obterNivelMinimoAtributo(nome){

    return 4 + (
        obterBonusOrigem("atributos",nome) * 2
    );

}

function obterNivelAtributo(nome){

    const base =
        ST0.atributos?.[nome] ?? 4;

    const bonus =
        obterBonusOrigem("atributos",nome);

    console.log(
        "[PICA]",
        nome,
        "Base:",base,
        "Bonus:",bonus
    );

    return Math.min(
        12,
        base + (bonus*2)
    );

}


function alterarAtributo(nome,direcao){

    garantirCriacao();
    garantirAtributos();

    const dados=[4,6,8,10,12];

    const atual=
        ST0.atributos[nome]
        ?? 4;

    let indice=
        dados.indexOf(atual);

    if(indice<0)
        indice=0;

    const novoIndice=
        indice+direcao;

    if(
        novoIndice<0 ||
        novoIndice>=dados.length
    )
        return;

    const novoValor=
        dados[novoIndice];

    const minimo=
        obterNivelMinimoAtributo(nome);

    //==================================
    // NÃO PERMITE FICAR ABAIXO DO MÍNIMO
    //==================================

    if(
        direcao<0 &&
        (novoValor + obterBonus("atributos",nome)*2) < minimo
    ){
        return;
    }
    

    if(direcao<0){

        const motivo =
            motivoBloqueioReducao("atributos",nome,novoValor);

        if(motivo){
            mostrarAlerta?.("NÃO É POSSÍVEL REDUZIR",motivo);
            return;
        }

    }

    // já está em D12 com o bônus: não gasta pontos
    if(direcao>0 && obterNivelAtributo(nome)>=12)
        return;

    //==================================
    // SUBIR
    //==================================

    if(direcao>0){

        if(
            (ST0.criacao.pontosAtributo ?? 0)<=0
        )
            return;

        ST0.atributos[nome]=
            novoValor;

        ST0.criacao.pontosAtributo--;

    }

    //==================================
    // DESCER
    //==================================

    else{

        ST0.atributos[nome]=
            novoValor;

        ST0.criacao.pontosAtributo++;

    }

    //==================================
    // RECALCULA SISTEMA
    //==================================

    atualizarAgenteOperacional?.();

    atualizarPainelAtributos?.();

    atualizarCustosPericias?.();

    atualizarPesoMaximoUI?.();

    atualizarPesoCarrinhoUI?.();

    atualizarPesoUI?.();

    atualizarEstado?.();

    salvarAtributos?.();

}


function atualizarPainelAtributos(){

    garantirCriacao();
    garantirAtributos();

    const atributos=[
        "agilidade",
        "inteligencia",
        "espirito",
        "forca",
        "vigor"
    ];

    atributos.forEach(attr=>{

        const valor=
            document.getElementById("valor-"+attr);

        if(valor){

            valor.textContent=
                "D"+obterNivelAtributo(attr);

        }

        const btnMenos=
            document.getElementById("menos-"+attr);

        if(btnMenos){

            btnMenos.disabled=
                obterNivelAtributo(attr)<=obterNivelMinimoAtributo(attr);

        }

        const btnMais=
            document.getElementById("mais-"+attr);

        if(btnMais){

            btnMais.disabled=
                obterNivelAtributo(attr)>=12 ||
                ST0.criacao.pontosAtributo<=0;

        }

    });

    const pontos=
        document.getElementById("pontosAtributo");

    if(pontos){

        pontos.textContent=
            ST0.criacao.pontosAtributo;

    }

    atualizarCabecalhosAtributos();
    atualizarPesoMaximoUI?.();
    atualizarPesoCarrinhoUI?.();
    atualizarPesoUI?.();
    atualizarEstado?.();

}

function atualizarCabecalhosAtributos(){

    garantirAtributos();

    const map={

        agilidade: "atributo-agilidade",

        inteligencia: "atributo-inteligencia",

        espirito: "atributo-espirito",

        forca: "atributo-forca",

        vigor: "atributo-vigor"

    };

    Object.keys(map).forEach(attr => {

        const el = document.getElementById(map[attr]);

        if (!el) return;

        el.textContent = "D" + ST0.atributos[attr];

    });

}
//==================================================
// RECALCULAR PONTOS DE ATRIBUTO
//==================================================

function recalcularPontosAtributo(){

    garantirCriacao();
    garantirAtributos();


    const dadosPatente =
        getDadosPatente(
            ST0.agente?.patente
        );


    let gasto = 0;


    Object.values(ST0.atributos)
    .forEach(valor=>{

        gasto += Math.max(
            0,
            (valor - 4) / 2
        );

    });



    ST0.criacao.totalAtributos =
        dadosPatente.atributos;


    ST0.criacao.pontosAtributo =
        dadosPatente.atributos - gasto;



    atualizarPainelAtributos?.();


}
window.recalcularPontosAtributo =
recalcularPontosAtributo;
/*==================================================
ST0 • SAVE ATRIBUTOS
==================================================*/

function salvarAtributos(){

    ST0.atributos ??= {};


    if(typeof salvarSistemaST0 !== "function"){
        console.warn(
            "[ST0] Save modular não carregado."
        );
        return;
    }


   salvarSistemaST0(
    ST0_SAVE_KEYS.atributos,
    {
        atributos: ST0.atributos,
        criacao: ST0.criacao
    }
);


    console.log(
        "[ST0] Atributos salvos."
    );

}



function carregarAtributos(){

    ST0.atributos ??= {};


    if(typeof carregarSistemaST0 !== "function")
        return;


    const save =
        carregarSistemaST0(
            ST0_SAVE_KEYS.atributos
        );


    if(!save)
        return;

ST0.atributos = save.atributos ?? save;

if(save.criacao){
    ST0.criacao = {
        ...ST0.criacao,
        ...save.criacao
    };
}

    if(typeof renderVantagens === "function"){
        renderVantagens();
    }

    console.log(
        "[ST0] Atributos carregados."
    );

}


window.salvarAtributos =salvarAtributos;
window.carregarAtributos =carregarAtributos;

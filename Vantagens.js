//==================================================
// ST0 • VANTAGENS
// BLOCO 1 • CONFIGURAÇÃO + BANCO
//==================================================


const CONFIG_VANTAGENS = {

    limiteInicial: 2

};
//==================================================
// FIM BLOCO 1
//==================================================
//==================================================
// ST0 • VANTAGENS
// BLOCO 2 • MAPA + RENDER
//==================================================

function recalcularPontosVantagens(){

    ST0.criacao ??= {};

    const dados = getDadosPatente();

    ST0.criacao.totalVantagens =
        dados.vantagens;

    const gasto =
        calcularGastoVantagens();

    ST0.criacao.vantagens =
        dados.vantagens - gasto;

    atualizarPainelVantagens?.();

}
//========================
// ESTADO DA ABA
//========================

let abaAtualVantagem = "combate";


function getTodasVantagens(){

    return Object.values(
        MAP_VANTAGENS
    )
    .flat();

}
//========================
// RENDER PRINCIPAL
//========================

function renderVantagens(){

    const categorias = {

        combate:
        document.getElementById("lista-combate"),

        pressao:
        document.getElementById("lista-pressao"),

        tecnologia:
        document.getElementById("lista-tecnologia"),

        sobrevivencia:
        document.getElementById("lista-sobrevivencia"),

        compradas:
        document.getElementById("lista-compradas")

    };


    Object.values(categorias)
    .forEach(el=>{

        if(el)
            el.innerHTML="";

    });



    ST0.criacao ??= {};

    ST0.criacao.vantagensCompradas ??= {};



    const compradas =
        Object.keys(
            ST0.criacao.vantagensCompradas
        );



    const todas =
        getTodasVantagens();



    //========================
    // ABA COMPRADAS
    //========================

    if(
        abaAtualVantagem === "compradas"
    ){

        const container =
            categorias.compradas;


        if(!container)
            return;



        compradas.forEach(id=>{


            const vantagem =
                todas.find(
                    v=>v.id === id
                );


            if(vantagem){

                container.appendChild(

                    criarCardVantagem(
                        vantagem
                    )

                );

            }


        });


        return;

    }



    //========================
    // ABAS NORMAIS
    //========================


    const lista =
        MAP_VANTAGENS[
            abaAtualVantagem
        ];


    const container =
        categorias[
            abaAtualVantagem
        ];



    if(
        !lista ||
        !container
    )
        return;



    lista
    .filter(v=>{

        return !
        compradas.includes(
            v.id
        );

    })
    .forEach(v=>{


        container.appendChild(

            criarCardVantagem(
                v
            )

        );


    });


}
//==================================================
// ST0 • VANTAGENS
// REQUISITOS DEFINITIVO
//==================================================


function normalizarTextoST0(texto){

    return String(texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g,"")
    .toLowerCase()
    .trim();

}

//==================================================
// VERIFICAR VANTAGEM
//==================================================
//==================================================
// PRÉ-REQUISITO
//==================================================

function verificarPreRequisito(vantagem){

    if(!vantagem?.pre)
        return true;

    const texto=

        normalizarTextoST0(
            vantagem.pre
        );

    if(
        !texto ||
        texto==="nenhum"
    )
        return true;

    const requisitos=

        texto
        .split(/\s+e\s+|,|\+/)
        .map(x=>x.trim())
        .filter(Boolean);

    return requisitos.every(
        requisito=>requisito
            .split(/\s+ou\s+/)
            .some(verificarRequisitoTexto)
    );

}

//==================================================
// ANALISAR REQUISITO
//==================================================

function verificarRequisitoTexto(texto){

    texto=
        normalizarTextoST0(texto);

    //--------------------------------------------------
    // VANTAGENS
    //--------------------------------------------------

    const compradas=

        ST0.criacao
        ?.vantagensCompradas

        ?? {};

    for(const vantagem of getTodasVantagens()){

        if(

            texto.includes(
                normalizarTextoST0(
                    vantagem.nome
                )
            )

        ){

            return getTodasVantagens().some(
                outra=>
                    outra.nome===vantagem.nome &&
                    (compradas[outra.id] ?? 0)>0
            );

        }

    }

    //--------------------------------------------------
    // DADO NECESSÁRIO
    //--------------------------------------------------

    const match=

        texto.match(/d\s*(\d+)/i);

    if(!match)
        return false;

    const necessario=
        Number(match[1]);

    //--------------------------------------------------
    // ATRIBUTOS
    //--------------------------------------------------

    const atributos=[

        "agilidade",
        "forca",
        "vigor",
        "inteligencia",
        "espirito"

    ];

    for(const atributo of atributos){

        if(
            texto.includes(atributo)
        ){

            return compararDado(

                obterNivelAtributo(
                    atributo
                ),

                necessario

            );

        }

    }

    //--------------------------------------------------
    // PERÍCIAS
    //--------------------------------------------------

    for(const pericia in ATRIBUTO_PERICIA){

        if(
            texto.includes(pericia)
        ){

            return compararDado(

                obterNivelPericia(
                    pericia
                ),

                necessario

            );

        }

    }

    //--------------------------------------------------
    // NÃO RECONHECIDO
    //--------------------------------------------------

    console.warn(

        "[ST0] Requisito desconhecido:",

        texto

    );

    return false;

}

//==================================================
// BLOQUEIO AO REDUZIR ATRIBUTO / PERÍCIA
//==================================================

// Aplica a redução só para testar, desfaz e devolve o motivo do bloqueio.
function motivoBloqueioReducao(grupo,nome,novoValor){

    const compradas =
        Object.keys(ST0.criacao?.vantagensCompradas ?? {});

    const atendidas =
        getTodasVantagens()
        .filter(v=>compradas.includes(v.id) && verificarPreRequisito(v));

    const gastoAntes = calcularGastoPericias();
    const anterior = ST0[grupo][nome];

    ST0[grupo][nome] = novoValor;

    const gastoDepois = calcularGastoPericias();
    const quebradas =
        atendidas.filter(v=>!verificarPreRequisito(v));

    ST0[grupo][nome] = anterior;

    if(quebradas.length){
        return "É pré-requisito de: " +
            quebradas.map(v=>v.nome).join(", ");
    }

    if(
        gastoDepois > gastoAntes &&
        gastoDepois > getDadosPatente().pericias
    ){
        return "As perícias passariam do limite de pontos. Reduza uma perícia antes.";
    }

    return "";

}

window.motivoBloqueioReducao =
motivoBloqueioReducao;

//==================================================
// COMPARAÇÃO
//==================================================

function compararDado(atual,necessario){

    if(atual==null)
        return false;

    return Number(atual)>=Number(necessario);

}
//==================================================
// EXPORT
//==================================================

window.verificarPreRequisito =
verificarPreRequisito;


window.verificarRequisitoTexto =
verificarRequisitoTexto;


window.compararDado =
compararDado;
//==================================================
// CRIAR CARD DE VANTAGEM
//==================================================

function criarCardVantagem(v){

    const card = document.createElement("div");
    card.className = "card-vantagem";

    ST0.criacao ??= {};
    ST0.criacao.vantagensCompradas ??= {};

    const nivel =
        ST0.criacao.vantagensCompradas[v.id] ?? 0;

    const possuiPre =
        verificarPreRequisito(v);

    const custoUpgrade =
        v.custoUpgrade ?? 1;

    const podeComprar =
        ST0.criacao.vantagens >= v.custo;

    const podeEvoluir =
        ST0.criacao.vantagens >= custoUpgrade;

    if(nivel>0)
        card.classList.add("comprada");

    if(
        nivel===0 &&
        (!possuiPre || !podeComprar)
    ){
        card.classList.add("bloqueada");
    }

    let textoBotao="";
    let disabled="";
    let motivo="";

    //==========================
    // BOTÃO
    //==========================

    if(nivel===0){

        textoBotao="COMPRAR";

        if(!possuiPre){

            disabled="disabled";
            motivo="Requer: "+(v.pre ?? "Pré-requisito");

        }else if(!podeComprar){

            disabled="disabled";
            motivo="Custo: "+v.custo+" PT";

        }

    }

    else if(nivel===1){

        textoBotao="EVOLUIR";

        if(!podeEvoluir){

            disabled="disabled";
            motivo="Necessário: "+custoUpgrade+" PT";

        }

    }

    else{

        textoBotao="MÁXIMO";
        disabled="disabled";

    }

    card.innerHTML=`

    <h4>${v.nome}</h4>

    <p>${v.desc}</p>

    <small>

        <b>PRÉ-REQUISITO:</b><br>

        ${v.pre ?? "Nenhum"}

    </small>

    <div class="custo">

        CUSTO:
        ${v.custo}

    </div>

    <hr>

    <div class="nivel-vantagem">

        <div class="${nivel>=1?"nivel-ok":"nivel-off"}">

            ✔ <b>BÁSICO</b><br>
            ${v.basico}

        </div>

        <br>

        <div class="${nivel>=2?"nivel-ok":"nivel-off"}">

            ✔ <b>AVANÇADO</b><br>
            ${v.avancado}

        </div>

    </div>

    ${
        motivo
        ?
        `<div class="bloqueio-vantagem">🔒 ${motivo}</div>`
        :
        ""
    }

    <button

        onclick="comprarVantagem('${v.id}')"

        ${disabled}

    >

        ${textoBotao}

    </button>

    `;

    return card;

}

//========================
// TROCAR ABA
//========================

function trocarVantagemAba(aba){


    abaAtualVantagem =
        aba;



    document
    .querySelectorAll(".v-aba")
    .forEach(el=>{


        el.classList.remove(
            "ativo"
        );


    });



    const botao =
        document.getElementById(
            "v-"+aba
        );



    if(botao){

        botao.classList.add(
            "ativo"
        );

    }



    renderVantagens();


}

//========================
// EXPORTAR
//========================

window.renderVantagens =
    renderVantagens;


window.trocarVantagemAba =
    trocarVantagemAba;


window.criarCardVantagem =
    criarCardVantagem;


//==================================================
// FIM BLOCO 2
//==================================================
//==================================================
// ST0 • VANTAGENS
// BLOCO 3 • COMPRA + EFEITOS
//==================================================

function comprarVantagem(id){

    ST0.criacao ??= {};

    ST0.criacao.vantagens ??= 0;

    ST0.criacao.vantagensCompradas ??= {};

    const todas = getTodasVantagens();

    const v = todas.find(x => x.id === id);

    if(!v) return;

    const lista = ST0.criacao.vantagensCompradas;

    const nivelAtual = lista[id] ?? 0;

    const custoUpgrade = v.custoUpgrade ?? 1;

    //==========================
    // COMPRAR NÍVEL 1
    //==========================

    if(nivelAtual === 0){

        if(
            typeof verificarPreRequisito === "function" &&
            !verificarPreRequisito(v)
        ){

            console.warn(
                "[ST0] Pré-requisito não atendido:",
                v.nome
            );

            return;

        }

        if(ST0.criacao.vantagens < v.custo){

            console.warn(
                "[ST0] Pontos insuficientes."
            );

            return;

        }

        ST0.criacao.vantagens -= v.custo;

        lista[id] = 1;

    }

    //==========================
    // EVOLUIR PARA NÍVEL 2
    //==========================

    else if(nivelAtual === 1){

        if(ST0.criacao.vantagens < custoUpgrade){

            console.warn(
                "[ST0] Pontos insuficientes para evolução."
            );

            return;

        }

        ST0.criacao.vantagens -= custoUpgrade;

        lista[id] = 2;

    }

    //==========================
    // JÁ ESTÁ NO MÁXIMO
    //==========================

    else{

        console.log(
            "[ST0] Vantagem já está no nível máximo."
        );

        return;

    }

    aplicarEfeitosVantagens?.();

    calcularEfeitosFinais?.();

    atualizarPainelOperacional?.();

    atualizarPontosVantagens();

    renderVantagens();

    salvarVantagens?.();

    salvarTudoST0?.();

}
//========================
// APLICAR EFEITOS
//========================

function aplicarEfeitosVantagens(){

    ST0.efeitos ??= {};

    ST0.efeitos.vantagens = {};

    const destino =
        ST0.efeitos.vantagens;

    ST0.criacao ??= {};
    ST0.criacao.vantagensCompradas ??= {};

    const compradas =
        ST0.criacao.vantagensCompradas;

    const todas =
        getTodasVantagens();

    Object.entries(compradas)
    .forEach(([id,nivel])=>{

        const vantagem =
            todas.find(v=>v.id===id);

        if(!vantagem) return;

        //====================
        // EFEITOS ANTIGOS
        //====================

        if(vantagem.efeitos && !vantagem.efeitos.basico){

            aplicarGrupo(
                vantagem.efeitos,
                destino
            );

            return;

        }

        //====================
        // NOVO SISTEMA
        //====================

        if(nivel>=1 && vantagem.efeitos?.basico){

            aplicarGrupo(
                vantagem.efeitos.basico,
                destino
            );

        }

        if(nivel>=2 && vantagem.efeitos?.avancado){

            aplicarGrupo(
                vantagem.efeitos.avancado,
                destino
            );

        }

    });

    console.log(
        "[ST0] Efeitos vantagens:",
        destino
    );

}
function aplicarGrupo(origem,destino){

    for(const grupo in origem){

        destino[grupo] ??= {};

        for(const efeito in origem[grupo]){

            const valor =
                origem[grupo][efeito];

            if(typeof valor==="number"){

                destino[grupo][efeito] =
                    (destino[grupo][efeito] ?? 0)
                    + valor;

            }else{

                destino[grupo][efeito] = valor;

            }

        }

    }

}
//========================
// ATUALIZAR PONTOS
//========================

function atualizarPontosVantagens(){



    ST0.criacao ??= {};



    const pontos =

        ST0.criacao.vantagens
        ??
        0;



    const topo =

        document.getElementById(
            "pontosVantagensTopo"
        );



    if(topo)
        topo.textContent =
            pontos;




    const painel =

        document.getElementById(
            "pontosVantagens"
        );



    if(painel)
        painel.textContent =
            pontos;



}

//========================
// SINCRONIZAÇÃO UI
//========================

function atualizarPainelVantagens(){


    atualizarPontosVantagens();


}

//========================
// EXPORTAR
//========================

window.comprarVantagem =
    comprarVantagem;


window.aplicarEfeitosVantagens =
    aplicarEfeitosVantagens;


window.atualizarPontosVantagens =
    atualizarPontosVantagens;


window.atualizarPainelVantagens =
    atualizarPainelVantagens;

window.getTodasVantagens =
    getTodasVantagens;

//==================================================
// FIM BLOCO 3
//==================================================
//==================================================
// ST0 • VANTAGENS
// BLOCO 4 • INIT + SAVE + LOAD
//==================================================
function initVantagens(){

    ST0.criacao ??= {};

    if(
        !ST0.criacao.vantagensCompradas ||
        Array.isArray(ST0.criacao.vantagensCompradas)
    ){

        ST0.criacao.vantagensCompradas = {};

    }


    recalcularPontosVantagens();

    aplicarEfeitosVantagens();

    renderVantagens();

}
//========================
// SAVE
//========================
function salvarVantagens(){

    ST0.criacao ??= {};

    ST0.criacao.vantagensCompradas ??= {};

    salvarSistemaST0(

        ST0_SAVE_KEYS.vantagens,

        {

            vantagensCompradas:
                ST0.criacao.vantagensCompradas,

            complicacoes:
                ST0.criacao.complicacoes ?? [],

            totalVantagens:
                ST0.criacao.totalVantagens ?? 0,

            pontosVantagens:
                ST0.criacao.vantagens ?? 0

        }

    );


    console.log(
        "[ST0] Vantagens salvas",
        ST0.criacao.vantagensCompradas
    );

}
//========================
// LOAD
//========================
function carregarVantagens(){

    const save =
        carregarSistemaST0(
            ST0_SAVE_KEYS.vantagens
        );


    if(!save)
        return;


    ST0.criacao ??= {};


  ST0.criacao.vantagensCompradas =
    (
        save.vantagensCompradas &&
        !Array.isArray(save.vantagensCompradas)
    )
    ?
    save.vantagensCompradas
    :
    {};


    ST0.criacao.complicacoes =
        save.complicacoes ?? [];


    ST0.criacao.totalVantagens =
        save.totalVantagens ??
        ST0.criacao.totalVantagens ??
        0;


    ST0.criacao.vantagens =
        save.pontosVantagens ??
        ST0.criacao.vantagens ??
        0;


    aplicarEfeitosVantagens?.();


    console.log(
        "[ST0] Vantagens carregadas",
        ST0.criacao.vantagensCompradas
    );

}
//========================
// SINCRONIZAÇÃO
//========================

function sincronizarVantagensUI(){


    initVantagens();


}

//========================
// COMPATIBILIDADE CORE
//========================

window.initVantagens =
    initVantagens;


window.renderVantagens =
    renderVantagens;


window.comprarVantagem =
    comprarVantagem;


window.trocarVantagemAba =
    trocarVantagemAba;


window.salvarVantagens =
    salvarVantagens;


window.carregarVantagens =
    carregarVantagens;


window.sincronizarVantagensUI =
    sincronizarVantagensUI;



//==================================================
// FIM BLOCO 4
//==================================================
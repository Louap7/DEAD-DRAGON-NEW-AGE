//==================================================
// ST0 • PERÍCIAS
// BLOCO 1 • CONFIGURAÇÃO + BANCO
//==================================================


const CONFIG_PERICIAS = {

    dadoInicial:4,

    limiteDado:12,

    custoNormal:1,

    custoAcimaAtributo:2

};


//==================================================
// DADOS DISPONÍVEIS
//==================================================


const DADOS_PERICIA = [

    4,
    6,
    8,
    10,
    12

];


//==================================================
// ATRIBUTO BASE DAS PERÍCIAS
//==================================================


const ATRIBUTO_PERICIA = {

    // AGILIDADE

    atletismo:
    "agilidade",

    conducao:
    "agilidade",

    furtividade:
    "agilidade",

    pilotagem:
    "agilidade",

    pontaria:
    "agilidade",


    // ESPÍRITO

    intimidacao:
    "espirito",

    lideranca:
    "espirito",

    persuasao:
    "espirito",

    provocar:
    "espirito",


    // FORÇA

    luta:
    "forca",


    // INTELIGÊNCIA

    artilharia:
    "inteligencia",

    ciencia:
    "inteligencia",

    conhecimento:
    "inteligencia",

    eletronica:
    "inteligencia",

    engenharia:
    "inteligencia",

    hacking:
    "inteligencia",

    investigacao:
    "inteligencia",

    manha:
    "inteligencia",

    medicina:
    "inteligencia",

    operacoes:
    "inteligencia",

    percepcao:
    "inteligencia",

    reparos:
    "inteligencia",

    sobrevivencia:
    "inteligencia",

    tecnologia:
    "inteligencia"

};
// ==================================================
// FILTROS DAS PERÍCIAS
// ==================================================
ST0.periciasUI ??= {

    busca:"",
    apenasTreinadas:false,
    ordem:"nivel",
    painelPrioritario:false

};
function alternarFiltroPericias(){

    ST0.periciasUI.apenasTreinadas =
        !ST0.periciasUI.apenasTreinadas;

    const btn =
        document.getElementById("btnFiltroTreinadas");

    if(btn){

        btn.classList.toggle(
            "ativo",
            ST0.periciasUI.apenasTreinadas
        );

        btn.textContent =
            ST0.periciasUI.apenasTreinadas

            ?

            "⭐ Prioritárias"

            :

            "📂 Todas";

    }

    atualizarCardsPericias();

}

//==================================================
// ATUALIZA FILTROS DAS PERÍCIAS
//==================================================

function atualizarFiltroPericias(){

    ST0.periciasUI ??= {};

    const busca =
        document.getElementById("buscarPericia");

    const ordem =
        document.getElementById("ordemPericias");

    ST0.periciasUI.busca =
        busca
            ? busca.value.trim().toLowerCase()
            : "";

    ST0.periciasUI.ordem =
        ordem
            ? ordem.value
            : "atributo";

    renderPericias();

}
//==================================================
// DESCRIÇÃO DAS PERÍCIAS
//==================================================

const DESCRICAO_PERICIAS = {

    artilharia:
    "Artilharia representa o treinamento para operar armas pesadas, plataformas de apoio, morteiros, lançadores e sistemas de fogo indireto. Sempre que um equipamento militar de grande porte exigir cálculos de disparo ou controle especializado, esta perícia será utilizada.",

    atletismo:
    "Atletismo cobre todas as atividades físicas que dependem de força, coordenação e condicionamento. Escalar, correr, nadar, saltar, arremessar objetos e resistir ao esforço físico prolongado utilizam esta perícia.",

    ciencia:
    "Ciência representa conhecimentos científicos avançados, pesquisa, análise laboratorial e aplicação do método científico. Pode ser usada para compreender fenômenos naturais, químicos, físicos ou biológicos.",

    conhecimento:
    "Conhecimento representa cultura geral, formação acadêmica e informações especializadas adquiridas por estudo. É utilizada para recordar fatos históricos, identificar organizações, idiomas, tecnologias ou qualquer informação que um personagem possa ter aprendido anteriormente.",

    conducao:
    "Condução cobre a operação de veículos terrestres civis ou militares, incluindo automóveis, caminhões, motocicletas e blindados leves. Também pode ser utilizada para realizar manobras perigosas durante perseguições.",

    eletronica:
    "Eletrônica representa a capacidade de instalar, modificar, diagnosticar ou reparar circuitos, sensores, dispositivos eletrônicos e sistemas embarcados. Também permite improvisar equipamentos eletrônicos em campo.",

    engenharia:
    "Engenharia cobre projeto, construção, manutenção e análise de estruturas, máquinas e sistemas complexos. Pode ser usada para desmontar equipamentos, construir dispositivos ou identificar falhas estruturais.",

    furtividade:
    "Furtividade representa a habilidade de mover-se sem ser percebido, esconder-se, infiltrar-se em áreas restritas ou evitar vigilância. Sempre que permanecer oculto for importante, esta perícia será utilizada.",

    hacking:
    "Hacking representa invasão de sistemas digitais, quebra de segurança eletrônica, manipulação de redes e exploração de vulnerabilidades. Também pode ser utilizada para recuperar informações ou assumir controle de dispositivos conectados.",

    intimidacao:
    "Intimidação representa a capacidade de impor respeito através de ameaças, postura, violência ou pressão psicológica. É utilizada para forçar cooperação ou enfraquecer a determinação de um alvo.",

    investigacao:
    "Investigação representa a análise cuidadosa de pistas, evidências, cenas de crime e documentos. Sempre que for necessário descobrir informações ocultas através de observação metódica, esta perícia será utilizada.",

    lideranca:
    "Liderança representa a capacidade de coordenar aliados, inspirar confiança e manter a organização de uma equipe durante situações críticas. Também pode ser utilizada para melhorar o desempenho de subordinados.",

    luta:
    "Luta cobre todas as formas de combate corpo a corpo utilizando socos, chutes, agarrões, facas, espadas, bastões e outras armas de contato. Sempre que um ataque corpo a corpo for realizado, esta perícia será utilizada.",

    manha:
    "Manha representa improvisação, pequenos truques, golpes, blefes, jogos de azar, furtos rápidos e soluções criativas para problemas imediatos. Também cobre diversas habilidades práticas adquiridas pela experiência.",

    medicina:
    "Medicina representa conhecimentos médicos, primeiros socorros, cirurgias e tratamento de ferimentos ou doenças. Também pode ser utilizada para diagnosticar condições clínicas ou estabilizar pacientes.",

    operacoes:
    "Operações representa treinamento militar avançado, protocolos de missão, coordenação tática e procedimentos operacionais. Sempre que o conhecimento de doutrinas militares ou ações organizadas for necessário, esta perícia será utilizada.",

    percepcao:
    "Percepção representa a capacidade de notar detalhes, identificar movimentos, ouvir sons suspeitos, encontrar armadilhas ou perceber ameaças antes que elas se revelem. Também é utilizada para detectar emboscadas, rastros ou objetos ocultos.",

    persuasao:
    "Persuasão representa negociação, diplomacia, convencimento e interação social positiva. É utilizada sempre que um personagem tentar influenciar outra pessoa através do diálogo e da argumentação.",

    pilotagem:
    "Pilotagem cobre a operação de aeronaves, drones, helicópteros, espaçonaves e outros veículos aéreos ou avançados. Também permite executar manobras arriscadas durante combates ou perseguições.",

    pontaria:
    "Pontaria representa todas as tentativas de atingir um alvo utilizando armas de combate à distância, como pistolas, rifles, espingardas, arcos ou armas energéticas. Armas arremessadas normalmente utilizam Atletismo.",

    provocar:
    "Provocar representa a habilidade de irritar, distrair ou desestabilizar emocionalmente um alvo através de insultos, sarcasmo ou manipulação psicológica, reduzindo sua concentração.",

    reparos:
    "Reparos representa a capacidade de consertar equipamentos danificados, restaurar máquinas, realizar manutenção de campo ou improvisar soluções temporárias para dispositivos quebrados.",

    sobrevivencia:
    "Sobrevivência cobre navegação em ambientes hostis, orientação, rastreamento, obtenção de alimento e água, montagem de abrigos e adaptação a condições extremas. Também pode ser utilizada para seguir ou ocultar rastros.",

    tecnologia:
    "Tecnologia representa o conhecimento e utilização de equipamentos tecnológicos modernos, interfaces digitais, inteligência artificial, sistemas informatizados e dispositivos avançados."

};


//==================================================
// BANCO BASE
//==================================================

const PERICIAS_BASE={

    // AGILIDADE

    atletismo:4,
    conducao:4,
    furtividade:4,
    pilotagem:4,
    pontaria:4,

    // ESPÍRITO

    intimidacao:4,
    lideranca:4,
    persuasao:4,
    provocar:4,

    // FORÇA

    luta:4,

    // INTELIGÊNCIA

    artilharia:4,
    ciencia:4,
    conhecimento:4,
    eletronica:4,
    engenharia:4,
    hacking:4,
    investigacao:4,
    manha:4,
    medicina:4,
    operacoes:4,
    percepcao:4,
    reparos:4,
    sobrevivencia:4,
    tecnologia:4

};



//==================================================
// GARANTIR BANCO
//==================================================


function garantirPericias(){


    ST0.pericias ??= {};



    Object.keys(PERICIAS_BASE)
    .forEach(nome=>{


        if(
            ST0.pericias[nome] === undefined
        ){

            ST0.pericias[nome] =
            PERICIAS_BASE[nome];

        }


    });



    return ST0.pericias;

}

function recalcularPontosPericia(){

    iniciarPericias();

    atualizarPainelPericias?.();

    atualizarBarraPericias?.();

}
window.recalcularPontosPericia =
recalcularPontosPericia;
//==================================================
// INICIALIZAÇÃO
//==================================================
function iniciarPericias(){

    ST0.pericias ??= {};
    ST0.criacao ??= {};

    const dados =
        getDadosPatente(
            ST0.agente?.patente
        );


    // total permitido pela patente

    ST0.criacao.totalPericias =
        dados.pericias;


    garantirPericias();


    // recalcula sempre

    const gasto =
        calcularGastoPericias();


    ST0.criacao.pontosPericia =
        dados.pericias - gasto;


    console.log(
        "[ST0] Perícias recalculadas",
        {
            patente:
            ST0.agente?.patente,

            total:
            dados.pericias,

            gasto,

            disponivel:
            ST0.criacao.pontosPericia
        }
    );

}
//==================================================
// EXPORT GLOBAL
//==================================================


window.CONFIG_PERICIAS =
CONFIG_PERICIAS;


window.DADOS_PERICIA =
DADOS_PERICIA;


window.ATRIBUTO_PERICIA =
ATRIBUTO_PERICIA;


window.DESCRICAO_PERICIAS =
DESCRICAO_PERICIAS;


window.PERICIAS_BASE =
PERICIAS_BASE;


window.garantirPericias =
garantirPericias;


window.iniciarPericias =
iniciarPericias;


//==================================================
// FIM BLOCO 1
//==================================================
//==================================================
// ST0 • PERÍCIAS
// BLOCO 2 • EVOLUÇÃO + CUSTOS
//==================================================


//==================================================
// COMPARAR COM ATRIBUTO
//==================================================


function compararPericiaComAtributo(
    pericia,
    atributo
){

    return pericia <= atributo;

}



//==================================================
// CALCULAR CUSTO DO PRÓXIMO NÍVEL
//==================================================


function calcularCustoPericia(
    nome,
    direcao = 1
){


    const atual =

        ST0.pericias?.[nome]
        ??
        CONFIG_PERICIAS.dadoInicial;



    const atributo =

        ATRIBUTO_PERICIA[nome]
        ??
        "agilidade";



    const valorAtributo =

        obterNivelAtributo(atributo);



    const indiceAtual =

        DADOS_PERICIA.indexOf(
            atual
        );



    const novoIndice =

        indiceAtual + direcao;



    if(
        novoIndice < 0 ||
        novoIndice >= DADOS_PERICIA.length
    ){

        return null;

    }



    const novoValor =

        DADOS_PERICIA[novoIndice];



    return {


        valor:

        novoValor,



        custo:

        novoValor > valorAtributo

        ?

        CONFIG_PERICIAS.custoAcimaAtributo

        :

        CONFIG_PERICIAS.custoNormal


    };


}



//==================================================
// ALTERAR PERÍCIA
//==================================================

function alterarPericia(
    nome,
    direcao
){

    iniciarPericias();

    const atual=

        ST0.pericias[nome]

        ??

        CONFIG_PERICIAS.dadoInicial;

    const minimo=

        CONFIG_PERICIAS.dadoInicial;

    let indice=

        DADOS_PERICIA.indexOf(atual);

    if(indice<0)
        indice=0;

    const novoIndice=
        indice+direcao;

    if(
        novoIndice<0
        ||
        novoIndice>=DADOS_PERICIA.length
    )
        return;

    const novoValor=

        DADOS_PERICIA[novoIndice];

    //==================================
    // LIMITE MÍNIMO
    //==================================

    if(novoValor<minimo)
        return;

    // já está em D12 com o bônus: não gasta pontos
    if(direcao>0 && obterNivelPericia(nome)>=12)
        return;

    if(direcao<0){

        const motivo=
            motivoBloqueioReducao("pericias",nome,novoValor);

        if(motivo){
            mostrarAlerta?.("NÃO É POSSÍVEL REDUZIR",motivo);
            return;
        }

    }

    const atributo=

        ATRIBUTO_PERICIA[nome]

        ??

        "agilidade";

    const valorAtributo=

        obterNivelAtributo(atributo);

    const custoNovo=

        novoValor>valorAtributo

        ?

        CONFIG_PERICIAS.custoAcimaAtributo

        :

        CONFIG_PERICIAS.custoNormal;

    const custoAtual=

        atual>valorAtributo

        ?

        CONFIG_PERICIAS.custoAcimaAtributo

        :

        CONFIG_PERICIAS.custoNormal;

    ST0.criacao ??= {};

    ST0.criacao.pontosPericia ??= 0;

    //==================================
    // SUBIR
    //==================================

    if(direcao>0){

        if(ST0.criacao.pontosPericia<custoNovo){

            console.log("[ST0] Pontos insuficientes");

            return;

        }

        ST0.criacao.pontosPericia-=custoNovo;

    }

    //==================================
    // DESCER
    //==================================

    else if(direcao<0){

        ST0.criacao.pontosPericia+=custoAtual;

    }

    ST0.pericias[nome]=novoValor;

    console.log(
        "[ST0] Perícia alterada:",
        nome,
        "D"+novoValor
    );

    //==================================
    // ATUALIZAÇÃO
    //==================================

    atualizarInterfacePericias();

    atualizarEstado?.();

    salvarPericias?.();

}


//==================================================
// ATUALIZAR CUSTOS DOS CARDS
//==================================================


function atualizarCustosPericias(){



    Object.keys(
        ATRIBUTO_PERICIA
    )
    .forEach(nome=>{



        const elemento =

            document.getElementById(
                "custo-" + nome
            );



        if(!elemento)
            return;



        const proximo =

            calcularCustoPericia(
                nome,
                1
            );



        if(!proximo){


            elemento.textContent =
            "MÁXIMO";


            return;

        }



        elemento.textContent =

            "Próximo: " +
            proximo.custo +
            " PT";



        elemento.classList.remove(

            "alto",

            "bloqueado"

        );



        if(
            proximo.custo === 2
        ){

            elemento.classList.add(
                "alto"
            );

        }



        if(

            ST0.criacao.pontosPericia
            <
            proximo.custo

        ){

            elemento.classList.add(
                "bloqueado"
            );

        }



    });


}



//==================================================
// BARRA DE RECURSOS
//==================================================

function atualizarBarraPericias(){

    const total =
        ST0.criacao.totalPericias ?? 0;

    const atual =
        ST0.criacao.pontosPericia ?? 0;

    const porcentagem =
        total > 0
        ? (atual / total) * 100
        : 0;

    const barra =
        document.getElementById("barraPericiaFill");

    if(barra){

        barra.style.width =
            porcentagem + "%";

    }

}

//==================================================
// EXPORT
//==================================================


window.compararPericiaComAtributo =
compararPericiaComAtributo;


window.calcularCustoPericia =
calcularCustoPericia;


window.alterarPericia =
alterarPericia;


window.atualizarCustosPericias =
atualizarCustosPericias;


window.atualizarBarraPericias =
atualizarBarraPericias;



//==================================================
// FIM BLOCO 2
//==================================================
//==================================================
// ST0 • PERÍCIAS
// BLOCO 3 • RENDER + CARDS + INTERFACE
//==================================================
function renderPainelPrioritario(){

    const grupo =
        document.getElementById(
            "grupo-prioritarias"
        );

    const lista =
        document.getElementById(
            "lista-prioritarias"
        );

    if(!grupo || !lista)
        return;

    //==================================
    // PAINEL DESLIGADO
    //==================================

    if(!ST0.periciasUI?.painelPrioritario){

        grupo.style.display = "none";

        lista.replaceChildren();

        return;

    }

    grupo.style.display = "";

    lista.replaceChildren();

    //==================================
    // BUSCA
    //==================================

    const busca =

        ST0.periciasUI?.busca
        ?.trim()
        ?.toLowerCase()

        ?? "";

    //==================================
    // LISTA
    //==================================

    Object.keys(ATRIBUTO_PERICIA)

    .filter(periciaPrioritaria)

    .filter(nome=>

        !busca ||

        formatarNomePericia(nome)
        .toLowerCase()
        .includes(busca)

    )

    .sort((a,b)=>

        prioridadePericia(b)
        -
        prioridadePericia(a)

    )

    // Exibe apenas as principais
    .slice(0,8)

    .forEach(nome=>{

        lista.appendChild(

            criarCardPericia(nome)

        );

    });

}

//==================================================
// PRIORIDADE DA PERÍCIA
//==================================================

function prioridadePericia(nome){

    const base=

        ST0.pericias?.[nome]

        ??

        4;

    const bonus=

        obterBonus(

            "pericias",

            nome

        );

    let prioridade=0;

    // Investimento do jogador
    prioridade+=base*100;

    // Bônus recebidos
    prioridade+=bonus*25;

    // Nível final mostrado
    prioridade+=obterNivelPericia(nome);

    return prioridade;

}

//==================================================
// PERÍCIA PRIORITÁRIA
//==================================================

function periciaPrioritaria(nome){

    const base=

        ST0.pericias?.[nome]

        ??

        4;

    const bonus=

        obterBonus(

            "pericias",

            nome

        );

    return (

        base>4

        ||

        bonus>0

    );

}
//==================================================
// RENDER PRINCIPAL
//==================================================
function renderPericias(){

    console.log("[ST0] RENDER PERICIAS");

    //==================================
    // RECALCULA CONFORME A PATENTE
    //==================================

    recalcularPontosPericia?.();

    //==================================
    // RENDER DOS GRUPOS
    //==================================

    const grupos={

        agilidade:"lista-agilidade",
        espirito:"lista-espirito",
        forca:"lista-forca",
        inteligencia:"lista-inteligencia",
        vigor:"lista-vigor"

    };

    Object.entries(grupos)
    .forEach(([atributo,id])=>{

        const container=
            document.getElementById(id);

        if(!container)
            return;

        container.replaceChildren();

        let lista=

            Object.entries(ATRIBUTO_PERICIA)
            .filter(([,base])=>

                base===atributo

            );

        //==================================
        // PESQUISA
        //==================================

        if(ST0.periciasUI?.busca){

            lista=

                lista.filter(([nome])=>

                    formatarNomePericia(nome)
                    .toLowerCase()
                    .includes(
                        ST0.periciasUI.busca
                    )

                );

        }

        //==================================
        // ORDENAÇÃO
        //==================================

        switch(ST0.periciasUI?.ordem){

            case "nivel":

                lista.sort((a,b)=>

                    obterNivelPericia(b[0])

                    -

                    obterNivelPericia(a[0])

                );

            break;

            case "nome":

                lista.sort((a,b)=>

                    formatarNomePericia(a[0])

                    .localeCompare(

                        formatarNomePericia(b[0])

                    )

                );

            break;

        }

        //==================================
        // CARDS
        //==================================

        lista.forEach(([nome])=>{

            container.appendChild(

                criarCardPericia(nome)

            );

        });

        //==================================
        // ATRIBUTO
        //==================================

        const tag=

            document.getElementById(

                "atributo-"+atributo

            );

        if(tag){

            tag.textContent=

                "D"+

                obterNivelAtributo(atributo);

        }

    });

    //==================================
    // PAINEL PRIORITÁRIO
    //==================================

    renderPainelPrioritario?.();

    //==================================
    // INTERFACE
    //==================================

    atualizarPainelPericias();
    atualizarBarraPericias();

}

//==================================================
// CRIAR CARD
//==================================================

function criarCardPericia(nome){

    const card=
        document.createElement("article");

    card.className=
        "card-pericia";

    const valorBase=

        ST0.pericias?.[nome]

        ??

        4;

    const valor=

        obterNivelPericia(nome);

    const bonus=

        obterBonusTextoPericia(nome);

    const minimo=

        CONFIG_PERICIAS.dadoInicial;

    const podeDiminuir=

        valorBase>minimo;

    const atributo=

        ATRIBUTO_PERICIA[nome]

        ??

        "agilidade";

    const proximo=

        calcularCustoPericia(

            nome,

            1

        );

    const custo=

        proximo?.custo

        ??

        0;

    const pontos=

        ST0.criacao?.pontosPericia

        ??

        0;

    const bloqueado=

        pontos<custo

        ||

        valor>=12;

    card.innerHTML=`

    <div class="cabecalho-pericia">

        <h4>

            ${formatarNomePericia(nome)}

        </h4>

        <span class="tag-pericia">

            ${atributo.toUpperCase()}

        </span>

    </div>

    <p class="descricao-pericia">

        ${

            DESCRICAO_PERICIAS[nome]

            ??

            "Competência operacional."

        }

    </p>

    <div class="nivel-operacional">

        <span>NÍVEL</span>

        <strong id="nivel-pericia-${nome}">

            D${valor}

        </strong>

        <small id="bonus-${nome}">

            BÔNUS: ${bonus}

        </small>

    </div>

    <div class="controle-pericia">

        <button

            ${!podeDiminuir?"disabled":""}

            onclick="alterarPericia('${nome}',-1)">

            −

        </button>

        <div

            class="dado-pericia"

            id="valor-pericia-${nome}">

            D${valor}

        </div>

        <button

            ${bloqueado?"disabled":""}

            onclick="alterarPericia('${nome}',1)">

            +

        </button>

    </div>

    <div

        class="custo-pericia"

        id="custo-${nome}">

        ${

            proximo

            ?

            "Próximo: "+custo+" PT"

            :

            "MÁXIMO"

        }

    </div>

    ${

        bloqueado && valor<12

        ?

        `<div class="aviso-pericia">

            Necessário: ${custo} PT

        </div>`

        :

        ""

    }

    `;

    return card;

}
//==================================================
// FORMATAR NOME
//==================================================
function formatarNomePericia(nome){

    if(!nome)
        return "";


    const nomes = {

        atirar:"Atirar",
        furtividade:"Furtividade",
        percepcao:"Percepção",
        sobrevivencia:"Sobrevivência",
        medicina:"Medicina",
        tecnologia:"Tecnologia",
        investigacao:"Investigação",
        atletismo:"Atletismo",
        pilotagem:"Pilotagem",
        persuasao:"Persuasão",
        intimidacao:"Intimidação",
        engenharia:"Engenharia",
        ciencias:"Ciências",
        historia:"História",
        rastrear:"Rastrear"

    };


    if(nomes[nome])
        return nomes[nome];


    return nome

        .replaceAll(
            "_",
            " "
        )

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


//==================================================
// PAINEL DAS PERÍCIAS
//==================================================

function atualizarPainelPericias(){

    ST0.criacao ??= {};

    const pontos=

        ST0.criacao.pontosPericia ?? 0;

    const total=

        ST0.criacao.totalPericias ?? 0;

    const elPontos=

        document.getElementById("pontosPericia");

    if(elPontos)
        elPontos.textContent=pontos;

    const barraTexto=

        document.getElementById("pontosPericiaBar");

    if(barraTexto)
        barraTexto.textContent=pontos;

    const barra=

        document.getElementById("barraPericiaFill");

    if(barra){

        barra.style.width=

            (

                total>0

                ? (pontos/total)*100

                : 0

            )+"%";

    }

}

//==================================================
// CARDS DAS PERÍCIAS
//==================================================

function atualizarCardsPericias(){

    atualizarFiltroPericias();

    Object.keys(

        ATRIBUTO_PERICIA

    )

    .forEach(nome=>{

        const valor=

            obterNivelPericia(nome);

        const nivel=

            document.getElementById(
                "nivel-pericia-"+nome
            );

        if(nivel)
            nivel.textContent="D"+valor;

        const dado=

            document.getElementById(
                "valor-pericia-"+nome
            );

        if(dado)
            dado.textContent="D"+valor;

        const bonus=

            document.getElementById(
                "bonus-"+nome
            );

        if(bonus)
            bonus.textContent=

                "BÔNUS: "+obterBonusTextoPericia(nome);

    });

}

//==================================================
// ATUALIZAÇÃO COMPLETA
//==================================================

function atualizarInterfacePericias(){

    atualizarPainelPericias();

    atualizarCardsPericias();

    atualizarCustosPericias();

    atualizarBarraPericias();

}

//==================================================
// EXPORT
//==================================================


window.renderPericias =
renderPericias;


window.criarCardPericia =
criarCardPericia;


window.formatarNomePericia =
formatarNomePericia;


window.atualizarPainelPericias =
atualizarPainelPericias;


window.atualizarCardsPericias =
atualizarCardsPericias;


window.atualizarInterfacePericias =
atualizarInterfacePericias;



//==================================================
// FIM BLOCO 3
//==================================================
//==================================================
// ST0 • PERÍCIAS
// BLOCO 4 • SAVE + LOAD + BÔNUS + SINCRONIZAÇÃO
//==================================================



//==================================================
// BÔNUS SWADE
//==================================================

//==================================================
// BÔNUS DO DADO DA PERÍCIA
//==================================================

function calcularBonusPericia(dado){

    const tabela={

        4:-1,
        6:0,
        8:1,
        10:2,
        12:3

    };

    return tabela[dado] ?? 0;

}

//==================================================
// NÍVEL MÍNIMO DA PERÍCIA
//==================================================

function obterNivelMinimoPericia(nome){

    return Math.min(

        12,

        4+

        obterBonus(

            "pericias",

            nome

        )*2

    );

}

//==================================================
// NÍVEL MÍNIMO DO ATRIBUTO
//==================================================

function obterNivelMinimoAtributo(nome){

    return Math.min(

        12,

        4+

        obterBonus(

            "atributos",

            nome

        )*2

    );

}

//==================================================
// BÔNUS DA FUNÇÃO
//==================================================

//==================================================
// BÔNUS DE UMA FONTE
//==================================================

function obterBonusFonte(fonte,categoria,chave){

    return (

        ST0.efeitos
        ?.[fonte]
        ?.[categoria]
        ?.[chave]

        ||

        0

    );

}



//==================================================
// BÔNUS FINAL
//==================================================

function obterBonus(categoria,chave){

    return (

        ST0.efeitos
        ?.final
        ?.[categoria]
        ?.[chave]

        ||

        0

    );

}

//==================================================
// ATUALIZA PAINEL DAS PERÍCIAS
//==================================================

function atualizarBonusPericias(){

    Object.keys(
        ATRIBUTO_PERICIA
    )
    .forEach(nome=>{

        const elemento=
            document.getElementById(
                "bonus-"+nome
            );

        if(!elemento)
            return;

        elemento.textContent=
            "BÔNUS: "+obterBonusTextoPericia(nome);

    });

}

//==================================================
// NÍVEL DO ATRIBUTO
//==================================================

function obterNivelAtributo(nome){

    const base=

        ST0.atributos?.[nome]

        ??

        4;

    return Math.min(

        12,

        base+

        obterBonus(

            "atributos",

            nome

        )*2

    );

}

//==================================================
// NÍVEL DA PERÍCIA
//==================================================

function obterNivelPericia(nome){

    const base=

        ST0.pericias?.[nome]

        ??

        4;

    return Math.min(

        12,

        base+

        obterBonus(

            "pericias",

            nome

        )*2

    );

}

//==================================================
// TEXTO DO BÔNUS DO ATRIBUTO
//==================================================

function obterBonusTextoAtributo(nome){

    const bonus=

        calcularBonusAtributo(

            obterNivelAtributo(nome)

        );

    return bonus>=0

        ? "+"+bonus

        : bonus;

}

//==================================================
// TEXTO DO BÔNUS DA PERÍCIA
//==================================================

function obterBonusTextoPericia(nome){

    const bonus=

        calcularBonusPericia(

            obterNivelPericia(nome)

        );

    return bonus>=0

        ? "+"+bonus

        : bonus;

}

//==================================================
// PAINEL PRIORITÁRIO
//==================================================

function alternarPainelPrioritario(){

    ST0.periciasUI ??= {};

    ST0.periciasUI.painelPrioritario=

        !ST0.periciasUI.painelPrioritario;

    const btn=

        document.getElementById(
            "btnFiltroTreinadas"
        );

    if(btn){

        btn.classList.toggle(

            "ativo",

            ST0.periciasUI.painelPrioritario

        );

        btn.textContent=

            ST0.periciasUI.painelPrioritario

            ?

            "⭐ Ocultar Prioritárias"

            :

            "⭐ Mostrar Prioritárias";

    }

    renderPericias();

}
//==================================================
// SALVAR
//==================================================


function salvarPericias(){


    ST0.pericias ??= {};

    ST0.criacao ??= {};



    if(
        typeof salvarSistemaST0 !== "function"
    ){


        console.warn(
            "[ST0] Sistema de save indisponível."
        );


        return false;


    }




    salvarSistemaST0(

        ST0_SAVE_KEYS.pericias,

        {


            pericias:

            ST0.pericias,



            pontos:

            ST0.criacao.pontosPericia


        }


    );



    console.log(
        "[ST0] Perícias salvas."
    );



    return true;


}




//==================================================
// CARREGAR
//==================================================


function carregarPericias(){


    ST0.pericias ??= {};

    ST0.criacao ??= {};



    if(
        typeof carregarSistemaST0 !== "function"
    ){


        iniciarPericias();


        return false;


    }




    const save =

        carregarSistemaST0(
            ST0_SAVE_KEYS.pericias
        );



    if(!save){


        iniciarPericias();


        return false;


    }




    ST0.pericias = {


        ...ST0.pericias,


        ...(save.pericias ?? save)


    };





    if(
        typeof save.pontos === "number"
    ){


        ST0.criacao.pontosPericia =

            save.pontos;


    }



    iniciarPericias();



    return true;


}




//==================================================
// SINCRONIZA QUANDO ATRIBUTOS MUDAM
//==================================================


function sincronizarCustosPericias(){


    atualizarCustosPericias();



    document
    .querySelectorAll(
        ".card-pericia"
    )
    .forEach(card=>{


        const titulo =

            card
            .querySelector("h4")
            ?.textContent
            .trim();



        if(!titulo)
            return;



        const nome =

            Object.keys(
                ATRIBUTO_PERICIA
            )
            .find(

                p =>

                formatarNomePericia(p)
                ===
                titulo

            );



        if(!nome)
            return;



        const botao =

            card.querySelectorAll(
                "button"
            )[1];



        const proximo =

            calcularCustoPericia(
                nome,
                1
            );



        if(
            botao &&
            proximo
        ){


            botao.disabled =

            ST0.criacao.pontosPericia
            <
            proximo.custo;


        }



    });



}



//==================================================
// ATUALIZAÇÃO FINAL DA ABA
//==================================================


function atualizarInterfaceCompletaPericias(){

    atualizarInterfacePericias();

}



//==================================================
// PATCH ATRIBUTOS
//==================================================


const salvarAtributosOriginal =

window.salvarAtributos;



window.salvarAtributos =

function(){


    sincronizarCustosPericias();



    if(
        salvarAtributosOriginal
    ){


        salvarAtributosOriginal();


    }


};




//==================================================
// EXPORT
//==================================================


window.calcularBonusPericia =
calcularBonusPericia;


window.obterBonusTextoPericia =
obterBonusTextoPericia;


window.atualizarBonusPericias =
atualizarBonusPericias;


window.salvarPericias =
salvarPericias;


window.carregarPericias =
carregarPericias;


window.sincronizarCustosPericias =
sincronizarCustosPericias;


window.atualizarInterfaceCompletaPericias =
atualizarInterfaceCompletaPericias;



//==================================================
// FIM BLOCO 4
//==================================================
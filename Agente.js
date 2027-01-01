//==================================================
// ST0 • AGENTE
//==================================================

window.ST0 ??= {};


const AGENTE_PADRAO={

    nome:"",
    codinome:"",
    patente:"novato",
    setor:"",
    funcao:"",
    especializacao:"",
    origem:"",
    arquetipo:"",
    observacoes:"",
    anotacoes:"",
    foto:"",

    manifestacaoEco:false,
    tentativaManifestacao:false

};
//==================================================
// ESTADO INICIAL
//==================================================

ST0.agente ??=

    structuredClone(
        AGENTE_PADRAO
    );

ST0.agente.fotoZoom ??= 1;
ST0.agente.fotoX ??= 0;
ST0.agente.fotoY ??= 0;
//==================================================
// GARANTIR DADOS
//==================================================

function garantirAgente(){

    ST0.agente ??= {};

    Object.keys(AGENTE_PADRAO)
    .forEach(chave=>{

        ST0.agente[chave] ??=

            AGENTE_PADRAO[chave];
ST0.agente.manifestacaoEco ??= false;
    });
ST0.agente.fotoZoom ??= 1;
ST0.agente.fotoX ??= 0;
ST0.agente.fotoY ??= 0;
}
//==================================================
// SALVAR
//==================================================

//==================================================
// SALVAR
//==================================================

function salvarAgente(){

    garantirAgente();

    localStorage.setItem(

        "ST0_AGENTE",

        JSON.stringify(
            ST0.agente
        )

    );

}

//==================================================
// CARREGAR
//==================================================

// Reconstrói dados de identidade que ficaram vazios
function repararIdentidade(){

    const esp=
        ESPECIALIZACOES?.[
            ST0.agente.especializacao
        ];

    if(!esp)
        return;

    // a especialização indica qual era a função
    if(!ST0.agente.funcao)
        ST0.agente.funcao=esp.funcao;

}

function carregarAgente(){

    garantirAgente();

    const dados=

        localStorage.getItem(
            "ST0_AGENTE"
        );

    if(!dados)
        return;

    try{

        Object.assign(

            ST0.agente,

            JSON.parse(dados)

        );

    }
    catch(e){

        console.error(

            "[ST0] Erro carregando agente",

            e

        );

        return;

    }

    garantirAgente();

    //==================================
    // REAPLICA TODOS OS EFEITOS
    //==================================

    repararIdentidade();

    atualizarAgenteOperacional?.();

    console.log(

        "[ST0] AGENTE CARREGADO:",

        ST0.agente

    );

}


window.garantirAgente=
garantirAgente;


window.salvarAgente=
salvarAgente;


window.carregarAgente=
carregarAgente;
//==================================================
// ST0 • CAMPOS AGENTE
//==================================================

function carregarCamposAgente(){

    garantirAgente();

    // recalcula e normaliza antes de mostrar
    atualizarAgenteOperacional?.();

    const campos={

        nomeAgente:"nome",
        codinomeAgente:"codinome",

        funcao:"funcao",
        origem:"origem",
        setor:"setor"

    };

    for(const id in campos){

        const campo=
            document.getElementById(id);

        if(!campo)
            continue;

        campo.value=
            ST0.agente[campos[id]] || "";

    }

    // Primeiro cria as opções
    preencherEspecializacoes?.(
        ST0.agente.funcao
    );

    // Depois define o valor salvo
    const subfuncao=
        document.getElementById("subfuncao");

    if(subfuncao){

        subfuncao.value=
            ST0.agente.especializacao || "";

    }


}

//==================================================
// ATUALIZAR ST0 PELOS CAMPOS
//==================================================
function atualizarAgente(){

    garantirAgente();

    const origemAnterior =
        ST0.agente.origem;

    const funcaoAnterior =
        ST0.agente.funcao;

    const campos={

        nomeAgente:"nome",

        codinomeAgente:"codinome",

        funcao:"funcao",

        subfuncao:"especializacao",

        origem:"origem",

        setor:"setor"

    };

    for(const id in campos){

        const campo =
            document.getElementById(id);

        if(!campo)
            continue;

        //==================================
        // TRAVA DA IDENTIDADE DO AGENTE
        //==================================

        if(
            criacaoConfirmada?.() &&
            (
                id==="funcao" ||
                id==="origem" ||
                id==="subfuncao"
            )
        ){
            campo.value =
                ST0.agente[
                    campos[id]
                ];

            continue;
        }

        ST0.agente[
            campos[id]
        ] = campo.value;

    }

    //==================================
    // ESPECIALIZAÇÕES DA FUNÇÃO
    //==================================

    if(funcaoAnterior !== ST0.agente.funcao){

        preencherEspecializacoes(
            ST0.agente.funcao
        );

        ST0.agente.especializacao =
            document.getElementById("subfuncao")?.value
            ?? "";

    }

    //==================================
    // PRIMEIRA MANIFESTAÇÃO DO ECO
    //==================================

   

    salvarAgente();

    atualizarAgenteOperacional();

    atualizarPainelAgente?.();

    console.log(
        "Especialização:",
        ST0.agente.especializacao
    );

}

//==================================================
// INICIAR CAMPOS
//==================================================
//==================================================
// INICIAR CAMPOS
//==================================================

function iniciarCamposAgente(){

    const campos=[

        "nomeAgente",
        "codinomeAgente",
        "funcao",
        "subfuncao",
        "origem",
        "setor"

    ];

    campos.forEach(id=>{

        const campo=
            document.getElementById(id);

        if(!campo)
            return;

        campo.removeEventListener(
            "input",
            atualizarAgente
        );

        campo.removeEventListener(
            "change",
            atualizarAgente
        );

        campo.addEventListener(
            "input",
            atualizarAgente
        );

        campo.addEventListener(
            "change",
            atualizarAgente
        );

    });

    //==================================
    // SINCRONIZA A INTERFACE
    //==================================

    // só exibe: ler os campos aqui poderia apagar o que está salvo
    atualizarAgenteOperacional?.();
    atualizarPainelAgente?.();

}



window.carregarCamposAgente=
carregarCamposAgente;


window.atualizarAgente=
atualizarAgente;


window.iniciarCamposAgente=
iniciarCamposAgente;
//==================================================
// ST0 • PAINEL IDENTIDADE
//==================================================

//==================================================
// PAINEL DO AGENTE
//==================================================
function atualizarPainelAgente(){

    garantirAgente();


    const nome =
        document.getElementById(
            "nomePainel"
        );


    const codigo =
        document.getElementById(
            "codigoPainel"
        );


    const funcao =
        document.getElementById(
            "funcaoPainel"
        );


    const origem =
        document.getElementById(
            "origemPainel"
        );


    const setor =
        document.getElementById(
            "setorPainel"
        );


    const insignia =
        document.getElementById(
            "insigniaAfiliacao"
        );


    const banner =
        document.querySelector(
            ".header-banner"
        );



    const dadosFuncao =

        BONUS_FUNCAO?.[
            ST0.agente.funcao
        ];



    const dadosOrigem =

        ORIGENS?.[
            ST0.agente.origem
        ];



    const dadosEspecializacao =

        ESPECIALIZACOES?.[
            ST0.agente.especializacao
        ];



    if(nome){

        nome.textContent =

            ST0.agente.nome

            ||

            "AGENTE NÃO REGISTRADO";

    }



    if(codigo){

        codigo.textContent =

            ST0.agente.codinome

            ?

            "ST0-" +

            ST0.agente.codinome
            .toUpperCase()

            :

            "ST0-0001";

    }



    if(funcao){

        funcao.textContent =

            dadosEspecializacao

            ?

            `${dadosFuncao?.nome ?? "SEM FUNÇÃO"} • ${dadosEspecializacao.nome}`

            :

            dadosFuncao?.nome

            ||

            "SEM FUNÇÃO";

    }



    if(origem){

        origem.textContent =

            dadosOrigem?.nome

            ||

            "SEM ORIGEM";

    }



    if(setor){

        setor.textContent =

            ST0.agente.setor

            ||

            "SEM SETOR";

    }


/*==================================================
IDENTIDADE VISUAL DO SETOR
==================================================*/

const numeroSetor =

    ST0.agente.setor

    ||

    "1";



if(insignia){

    carregarImagemSetor(

        insignia,

        `./img/setores/setor${numeroSetor}/insignia`

    );


    insignia.alt =

        `Insígnia Setor ${numeroSetor}`;

}



if(banner){

    carregarImagemSetor(

        banner,

        `./img/setores/setor${numeroSetor}/banner`

    );


    banner.alt =

        `Banner Setor ${numeroSetor}`;

}

}

function carregarImagemSetor(elemento, caminhoBase){

    if(!elemento) return;


    const formatos = [

        ".png",

        ".jpg",

        ".jpeg",

        ".webp",

        ".gif"

    ];


    let indice = 0;


    function testarImagem(){

        if(indice >= formatos.length){

            return;

        }


        const imagem = new Image();


        imagem.onload = function(){

            elemento.src =

                caminhoBase +

                formatos[indice];

        };


        imagem.onerror = function(){

            indice++;

            testarImagem();

        };


        imagem.src =

            caminhoBase +

            formatos[indice];

    }


    testarImagem();

}
//==================================================
// ATUALIZAR INTERFACE COMPLETA
//==================================================

function atualizarInterfaceAgente(){

    carregarCamposAgente();

    atualizarPainelAgente();


}



//==================================================
// EXPORT
//==================================================

window.atualizarPainelAgente =
    atualizarPainelAgente;


window.atualizarInterfaceAgente =
    atualizarInterfaceAgente;
    //==================================================
// ST0 • FOTO DO AGENTE
//==================================================

//==================================================
// FOTO DO AGENTE
//==================================================

let editandoFoto=false;
let editorFotoInicializado=false;

//==================================================
// ADICIONAR FOTO
//==================================================

function adicionarFoto(){

    document
    .getElementById("input-foto")
    ?.click();

}

//==================================================
// EDITAR FOTO
//==================================================

function editarFoto(){

    console.log("1 - entrou");

    garantirAgente();

    console.log("2 - agente ok");

    console.log("Foto:",ST0.agente.foto);

    if(!ST0.agente.foto){

        console.log("3 - sem foto");

        mostrarToastST0?.(
            "Adicione uma foto primeiro."
        );

        return;

    }

    console.log("4 - possui foto");

    editandoFoto=!editandoFoto;

    console.log("5 -",editandoFoto);

    const box=
        document.querySelector(".foto-box");

    console.log("6 -",box);

    box?.classList.toggle(
        "editando",
        editandoFoto
    );

    console.log("7 - classe aplicada");

}   

//==================================================
// CARREGAR FOTO
//==================================================

function carregarArquivoFoto(event){

    garantirAgente();

    const arquivo=
        event.target.files?.[0];

    if(!arquivo)
        return;

    const leitor=
        new FileReader();

    leitor.onload=e=>{

        ST0.agente.foto=
            e.target.result;

        ST0.agente.fotoZoom=1;

        ST0.agente.fotoX=0;

        ST0.agente.fotoY=0;

        salvarAgente?.();

        atualizarFotoAgente();

        mostrarToastST0?.(
            "Foto atualizada."
        );

    };

    leitor.readAsDataURL(
        arquivo
    );

}

//==================================================
// ATUALIZAR FOTO
//==================================================

function atualizarFotoAgente(){

    garantirAgente();

    const img=
        document.getElementById(
            "foto-agente"
        );

    const vazio=
        document.getElementById(
            "semFoto"
        );

    if(!img)
        return;

    if(ST0.agente.foto){

        img.src=
            ST0.agente.foto;

        img.style.display=
            "block";

        vazio?.style &&
        (vazio.style.display="none");

        atualizarFotoTransform();
if(!editorFotoInicializado){

    iniciarEditorFoto();

}
    }else{

        img.removeAttribute("src");

        img.style.display=
            "none";

        vazio?.style &&
        (vazio.style.display="block");

    }

}

//==================================================
// TRANSFORMAÇÃO
//==================================================

function atualizarFotoTransform(){

    garantirAgente();

    const img=
        document.getElementById(
            "foto-agente"
        );

    if(!img)
        return;

    img.style.setProperty(
        "--foto-zoom",
        ST0.agente.fotoZoom ?? 1
    );

    img.style.setProperty(
        "--foto-x",
        (ST0.agente.fotoX ?? 0)+"px"
    );

    img.style.setProperty(
        "--foto-y",
        (ST0.agente.fotoY ?? 0)+"px"
    );

}

//==================================================
// RESETAR FOTO
//==================================================

function resetarFoto(){

    garantirAgente();

    ST0.agente.fotoZoom=1;

    ST0.agente.fotoX=0;

    ST0.agente.fotoY=0;

    atualizarFotoTransform();

    salvarAgente?.();

    mostrarToastST0?.(
        "Foto centralizada."
    );

}

//==================================================
// REMOVER FOTO
//==================================================

function removerFoto(){

    garantirAgente();

    ST0.agente.foto="";

    ST0.agente.fotoZoom=1;

    ST0.agente.fotoX=0;

    ST0.agente.fotoY=0;

    editandoFoto=false;

    document
    .querySelector(".foto-box")
    ?.classList.remove(
        "editando"
    );

    salvarAgente?.();

    atualizarFotoAgente();

    mostrarToastST0?.(
        "Foto removida."
    );

}

//==================================================
// EDITOR
//==================================================
function iniciarEditorFoto(){

    if(editorFotoInicializado)
        return;

    editorFotoInicializado=true;

    console.log("[ST0] Editor iniciado.");

    const box=
        document.querySelector(".foto-box");

    if(!box){

        console.warn("[ST0] FotoBox não encontrada.");

        return;

    }

    let arrastando=false;

    let ultimoX=0;

    let ultimoY=0;

    //--------------------------------------------------
    // ZOOM
    //--------------------------------------------------

    box.addEventListener("wheel",e=>{

        if(
            !editandoFoto ||
            !ST0.agente?.foto
        )
            return;

        e.preventDefault();

        const passo=0.10;

        ST0.agente.fotoZoom+=
            e.deltaY<0
            ?passo
            :-passo;

        ST0.agente.fotoZoom=Math.max(
            1,
            Math.min(
                5,
                ST0.agente.fotoZoom
            )
        );

        atualizarFotoTransform();

    });

    //--------------------------------------------------
    // COMEÇAR ARRASTE
    //--------------------------------------------------

    box.addEventListener("mousedown",e=>{

        if(
            !editandoFoto ||
            !ST0.agente?.foto
        )
            return;

        arrastando=true;

        ultimoX=e.clientX;

        ultimoY=e.clientY;

        box.style.cursor="grabbing";

    });

    //--------------------------------------------------
    // FINALIZAR
    //--------------------------------------------------

    window.addEventListener("mouseup",()=>{

        if(!arrastando)
            return;

        arrastando=false;

        box.style.cursor="grab";

        salvarAgente?.();

    });

    //--------------------------------------------------
    // MOVIMENTO
    //--------------------------------------------------

    window.addEventListener("mousemove",e=>{

        if(!arrastando)
            return;

        const zoom=
            ST0.agente.fotoZoom ?? 1;

        const dx=
            e.clientX-ultimoX;

        const dy=
            e.clientY-ultimoY;

        //==================================================
        // Quanto maior o zoom,
        // maior a área disponível.
        //==================================================

        ST0.agente.fotoX+=dx/zoom;

        ST0.agente.fotoY+=dy/zoom;

        ultimoX=e.clientX;

        ultimoY=e.clientY;

        atualizarFotoTransform();

    });

    //--------------------------------------------------
    // SAIR COM ESC
    //--------------------------------------------------

    window.addEventListener("keydown",e=>{

        if(e.key!=="Escape")
            return;

        editandoFoto=false;

        box.classList.remove("editando");

        salvarAgente?.();

    });

}
//==================================================
// EXPORT
//==================================================

window.adicionarFoto =
    adicionarFoto;


window.carregarArquivoFoto =
    carregarArquivoFoto;


window.atualizarFotoAgente =
    atualizarFotoAgente;


window.removerFoto =
    removerFoto;
    //==================================================
// ST0 • INIT AGENTE
//==================================================

//==================================================
// INICIAR
//==================================================

function iniciarAgente(){

    garantirAgente();

    carregarAgente();

    sincronizarRecursosPatente?.();

    carregarCamposAgente();

    iniciarCamposAgente();

    atualizarAgenteOperacional?.();

    atualizarFotoAgente();

    atualizarPainelAgente();

    atualizarPainelOperacional?.();

    atualizarPainelPatente?.();

    atualizarInterfaceAgente?.();

    console.log(

        "[ST0] AGENTE ONLINE",

        ST0.agente

    );

}


//==================================================
// RECARREGAR AGENTE
//==================================================

function recarregarAgente(){


    carregarAgente();


    atualizarInterfaceAgente();


}



//==================================================
// LIMPAR AGENTE
//==================================================

function limparAgente(){

    ST0.agente=

        structuredClone(
            AGENTE_PADRAO
        );

    salvarAgente();

    atualizarAgenteOperacional?.();

    atualizarInterfaceAgente?.();

}



//==================================================
// EXPORT GLOBAL
//==================================================

window.iniciarAgente =
    iniciarAgente;


window.recarregarAgente =
    recarregarAgente;


window.limparAgente =
    limparAgente;



//==================================================
// BOOT INDIVIDUAL
//==================================================

document.addEventListener(
"DOMContentLoaded",
()=>{


    iniciarAgente();


});
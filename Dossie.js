//==================================================
// ST0 • DOSSIÊ OPERACIONAL
//==================================================

window.ST0 ??= {};

ST0.dossie ??= {

foto:"",

nome:"",
codinome:"",

idade:"",
altura:"",
peso:"",

patente:"",
setor:"",
funcao:"",

origem:"",
historico:"",
recrutamento:"",
operacoes:"",

personalidade:"",
motivacao:"",
medos:"",
relacionamentos:"",

medalhas:"",
especializacoes:"",
contatoST0:"",
vinculosExternos:""

};


//==================================================
// CAMPOS DOSSIÊ
//==================================================

const CAMPOS_DOSSIE = [

"nome",
"codinome",
"idade",
"altura",
"peso",
"patente",
"setor",
"funcao",

"origem",
"historico",
"recrutamento",
"operacoes",

"personalidade",
"motivacao",
"medos",
"relacionamentos",

"medalhas",
"especializacoes",
"contatoST0",
"vinculosExternos"

];


//==================================================
// INIT
//==================================================

function initDossie(){

    ST0.dossie ??= {

        foto:"",

        nome:"",
        codinome:"",

        idade:"",
        altura:"",
        peso:"",

        patente:"",
        setor:"",
        funcao:"",

        origem:"",
        historico:"",
        recrutamento:"",
        operacoes:"",

        personalidade:"",
        motivacao:"",
        medos:"",
        relacionamentos:"",

        medalhas:"",
        especializacoes:"",
        contatoST0:"",
        vinculosExternos:""

    };


    // CARREGA DO LOCALSTORAGE
    carregarDossie();


    // COLOCA OS DADOS NA TELA
    carregarDossieInterface();


    // LIGA INPUTS
    iniciarEventosDossie();


    // GARANTE PAINEL ATUALIZADO
    atualizarDossie();


    console.log(
        "[ST0] DOSSIÊ ONLINE"
    );

}

window.initDossie =
initDossie;
//==================================================
// ST0 • SALVAR DOSSIÊ
//==================================================

function salvarDossie(){

    ST0.dossie ??= {};


    const campos = {

        dossieNome:"nome",
        dossieCodinome:"codinome",
        dossieIdade:"idade",
        dossieAltura:"altura",
        dossiePeso:"peso",

        dossiePatente:"patente",
        dossieSetor:"setor",
        dossieFuncao:"funcao",

        dossieOrigem:"origem",
        dossieHistorico:"historico",
        dossieRecrutamento:"recrutamento",
        dossieOperacoes:"operacoes",

        dossiePersonalidade:"personalidade",
        dossieMotivacao:"motivacao",
        dossieMedos:"medos",
        dossieRelacionamentos:"relacionamentos",

        medalhas:"medalhas",
        dossieEspecializacoes:"especializacoes",
        contatoST0:"contatoST0",
        vinculosExternos:"vinculosExternos"

    };


    for(const id in campos){

        const campo =
            document.getElementById(id);


        if(
            campo &&
            campo.value !== undefined
        ){

            ST0.dossie[campos[id]] =
                campo.value;

        }

    }


    salvarSistemaST0(
        ST0_SAVE_KEYS.dossie,
        {
            ...ST0.dossie
        }
    );


    console.log(
        "[ST0] Dossiê salvo",
        ST0.dossie.nome
    );


    return true;

}
//==================================================
// ST0 • CARREGAR DOSSIÊ
//==================================================

function carregarDossie(){

    const salvo =
    carregarSistemaST0?.(
        ST0_SAVE_KEYS.dossie
    );


    if(!salvo)
        return;



    ST0.dossie = {

        ...ST0.dossie,
        ...salvo

    };


}


window.salvarDossie =
salvarDossie;


window.carregarDossie =
carregarDossie;

function carregarUIDossie(){

    const dossie = ST0.dossie;

    if(!dossie)
        return;


    const campos = {

        dossieNome:"nome",
        dossieCodinome:"codinome",
        dossieIdade:"idade",
        dossieAltura:"altura",
        dossiePeso:"peso",

        dossiePatente:"patente",
        dossieSetor:"setor",
        dossieFuncao:"funcao",

        dossieOrigem:"origem",
        dossieHistorico:"historico",
        dossieRecrutamento:"recrutamento",
        dossieOperacoes:"operacoes",

        dossiePersonalidade:"personalidade",
        dossieMotivacao:"motivacao",
        dossieMedos:"medos",
        dossieRelacionamentos:"relacionamentos",

        medalhas:"medalhas",
        dossieEspecializacoes:"especializacoes",
        contatoST0:"contatoST0",
        vinculosExternos:"vinculosExternos"

    };


    Object.keys(campos).forEach(id=>{

        const elemento =
            document.getElementById(id);


        if(!elemento)
            return;


        elemento.value =
            dossie[campos[id]] || "";

    });



    atualizarPainelDossie();

}


//==================================================
// ST0 • ATUALIZAR DOSSIÊ
//==================================================

function atualizarDossie(){


    ST0.dossie ??= {};



    CAMPOS_DOSSIE.forEach(chave=>{


        const id =
        "dossie"+
        chave.charAt(0).toUpperCase()+
        chave.slice(1);



        const campo =
        document.getElementById(id)
        ||
        document.getElementById(chave);



        if(!campo)
            return;



        campo.value =
        ST0.dossie[chave] ?? "";



    });



    atualizarPainelDossie();



}



//==================================================
// ST0 • PAINEL DOSSIÊ
//==================================================

function atualizarPainelDossie(){


    const nome =
    document.getElementById(
        "painelNomeDossie"
    );


    const codinome =
    document.getElementById(
        "painelCodinomeDossie"
    );


    const codigo =
    document.getElementById(
        "painelCodigoDossie"
    );


    const insignia =
    document.getElementById(
        "insigniaDossie"
    );


    const foto =
    document.getElementById(
        "fotoDossie"
    );


    const semFoto =
    document.getElementById(
        "semFotoDossie"
    );



    if(nome){

        nome.textContent =
        ST0.dossie.nome ||
        "AGENTE NÃO REGISTRADO";

    }



    if(codinome){

        codinome.textContent =
        ST0.dossie.codinome ||
        "CODINOME";

    }



    if(codigo){


        codigo.textContent =

        ST0.dossie.codinome

        ?

        "ST0-" +
        ST0.dossie.codinome
        .toUpperCase()

        :

        "ST0-0000";


    }



    if(foto){


        if(ST0.dossie.foto){


            foto.src =
            ST0.dossie.foto;


            foto.style.display =
            "block";


            if(semFoto)
                semFoto.style.display =
                "none";


        }
        else{


            foto.src="";


            foto.style.display =
            "none";


            if(semFoto)
                semFoto.style.display =
                "block";


        }


    }




    if(insignia){


        const setor =
        ST0.dossie.setor
        ||
        "Setor 1";



        const numero =
        setor
        .replace(
            /\D/g,
            ""
        )
        ||
        "1";



        insignia.src =
        `assets/setores/setor${numero}/insignia.png`;

    }


}



window.atualizarDossie =
atualizarDossie;


window.atualizarPainelDossie =
atualizarPainelDossie;
//==================================================
// ST0 • FOTO DOSSIÊ
//==================================================

function adicionarFotoDossie(){


    const input =
    document.getElementById(
        "inputFotoDossie"
    );



    if(!input)
        return;



    input.click();



    input.onchange = ()=>{


        const arquivo =
        input.files[0];



        if(!arquivo)
            return;



        const leitor =
        new FileReader();



        leitor.onload = ()=>{


            ST0.dossie ??= {};



            ST0.dossie.foto =
            leitor.result;



            salvarDossie();



            atualizarPainelDossie();



            console.log(
                "[ST0] FOTO DOSSIÊ ATUALIZADA"
            );


        };



        leitor.readAsDataURL(
            arquivo
        );


    };


}



//==================================================
// REMOVER FOTO
//==================================================

function removerFotoDossie(){


    ST0.dossie ??= {};



    ST0.dossie.foto =
    "";



    salvarDossie();



    atualizarPainelDossie();



    console.log(
        "[ST0] FOTO DOSSIÊ REMOVIDA"
    );


}



window.adicionarFotoDossie =
adicionarFotoDossie;



window.removerFotoDossie =
removerFotoDossie;
//==================================================
// ST0 • EVENTOS DOSSIÊ
//==================================================

function iniciarEventosDossie(){


    const campos = [

        "dossieNome",
        "dossieCodinome",
        "dossieIdade",
        "dossieAltura",
        "dossiePeso",

        "dossiePatente",
        "dossieSetor",
        "dossieFuncao",

        "dossieOrigem",
        "dossieHistorico",
        "dossieRecrutamento",
        "dossieOperacoes",

        "dossiePersonalidade",
        "dossieMotivacao",
        "dossieMedos",
        "dossieRelacionamentos",

        "medalhas",
        "dossieEspecializacoes",
        "contatoST0",
        "vinculosExternos"

    ];



    campos.forEach(id=>{


        const campo =
        document.getElementById(id);



        if(!campo)
            return;



        campo.addEventListener(
            "input",
            ()=>{


                salvarDossie();



                atualizarPainelDossie?.();



            }
        );



        campo.addEventListener(
            "change",
            ()=>{


                salvarDossie();



                atualizarPainelDossie?.();



            }
        );


    });



    console.log(
        "[ST0] Eventos do dossiê iniciados"
    );


}




//==================================================
// CARREGAR DOSSIÊ NA INTERFACE
//==================================================

function carregarDossieInterface(){


    ST0.dossie ??= {};



    const mapa = {


        dossieNome:
        "nome",


        dossieCodinome:
        "codinome",


        dossieIdade:
        "idade",


        dossieAltura:
        "altura",


        dossiePeso:
        "peso",


        dossiePatente:
        "patente",


        dossieSetor:
        "setor",


        dossieFuncao:
        "funcao",


        dossieOrigem:
        "origem",


        dossieHistorico:
        "historico",


        dossieRecrutamento:
        "recrutamento",


        dossieOperacoes:
        "operacoes",


        dossiePersonalidade:
        "personalidade",


        dossieMotivacao:
        "motivacao",


        dossieMedos:
        "medos",


        dossieRelacionamentos:
        "relacionamentos",


        medalhas:
        "medalhas",


        dossieEspecializacoes:
        "especializacoes",


        contatoST0:
        "contatoST0",


        vinculosExternos:
        "vinculosExternos"


    };



    for(const id in mapa){


        const campo =
        document.getElementById(id);



        const chave =
        mapa[id];



        if(
            campo &&
            ST0.dossie[chave] !== undefined
        ){


            campo.value =
            ST0.dossie[chave];


        }


    }



    atualizarPainelDossie?.();



    console.log(
        "[ST0] Dossiê carregado na interface"
    );


}




//==================================================
// INIT DOSSIÊ
//==================================================



//==================================================
// BOOT
//==================================================


/* =====================================================
   ST0 - SISTEMA DE VÍNCULO DE COMPANHEIROS
   PARTE 1/4
===================================================== */


// =====================================================
// GARANTIR VÍNCULO
// =====================================================

function garantirVinculoCompanheiro(animal){


    if(!animal)
        return;



    animal.vinculo ??= {

        agente:null,

        dataAquisicao:
            new Date()
            .toLocaleDateString("pt-BR"),


        status:
            "Reserva",


        missões:0,


        sucesso:0,


        falhas:0

    };


}



// =====================================================
// CRIAR VÍNCULO
// =====================================================

function criarVinculoCompanheiro(animal){


    if(!animal)
        return;



    animal.vinculo = {


        agente:
            ST0.agente?.nome
            ??
            "Agente ST0",



        dataAquisicao:
            new Date()
            .toLocaleDateString("pt-BR"),



        status:
            "Reserva",



        missões:0,



        sucesso:0,



        falhas:0



    };



    return animal;

}



// =====================================================
// ATUALIZAR STATUS
// =====================================================

function alterarStatusCompanheiro(
    index,
    status
){


    const animal =
        ST0.animais
        .companheiros[index];



    if(!animal)
        return;



    garantirVinculoCompanheiro(
        animal
    );



    animal.vinculo.status =
        status;



    salvarAnimais();



}



// =====================================================
// VINCULAR AO AGENTE
// =====================================================

function vincularCompanheiroAgente(index){


    const animal =
        ST0.animais
        .companheiros[index];



    if(!animal)
        return;



    garantirVinculoCompanheiro(
        animal
    );



    animal.vinculo.agente =
        ST0.agente?.nome
        ??
        "Agente ST0";



    salvarAnimais();



}



// =====================================================
// PEGAR DADOS DO VÍNCULO
// =====================================================

function getVinculoCompanheiro(index){


    const animal =
        ST0.animais
        .companheiros[index];



    if(!animal)
        return null;



    garantirVinculoCompanheiro(
        animal
    );



    return animal.vinculo;


}
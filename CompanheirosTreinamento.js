/*==================================================
ST0 • TREINAMENTOS DE COMPANHEIROS
PARTE 1 • ESTRUTURA
==================================================*/

window.ST0 ??= {};
function getSlotsTreinamentoCompanheiro(animal){

    if(!animal)
        return 1;


    switch(animal.patente){

        case "novato":
            return 1;


        case "operativo":
            return 2;


        case "experiente":
            return 3;


        case "veterano":
            return 4;


        case "elite":
            return 5;


        case "lendario":
            return 6;


        default:
            return 1;

    }

}

/*==================================================
GARANTIR SISTEMA
==================================================*/

function garantirSistemaTreinamentos(){

    ST0.animais ??= {};

    ST0.animais.treinamentos ??= [];

}

/*==================================================
GARANTIR COMPANHEIRO
==================================================*/

function garantirCompanheiroTreinamentos(companheiro){

    if(!companheiro)
        return;

    companheiro.treinamentos ??= [];

    companheiro.treinamentosMax ??= 1;

}

/*==================================================
ESTOQUE
==================================================*/

function getTreinamentosComprados(){

    garantirSistemaTreinamentos();

    return ST0.animais.treinamentos;

}

/*==================================================
LOCALIZAR ITEM
==================================================*/

function getTreinamentoComprado(id){

    return getTreinamentosComprados()

        .find(item => item.id === id)

        ?? null;

}

/*==================================================
DADOS DO TREINAMENTO
==================================================*/

function getDadosTreinamento(chave){

    if(!chave)
        return null;


    const catalogo =
        window.ST0_CATALOGO?.animais ?? [];


    return catalogo.find(item => {

        return (

            item.tipo === "treinamento"

            &&

            item.dados?.treinamento === chave

        );

    })
    ??
    null;

}
/*==================================================
ST0 • TREINAMENTOS DE COMPANHEIROS
PARTE 2 • SISTEMA
==================================================*/

/*==================================================
LIMITE
==================================================*/

function getLimiteTreinamentos(companheiro){

    garantirCompanheiroTreinamentos(
        companheiro
    );

    return companheiro.treinamentosMax;

}

/*==================================================
JÁ POSSUI
==================================================*/

function possuiTreinamento(

    companheiro,

    chave

){

    garantirCompanheiroTreinamentos(
        companheiro
    );

    return companheiro.treinamentos.includes(
        chave
    );

}

/*==================================================
PODE APRENDER
==================================================*/

function podeAprenderTreinamento(

    indexAnimal,

    idTreinamento

){

    garantirSistemaTreinamentos();

    const companheiro =
        ST0.animais.companheiros?.[
            indexAnimal
        ];

    if(!companheiro)
        return false;

    const item =
        getTreinamentoComprado(
            idTreinamento
        );

    if(!item)
        return false;

    const chave =
        item.dados?.treinamento;

    if(!chave)
        return false;

    if(
        !TREINAMENTOS_COMPANHEIROS[
            chave
        ]
    ){
        return false;
    }

    if(
        possuiTreinamento(
            companheiro,
            chave
        )
    ){
        return false;
    }

    const limite =
    getSlotsTreinamentoCompanheiro(
        animal
    );



if(
    animal.treinamentos.length >= limite
){


    console.warn(
        "Slots de treinamento completos."
    );


    return false;

}

    return true;

}

/*==================================================
ENSINAR
==================================================*/

function ensinarTreinamento(

    companheiro,

    chave

){

    garantirCompanheiroTreinamentos(
        companheiro
    );

    companheiro.treinamentos.push(
        chave
    );

}
/*==================================================
REMOVER TREINAMENTO COMPANHEIRO
==================================================*/

function removerTreinamentoCompanheiro(
    index,
    treinamento
){

    garantirAnimais();


    const animal =
        ST0.animais.companheiros[index];


    if(!animal){

        console.warn(
            "[ST0] Companheiro não encontrado."
        );

        return false;

    }



    animal.treinamentos ??= [];



    // remove treinamento

    animal.treinamentos =
        animal.treinamentos.filter(
            t=>t !== treinamento
        );



    /*
    Recalcula atributos
    baseado nos treinamentos restantes
    */

    recalcularAtributosCompanheiro(
        animal
    );



    salvarAnimais();



    renderFichaAnimal();



    console.log(
        "[ST0] Treinamento removido:",
        treinamento
    );



    return true;

}
/*==================================================
RECALCULAR ATRIBUTOS COMPANHEIRO
==================================================*/
function recalcularAtributosCompanheiro(animal){

    if(!animal)
        return;


    animal.atributos =
        structuredClone(
            animal.atributosBase ?? {}
        );


    animal.treinamentos ??= [];


    animal.treinamentos.forEach(t=>{


        const dados =
            getDadosTreinamento(t);


        const bonus =
            dados?.dados?.atributos;


        if(!bonus)
            return;



        Object.entries(bonus)
        .forEach(([atributo,valor])=>{


            animal.atributos[atributo] =
                aplicarBonusDado(
                    animal.atributos[atributo],
                    valor
                );


        });


    });

}
/* =====================================================
   APLICAR TREINAMENTO COMPRADO
===================================================== */
/*==================================================
APLICAR TREINAMENTO COMPANHEIRO
==================================================*/

function aplicarTreinamentoCompanheiro(
    indexAnimal,
    idTreinamento
){

    garantirAnimais();


    const animal =
        ST0.animais.companheiros[indexAnimal];


    if(!animal){

        console.warn(
            "[ST0] Companheiro não encontrado."
        );

        return false;

    }



    ST0.animais.treinamentos ??= [];



    const item =
        ST0.animais.treinamentos.find(
            t=>t.id === idTreinamento
        );



    if(!item){

        console.warn(
            "[ST0] Treinamento não encontrado:",
            idTreinamento
        );

        return false;

    }



    const treinamento =
        item.treinamento
        ??
        item.dados?.treinamento;



    if(!treinamento){

        console.warn(
            "[ST0] Treinamento sem identificação:",
            item
        );

        return false;

    }



    animal.treinamentos ??= [];



    // ==============================
    // LIMITE DE SLOTS
    // ==============================

    const limite =
        getSlotsTreinamentoCompanheiro(
            animal
        );



    if(
        animal.treinamentos.length >= limite
    ){

        alert(
            "Este companheiro não possui slots de treinamento disponíveis."
        );

        return false;

    }




    // ==============================
    // DUPLICADO
    // ==============================

    if(
        animal.treinamentos.includes(
            treinamento
        )
    ){

        alert(
            "Este treinamento já foi aprendido."
        );

        return false;

    }





    // ==============================
    // ADICIONA
    // ==============================

    animal.treinamentos.push(
        treinamento
    );




    // ==============================
    // REMOVE DO ESTOQUE
    // ==============================

    ST0.animais.treinamentos =
        ST0.animais.treinamentos.filter(
            t=>t.id !== idTreinamento
        );




    // ==============================
    // ATUALIZA ATRIBUTOS
    // ==============================

    recalcularAtributosCompanheiro(
        animal
    );




    salvarAnimais();



    renderFichaAnimal();



    console.log(
        "[ST0] Treinamento aplicado:",
        treinamento,
        animal
    );



    return true;

}

/*==================================================
ST0 • TREINAMENTOS DE COMPANHEIROS
PARTE 3 • INTERFACE
==================================================*/

/*==================================================
LISTA TREINAMENTOS APRENDIDOS
==================================================*/

function renderTreinamentosAprendidos(companheiro){

    const lista =
        document.getElementById(
            "listaTreinamentosAnimal"
        );

    if(!lista)
        return;

    garantirCompanheiroTreinamentos(
        companheiro
    );

    if(companheiro.treinamentos.length === 0){

        lista.innerHTML = `
            <div class="linhaInfo">

                Nenhum treinamento.

            </div>
        `;

        return;

    }

    lista.innerHTML =
        companheiro.treinamentos
        .map(chave=>{

            const dados =
                getDadosTreinamento(
                    chave
                );

            return `

                <div class="treinoAnimal">

                    <strong>

                        ${dados?.nome ?? chave}

                    </strong>

                    <p>

                        ${dados?.descricao ?? ""}

                    </p>

                   <small>

${
dados?.dados?.atributos

?

Object.entries(
dados.dados.atributos
)
.map(
([atributo,valor]) =>
`${atributo.toUpperCase()}: ${valor}`
)
.join("<br>")

:

"Sem bônus direto."

}

</small>

                </div>

            `;

        })
        .join("");

}

/*==================================================
SELECT TREINAMENTOS
==================================================*/

function renderSelectTreinamentos(){

    const select =
        document.getElementById(
            "selectTreinamentoAnimal"
        );

    if(!select)
        return;

    const estoque =
        getTreinamentosComprados();

    select.innerHTML = `

        <option value="">

            Selecione um treinamento

        </option>

    `;

    if(estoque.length === 0)
        return;

    estoque.forEach(item=>{

        select.innerHTML += `

            <option value="${item.id}">

                ${item.nome}

            </option>

        `;

    });

}

/*==================================================
RENDER GERAL
==================================================*/
/*==================================================
RENDER TREINAMENTOS COMPANHEIRO
==================================================*/

function renderTreinamentosCompanheiro(index){

    garantirAnimais();


    const animal =
        ST0.animais.companheiros[index];


    if(!animal)
        return;



    animal.treinamentos ??= [];



    const lista =
        document.getElementById(
            "listaTreinamentosAnimal"
        );


    const select =
        document.getElementById(
            "selectTreinamentoAnimal"
        );




    // =====================================================
    // TREINAMENTOS APRENDIDOS
    // =====================================================

    if(lista){


        if(
            animal.treinamentos.length === 0
        ){

            lista.innerHTML =
            `
            <div class="linhaInfo">
                Nenhum treinamento aprendido.
            </div>
            `;

        }

        else{


            lista.innerHTML =

            animal.treinamentos

            .map(t=>{


                const dados =
                    getDadosTreinamento(t);



                return `

                <div class="treinoAnimal">


                    <strong>

                        ${
                            dados?.nome
                            ??
                            t
                        }

                    </strong>



                    <p>

                        ${
                            dados?.descricao
                            ??
                            "Sem descrição."
                        }

                    </p>



                    <small>


                    ${
                        dados?.dados?.atributos

                        ?

                        Object.entries(
                            dados.dados.atributos
                        )
                        .map(
                            ([atributo,valor])=>
                            `${atributo.toUpperCase()}: ${valor}`
                        )
                        .join("<br>")


                        :

                        "Sem bônus direto."

                    }


                    </small>



                    <button
                    class="btnST0 perigo"

                    onclick="
                    removerTreinamentoCompanheiro(
                        ${index},
                        '${t}'
                    )">

                        REMOVER

                    </button>


                </div>

                `;


            })

            .join("");

        }


    }





    // =====================================================
    // TREINAMENTOS COMPRADOS
    // =====================================================

    if(select){


        select.innerHTML =
        `
        <option value="">
            Selecione um treinamento
        </option>
        `;



        const estoque =
            ST0.animais.treinamentos ?? [];



        estoque.forEach(item=>{


            const chave =
                item.treinamento
                ??
                item.dados?.treinamento;



            if(!chave)
                return;



            // evita treinamento repetido

            if(
                animal.treinamentos.includes(chave)
            ){

                return;

            }



            const dados =
                getDadosTreinamento(chave);



            select.innerHTML +=
            `

            <option value="${item.id}">

                ${
                    dados?.nome
                    ??
                    item.nome
                    ??
                    chave
                }

            </option>

            `;


        });


    }


}
/*==================================================
ATUALIZAR
==================================================*/

function atualizarTreinamentosCompanheiro(){

    renderTreinamentosCompanheiro(

        ST0.animais.selecionado

    );

}
/*==================================================
ST0 • TREINAMENTOS DE COMPANHEIROS
PARTE 4 • EVENTOS
==================================================*/

/*==================================================
TREINAR
==================================================*/
function treinarCompanheiroSelecionado(){

    garantirSistemaTreinamentos();


    const index =
        ST0.animais.selecionado;



    if(index == null){

        mostrarPopupCompanheiro(
            "Selecione um companheiro."
        );

        return;

    }




    const select =
        document.getElementById(
            "selectTreinamentoAnimal"
        );



    if(!select){

        console.warn(
            "[TREINAMENTO] Select não encontrado."
        );

        return;

    }




    const treinamento =
        select.value;



    if(!treinamento){

        mostrarPopupCompanheiro(
            "Selecione um treinamento."
        );

        return;

    }





    const sucesso =
        aplicarTreinamentoCompanheiro(

            index,

            treinamento

        );



    if(!sucesso){

        mostrarPopupCompanheiro(
            "Não foi possível aplicar este treinamento."
        );

        return;

    }





    renderTreinamentosCompanheiro(
        index
    );



    renderAnimais?.();



    select.value = "";

}

/*==================================================
ATUALIZAR FICHA
==================================================*/
function atualizarPainelTreinamentos(){

    const index =
        ST0.animais.selecionado;



    if(index == null)
        return;



    renderTreinamentosCompanheiro(
        index
    );

}





function abrirTreinamentoCompanheiro(){

    garantirAnimais();



    const index =
        ST0.animais.selecionado;



    console.log(
        "[ST0] Abrindo treinamento",
        index
    );



    if(
        index === null ||
        index === undefined
    ){

        mostrarPopupCompanheiro(
            "Selecione um companheiro primeiro."
        );

        return;

    }





    const painel =
        document.getElementById(
            "painelTreinamentoAnimal"
        );



    if(!painel){

        console.error(
            "[TREINAMENTO] Painel não encontrado."
        );

        return;

    }





    painel.style.display =
        "flex";



    renderTreinamentosCompanheiro(
        index
    );

}





function getTreinamentosDisponiveis(){

    garantirAnimais();



    ST0.animais.treinamentos ??=
        [];



    return ST0.animais.treinamentos;

}
/*==================================================
EVENTOS
==================================================*/
document.addEventListener(
"DOMContentLoaded",
()=>{


document
.getElementById(
"btnTreinarAnimal"
)
?.addEventListener(
"click",
()=>{


console.log(
"[ST0] Botão treinar clicado"
);



abrirTreinamentoCompanheiro();



});





document
.getElementById(
"btnAplicarTreinamento"
)
?.addEventListener(
"click",
()=>{


const index =
ST0.animais.selecionado;



const select =
document.getElementById(
"selectTreinamentoAnimal"
);





if(
index == null ||
!select ||
!select.value
){

mostrarPopupCompanheiro(
"Selecione um treinamento."
);

return;

}





console.log(
"[ST0] Aplicando treinamento:",
select.value
);





const sucesso =
aplicarTreinamentoCompanheiro(
index,
select.value
);





if(!sucesso){

mostrarPopupCompanheiro(
"Não foi possível aplicar este treinamento."
);

return;

}





mostrarPopupCompanheiro(
"Treinamento aplicado com sucesso."
);





renderTreinamentosCompanheiro(
index
);



renderFichaAnimal?.();



select.value =
"";



});



});
/*==================================================
ST0 • COMPANHEIROS
PARTE 1 • NÚCLEO
==================================================*/
/*==================================================
ST0 • PATENTES DOS COMPANHEIROS
==================================================*/

const PATENTES_COMPANHEIROS = [

    "novato",
    "operativo",
    "experiente",
    "veterano",
    "elite",
    "lendario"

];
window.ST0 ??= {};

function garantirAnimais(){

    ST0.animais ??= {};

    ST0.animais.companheiros ??= [];

    ST0.animais.selecionado ??= null;

    ST0.animais.ativo ??= null;

    ST0.animais.limite ??= 30;

    ST0.animais.treinamentos ??= [];

}
/*==================================================
PROGRESSÃO PATENTE COMPANHEIRO
==================================================*/

const PROGRESSAO_PATENTE_COMPANHEIRO = {

    novato:{
        proxima:"operativo",
        aumento:1
    },


    operativo:{
        proxima:"experiente",
        aumento:1
    },


    experiente:{
        proxima:"veterano",
        aumento:1
    },


    veterano:{
        proxima:"elite",
        aumento:1
    },


    elite:{
        proxima:"lendario",
        aumento:1
    },


    lendario:{
        proxima:null,
        aumento:0
    }

};

/*==================================================
RENDER PERSONALIDADE COMPANHEIRO
==================================================*/


/*==================================================
RENDER HISTÓRICO COMPANHEIRO
==================================================*/

function renderHistoricoCompanheiro(animal){

    if(!animal)
        return;



    const historico =
        animal.historico;



    if(
        Array.isArray(historico)
    ){

        alterarTexto(
            "companheiroHistorico",

            historico.join("\n")
        );

        return;

    }



    alterarTexto(
        "companheiroHistorico",

        historico ||
        "Nenhum registro disponível."
    );

}

/*==================================================
ATRIBUTOS BASE COMPANHEIRO
==================================================*/

function atributosBaseCompanheiro(){

    return {

        forca:"d6",

        agilidade:"d6",

        vigor:"d6",

        inteligencia:"d4",

        percepcao:"d6",

        vontade:"d6"

    };

}



/*==================================================
AUMENTAR DADO
==================================================*/

function aumentarDado(dado){


    const progressao = [

        "d4",

        "d6",

        "d8",

        "d10",

        "d12"

    ];



    const atual =
        progressao.indexOf(
            dado
        );



    if(atual === -1){

        console.warn(
            "[ST0] Dado inválido:",
            dado
        );

        return "d4";

    }



    if(
        atual >= progressao.length - 1
    ){

        return "d12";

    }



    return progressao[
        atual + 1
    ];

}



/*==================================================
APLICAR BONUS DE DADO
==================================================*/

function aplicarBonusDado(dado,bonus){

    if(!dado)
        return dado;



    const dados = [

        "d4",

        "d6",

        "d8",

        "d10",

        "d12"

    ];



    let indice =
        dados.indexOf(
            dado
        );



    if(indice === -1)
        return dado;



    const aumento =
        Number(
            String(bonus)
            .replace("+","")
        );



    if(
        isNaN(aumento)
    )
        return dado;



    indice += aumento;



    if(
        indice >= dados.length
    ){

        indice =
        dados.length - 1;

    }



    return dados[indice];

}



/*==================================================
RENDER ATRIBUTOS
==================================================*/

function renderAtributosAnimal(animal){

    if(!animal)
        return;



    const atributos =
        animal.atributos ??
        atributosBaseCompanheiro();



    alterarTexto(
        "animalForca",
        atributos.forca ?? "d4"
    );


    alterarTexto(
        "animalAgilidade",
        atributos.agilidade ?? "d4"
    );


    alterarTexto(
        "animalVigor",
        atributos.vigor ?? "d4"
    );


    alterarTexto(
        "animalInteligencia",
        atributos.inteligencia ?? "d4"
    );


    alterarTexto(
        "animalPercepcao",
        atributos.percepcao ?? "d4"
    );


    alterarTexto(
        "animalVontade",
        atributos.vontade ?? "d4"
    );



    renderStatusAnimal(
        animal
    );

}



/*==================================================
STATUS DERIVADOS
==================================================*/

function renderStatusAnimal(animal){

    if(!animal)
        return;



    alterarTexto(
        "companheiroAparar",

        animal.aparar ??
        calcularApararAnimal(animal)
    );



    alterarTexto(
        "companheiroResistencia",

        animal.resistencia ??
        calcularResistenciaAnimal(animal)
    );



    alterarTexto(
        "companheiroVelocidade",

        animal.velocidade ?? 6
    );



    alterarTexto(
        "companheiroFerimentos",

        `${animal.ferimentos ?? 0}/${animal.ferimentosMax ?? 2}`
    );

}



/*==================================================
CALCULO APARAR
==================================================*/
/*==================================================
CALCULO APARAR COMPANHEIRO
==================================================*/
/*==================================================
CÁLCULO APARAR COMPANHEIRO
==================================================*/

function calcularApararAnimal(animal){

    if(!animal)
        return 2;



    const atributos =
        animal.atributos ??
        atributosBaseCompanheiro();



    let agilidade =
        atributos.agilidade ??
        "d4";



    Object.values(
        animal.equipamentos ?? {}
    ).forEach(equipamento=>{

        const bonus =
            equipamento?.bonus;



        if(
            !bonus?.agilidade
        )
            return;



        agilidade =
            aplicarBonusDado(
                agilidade,
                bonus.agilidade
            );

    });



    let aparar =

        2 +

        calcularBonusDadoAnimal(
            agilidade
        );



    Object.values(
        animal.equipamentos ?? {}
    ).forEach(equipamento=>{

        aparar +=
            Number(
                equipamento?.bonus?.aparar ?? 0
            );

    });



    return aparar;

}



/*==================================================
CÁLCULO RESISTÊNCIA COMPANHEIRO
==================================================*/

function calcularResistenciaAnimal(animal){

    if(!animal)
        return 4;



    const atributos =
        animal.atributos ??
        atributosBaseCompanheiro();



    let vigor =
        atributos.vigor ??
        "d4";



    Object.values(
        animal.equipamentos ?? {}
    ).forEach(equipamento=>{

        const bonus =
            equipamento?.bonus;



        if(
            !bonus?.vigor
        )
            return;



        vigor =
            aplicarBonusDado(
                vigor,
                bonus.vigor
            );

    });



    let resistencia =

        4 +

        calcularBonusDadoAnimal(
            vigor
        );



    Object.values(
        animal.equipamentos ?? {}
    ).forEach(equipamento=>{

        resistencia +=
            Number(
                equipamento?.bonus?.resistencia ?? 0
            );

    });



    return resistencia;

}



/*==================================================
BÔNUS DO DADO
==================================================*/

function calcularBonusDadoAnimal(dado){

    if(!dado)
        return 0;



    dado =
        String(dado)
        .toLowerCase();



    const bonus={

        d4:0,

        d6:1,

        d8:2,

        d10:3,

        d12:4

    };



    return bonus[dado] ?? 0;

}
function mostrarNotificacaoST0(texto){

    const box =
    document.getElementById(
        "notificacaoCompanheiro"
    );


    const area =
    document.getElementById(
        "notificacaoTexto"
    );


    if(!box || !area)
        return;


    area.innerHTML = texto;


    box.classList.add(
        "ativo"
    );


    setTimeout(()=>{

        box.classList.remove(
            "ativo"
        );

    },5000);


}
/*==================================================
ESCOLHER ATRIBUTO PARA PROMOÇÃO
==================================================*/
/*==================================================
ESCOLHER ATRIBUTO DA PROMOÇÃO
==================================================*/

function escolherAtributoPromocao(animal){


    const atributos = [

        "forca",

        "agilidade",

        "vigor",

        "inteligencia",

        "percepcao",

        "vontade"

    ];



    return atributos[
        Math.floor(
            Math.random() *
            atributos.length
        )
    ];

}
/*==================================================
APLICAR BÔNUS DE TREINAMENTO
==================================================*/

function aplicarBonusTreinamento(animal, treinamento){


    if(!animal)
        return false;



    animal.atributos ??= {};



    const dados =
        treinamento.dados;



    if(!dados)
        return false;



    const bonus =
        dados.atributos;



    if(!bonus)
        return true;



    for(const atributo in bonus){


        const valor =
            bonus[atributo];



        if(!animal.atributos[atributo])
            continue;



        animal.atributos[atributo] =
            aumentarDado(
                animal.atributos[atributo],
                valor
            );


    }



    console.log(
        "[ST0] Bônus aplicado:",
        bonus
    );


    return true;

}

// =====================================================
// FORMATAR TEXTO ST0
// =====================================================
function formatarTextoST0(valor){

    if(
        valor === null ||
        valor === undefined
    )
        return "-";



    if(
        typeof valor !== "string"
    )
        return valor;



    return valor

        .replace(
            /[_-]/g,
            " "
        )

        .toLowerCase()

        .replace(
            /(^|\s)\S/g,
            letra =>
                letra.toUpperCase()
        );

}
/*==================================================
ST0 • SAVE COMPANHEIROS
==================================================*/

function salvarAnimais(){

    garantirAnimais();

    const dados =
        structuredClone(
            ST0.animais
        );

    if(
        typeof salvarSistemaST0 === "function" &&
        typeof ST0_SAVE_KEYS !== "undefined" &&
        ST0_SAVE_KEYS.animais
    ){

        salvarSistemaST0(
            ST0_SAVE_KEYS.animais,
            dados
        );

    }

    console.log(
        "[ST0] Companheiros salvos:",
        dados
    );

}

/*==================================================
CARREGAR
==================================================*/

function carregarAnimais(){

    garantirAnimais();

    let save = null;

    console.log(
        "[ST0] Carregando companheiros..."
    );

    if(
        typeof carregarSistemaST0 === "function" &&
        typeof ST0_SAVE_KEYS !== "undefined" &&
        ST0_SAVE_KEYS.animais
    ){

        save =
            carregarSistemaST0(
                ST0_SAVE_KEYS.animais
            );

    }

    if(!save)
        return;

    try{

        ST0.animais={

            companheiros:

                Array.isArray(save.companheiros)

                ?

                save.companheiros.map(c=>({

                    ...c,

                    atributos:

                        Object.fromEntries(

                            Object.entries(

                                c.atributos ??
                                atributosBaseCompanheiro()

                            )
                            .map(([k,v])=>[

                                k,

                                String(v)
                                .toUpperCase()

                            ])

                        ),

                    nomePersonalizado:

                        c.nomePersonalizado
                        ??
                        c.nome,

                    patente:

                        c.patente
                        ??
                        "novato",

                    descricao:

                        c.descricao
                        ??
                        "",

                    imagem:

                        c.imagem
                        ??
                        "",

                    treinamentos:

                        [
                            ...(c.treinamentos ?? [])
                        ],

                    treinamentosMax:

                        c.treinamentosMax
                        ??
                        1,

                    treinamentosDisponiveis:

                        [
                            ...(c.treinamentosDisponiveis ?? [])
                        ],

                    equipamentos:

                        [
                            ...(c.equipamentos ?? [])
                        ],

                    bonus:

                        structuredClone(
                            c.bonus ?? {}
                        ),

                    nivel:

                        c.nivel
                        ??
                        1,

                    ativo:

                        c.ativo
                        ??
                        false

                }))

                :

                [],

            selecionado:

                save.selecionado
                ??
                null,

            ativo:

                save.ativo
                ??
                null,

            limite:

                save.limite
                ??
                30,

            treinamentos:

                Array.isArray(
                    save.treinamentos
                )

                ?

                save.treinamentos

                :

                []

        };

    }
    catch(e){

        console.error(
            "[ST0] Erro ao carregar companheiros",
            e
        );

        garantirAnimais();

    }

}

/*==================================================
CRIAR COMPANHEIRO
(Recebe o item comprado na Loja)
==================================================*/
function adicionarCompanheiro(dados){

    garantirAnimais();

    if(!dados)
        return null;

    if(
        ST0.animais.companheiros.length >=
        ST0.animais.limite
    ){

        mostrarPopupST0(`
            <b>LIMITE DE COMPANHEIROS</b>
            <br><br>
            Você já possui o máximo permitido.
            <br><br>
            Limite operacional:
            ${ST0.animais.limite}
        `);

        return null;

    }

    const atributosPadrao={

        forca:"D4",
        agilidade:"D6",
        vigor:"D6",
        inteligencia:"D4",
        percepcao:"D6",
        vontade:"D4"

    };

    const atributosBase =
        dados.atributos ??
        atributosPadrao;

    const atributos =
        Object.fromEntries(

            Object.entries(
                atributosBase
            )
            .map(
                ([chave,valor])=>[

                    chave,

                    String(valor)
                    .toUpperCase()

                ]

            )

        );

    const gerarID =
        typeof crypto !== "undefined" &&
        typeof crypto.randomUUID === "function"

        ?

        crypto.randomUUID()

        :

        Date.now()+"-"+Math.random()
        .toString(36)
        .slice(2);

const companheiro={

    id:
        gerarID,

    idOriginal:
        dados.id ?? null,

    nome:
        dados.nome ||
        "Companheiro",

    nomePersonalizado:
        dados.nome ||
        null,

    categoria:
        dados.categoria ||
        "animais",

    subcategoria:
        dados.subcategoria ||
        "companheiro",

    tipo:
        dados.tipo ||
        "animal",

    especie:
        dados.especie ||
        "-",

    porte:
        dados.porte ||
        "Médio",

    patente:
        dados.patente ||
        "novato",

    vinculo:
        dados.vinculo ||
        "aceitacao",

    nivel:
        dados.nivel ??
        1,

    descricao:
        dados.descricao ||
        "",

    descricaoLonga:
        dados.descricaoLonga ||
        "",

    imagem:
        dados.imagem ||
        "",

    ativo:false,

    abalado:false,

    ferimentos:0,

    ferimentosMax:
        dados.ferimentosMax ??
        2,

    resistenciaBase:
        dados.resistenciaBase ??
        5,

    atributos,

    bonus:
        structuredClone(
            dados.bonus || {}
        ),

    treinamentos:
        [
            ...(dados.treinamentosIniciais ||
            dados.treinamentos ||
            [])
        ],

    treinamentosMax:
        dados.treinamentosMax ??
        1,

    treinamentosDisponiveis:
        [
            ...(dados.treinamentosDisponiveis || [])
        ],

    equipamentos:
        [
            ...(dados.equipamentos || [])
        ],


    // PERSONALIDADE INDIVIDUAL
    personalidade:

        (
            typeof dados.personalidade === "string" &&
            ST0_PERSONALIDADES_COMPANHEIRO[
                dados.personalidade
            ]
        )

        ?

        dados.personalidade

        :

        sortearPersonalidadeCompanheiro(
            dados.personalidadesPossiveis ?? []
        ),


    capacidadesNaturais:
        [
            ...(dados.capacidadesNaturais || [])
        ]

};

    ST0.animais.companheiros.push(
        companheiro
    );

    salvarAnimais();

    console.log(
        "[ST0] Companheiro criado:",
        companheiro
    );

    return companheiro;

}
function formatarDado(valor){

    if(
        valor === null ||
        valor === undefined ||
        valor === ""
    )
        return "-";



    return String(valor)
        .toUpperCase();

}
/*==================================================
INIT
==================================================*/

function initAnimais(){

    garantirAnimais();

    carregarAnimais();

    renderAnimais?.();

}

window.addEventListener(
    "DOMContentLoaded",
    initAnimais
);

window.addEventListener(
    "beforeunload",
    salvarAnimais
);
/*==================================================
ST0 • COMPANHEIROS
PARTE 2 • LISTA E SELEÇÃO
==================================================*/

/*==================================================
RENDER GERAL
==================================================*/
function renderAnimais(){

    garantirAnimais();


    renderListaAnimais();


    renderFichaAnimal();



    const index =
        ST0.animais.selecionado;



    const animal =
        ST0.animais.companheiros[index];



    if(animal){

        atualizarAtributosAnimal(
            animal
        );

    }

}


/*==================================================
LISTA
==================================================*/

function renderListaAnimais(){

    garantirAnimais();


    const lista =
        document.getElementById(
            "listaAnimais"
        );


    if(!lista)
        return;



    lista.innerHTML = "";



    if(!ST0.animais.companheiros.length){

        lista.innerHTML =
        `
        <div class="vazioST0">
            NENHUM COMPANHEIRO REGISTRADO
        </div>
        `;

        return;

    }



    ST0.animais.companheiros.forEach(
        (animal,index)=>{

            lista.appendChild(
                criarCardAnimal(
                    animal,
                    index
                )
            );

        }
    );

}

function atualizarAtributosAnimal(animal){

    if(!animal)
        return;



    const atributos =
        animal.atributos ??
        atributosBaseCompanheiro();



    const set =
    (id,valor)=>{

        const elemento =
            document.getElementById(id);



        if(elemento)

            elemento.textContent =
                valor ?? "-";

    };



    set(
        "animalForca",
        formatarDado(
            atributos.forca
        )
    );



    set(
        "animalAgilidade",
        formatarDado(
            atributos.agilidade
        )
    );



    set(
        "animalVigor",
        formatarDado(
            atributos.vigor
        )
    );



    set(
        "animalInteligencia",
        formatarDado(
            atributos.inteligencia
        )
    );



    set(
        "animalPercepcao",
        formatarDado(
            atributos.percepcao
        )
    );



    set(
        "animalVontade",
        formatarDado(
            atributos.vontade
        )
    );



    set(
        "companheiroAparar",
        animal.aparar ??
        calcularApararAnimal(animal)
    );



    set(
        "companheiroResistencia",
        animal.resistencia ??
        calcularResistenciaAnimal(animal)
    );



    set(
        "companheiroVelocidade",
        animal.velocidade ?? 6
    );



    set(
        "companheiroFerimentos",
        `${animal.ferimentos ?? 0}/${animal.ferimentosMax ?? 2}`
    );

}
/*==================================================
CARD
==================================================*/
function criarCardAnimal(
    animal,
    index
){

    const card =
        document.createElement(
            "div"
        );


    card.className =
        "cardAnimal";



    if(
        index === ST0.animais.selecionado
    )
        card.classList.add(
            "ativo"
        );



    const slots =
        getSlotsTreinamentoCompanheiro
        ?
        getSlotsTreinamentoCompanheiro(animal)
        :
        animal.treinamentosMax ?? 1;



    const treinamentos =
        animal.treinamentos?.length ?? 0;



    const nome =
        animal.nomePersonalizado ||
        animal.nome ||
        "Companheiro";



    const patente =
        formatarTextoST0
        ?
        formatarTextoST0(
            animal.patente ?? "novato"
        )
        :
        "Novato";



    const especie =
        formatarTextoST0
        ?
        formatarTextoST0(
            animal.especie ?? "-"
        )
        :
        "-";



    const porte =
        formatarTextoST0
        ?
        formatarTextoST0(
            animal.porte ?? "-"
        )
        :
        "-";



    const vinculo =
        formatarVinculoCompanheiro
        ?
        formatarVinculoCompanheiro(
            animal.vinculo ?? "aceitacao"
        )
        :
        "Aceitação";



    const estado =
        animal.abalado
        ?
        "Abalado"
        :
        "Normal";



    const ferimentos =
        animal.ferimentos ?? 0;



    const ferimentosMax =
        animal.ferimentosMax ?? 2;



    card.innerHTML =
    `

    <div class="cardAnimalImagem">

        ${
            animal.imagem
            ?
            `
            <img
            src="${animal.imagem}"
            alt="${nome}">
            `
            :
            "🐾"
        }

    </div>



    <div class="cardAnimalInfo">


        <div class="cardAnimalNome">

            ${nome}

        </div>



        <div class="cardAnimalClasse">

            ${especie}

        </div>



        <div class="animalDados">


            <span>
            ${porte}
            </span>



            <span>
            ${patente}
            </span>



            <span>
            ${vinculo}
            </span>



            <span>
            Nv. ${animal.nivel ?? 1}
            </span>


        </div>




        <div class="animalTreinos">

            Treinos ${treinamentos}/${slots}

        </div>



        <div class="animalEstado">

            ${estado}

            •

            Ferimentos ${ferimentos}/${ferimentosMax}

        </div>


    </div>



    <div class="animalStatus">

        ${
            animal.ativo
            ?
            "ATIVO"
            :
            "RESERVA"
        }


    </div>


    `;



    card.onclick = ()=>{

        selecionarAnimal(
            index
        );

    };


    return card;

}





/*==================================================
SELECIONAR
==================================================*/

function selecionarAnimal(index){

    garantirAnimais();



    const animal =
        ST0.animais.companheiros[index];



    if(!animal)
        return;



    ST0.animais.selecionado =
        index;



    salvarAnimais();



    renderAnimais();



    renderTreinamentosCompanheiro(
        index
    );



    atualizarAtributosAnimal(
        animal
    );



    const painel =
        document.getElementById(
            "painelTreinamentoAnimal"
        );



    if(painel)

        painel.style.display =
            "none";

}

/*==================================================
OBTER SELECIONADO
==================================================*/

function getAnimalSelecionado(){

    garantirAnimais();


    if(
        ST0.animais.selecionado === null
    )
        return null;



    return ST0.animais.companheiros[
        ST0.animais.selecionado
    ] ?? null;

}
/*==================================================
ST0 • COMPANHEIROS
PARTE 3 • FICHA + AÇÕES
==================================================*/
// =====================================================
// FICHA DO COMPANHEIRO
// =====================================================
function renderFichaAnimal(){

    const animal =
        getAnimalSelecionado();



    if(!animal){

        limparFichaAnimal();

        return;

    }




    alterarTexto(
        "companheiroNome",
        animal.nomePersonalizado ||
        animal.nome ||
        "Companheiro"
    );



    alterarTexto(
        "companheiroEspecie",
        animal.especie || "-"
    );



    alterarTexto(
        "companheiroCategoria",
        animal.categoria || "-"
    );



    alterarTexto(
        "companheiroTipo",
        animal.tipo || "-"
    );



    alterarTexto(
        "companheiroPorte",
        animal.porte || "-"
    );



    alterarTexto(
        "companheiroVinculo",
        formatarVinculoCompanheiro(
            animal.vinculo ?? "aceitacao"
        )
    );



    alterarTexto(
        "companheiroPatente",
        formatarTextoST0(
            animal.patente ?? "novato"
        )
    );



    alterarTexto(
        "companheiroNivel",
        animal.nivel ?? 1
    );



    alterarTexto(
        "companheiroStatus",
        animal.ativo
        ?
        "ATIVO"
        :
        "RESERVA"
    );



    alterarTexto(
        "companheiroDescricao",
        animal.descricao || "-"
    );



    alterarTexto(
        "companheiroDescricaoLonga",
        animal.descricaoLonga ||
        animal.descricao ||
        "-"
    );





    alterarTexto(
        "companheiroSlotsTreinamento",

        `${animal.treinamentos?.length ?? 0} / ${getSlotsTreinamentoCompanheiro(animal)}`
    );





    alterarTexto(
        "companheiroEstado",

        animal.abalado
        ?
        "Abalado"
        :
        "Normal"
    );



    alterarTexto(
        "companheiroFerimentos",

        `${animal.ferimentos ?? 0}/${animal.ferimentosMax ?? 2}`
    );





    atualizarImagemAnimal(
        animal
    );



    renderAtributosAnimal(
        animal
    );





    renderTreinamentosCompanheiro(
        ST0.animais.selecionado
    );





    renderEquipamentosCompanheiro(
        animal
    );





    renderBonusCompanheiro(
        animal
    );





    renderPersonalidadeCompanheiro(
        animal
    );



    renderHistoricoCompanheiro?.(
        animal
    );


}

// =====================================================
// EQUIPAMENTOS
// =====================================================
function resumoEquipamentoCompanheiro(equipamento){

    if(!equipamento)
        return "Nenhum bônus";



    if(equipamento.resumo)
        return equipamento.resumo;



    if(equipamento.descricaoCurta)
        return equipamento.descricaoCurta;



    if(equipamento.descricao)
        return equipamento.descricao;



    return "Sem descrição";

}
/*==================================================
RENDER EQUIPAMENTOS COMPANHEIRO
==================================================*/
function aplicarBonusEquipamentosCompanheiro(animal){

    if(!animal)
        return;



    garantirEquipamentosCompanheiro(
        animal
    );



    animal.bonus = {

        forca:0,

        agilidade:0,

        vigor:0,

        inteligencia:0,

        percepcao:0,

        vontade:0,

        aparar:0,

        resistencia:0,

        velocidade:0,

        dano:0

    };



    Object.values(
        animal.equipamentos
    ).forEach(equipamento=>{

        if(
            !equipamento ||
            !equipamento.bonus
        )
            return;



        Object.entries(
            equipamento.bonus
        ).forEach(([chave,valor])=>{

            if(
                typeof valor === "number"
            ){

                animal.bonus[chave] =
                    (animal.bonus[chave] ?? 0)
                    + valor;

            }

        });

    });

}
/*==================================================
RENDER SLOTS EQUIPAMENTOS COMPANHEIRO
==================================================*/
function renderEquipamentosCompanheiro(animal){

    if(!animal)
        return;


    garantirEquipamentosCompanheiro(
        animal
    );


    const equipamentos =
        animal.equipamentos ?? {};



    /*==================================================
    RESUMO DA FICHA
    ==================================================*/


    function atualizarResumoEquipamento(
        id,
        equipamento
    ){

        const elemento =
            document.getElementById(
                id
            );


        if(!elemento)
            return;



        if(!equipamento){

            elemento.innerHTML =

            `
            Nenhum
            `;

            return;

        }



        const bonus =

            equipamento.bonus

            ?

            Object.entries(
                equipamento.bonus
            )

            .map(([nome,valor])=>

                `${formatarTextoST0(nome)} ${valor}`

            )

            .join(" • ")

            :

            "Sem bônus";



        elemento.innerHTML =

        `
        ${equipamento.nome}

        <small class="equipamento-bonus-resumo">

            ${bonus}

        </small>

        `;

    }



    atualizarResumoEquipamento(

        "equipProtecaoAnimal",

        equipamentos.protecao

    );


    atualizarResumoEquipamento(

        "equipMobilidadeAnimal",

        equipamentos.mobilidade

    );


    atualizarResumoEquipamento(

        "equipCombateAnimal",

        equipamentos.combate

    );


    atualizarResumoEquipamento(

        "equipSuporteAnimal",

        equipamentos.suporte

    );



    /*==================================================
    MODAL
    ==================================================*/


    const box =
        document.getElementById(
            "equipCompSlots"
        );


    if(!box)
        return;



    const categorias = [

        "protecao",

        "mobilidade",

        "combate",

        "suporte"

    ];



    box.innerHTML =


    categorias.map(categoria=>{


        const equipamento =
            equipamentos[categoria];



        const ativo =

            ST0.animais.slotEquipamentoSelecionado===categoria

            ?

            "ativo"

            :

            "";



        const bonus =

            equipamento?.bonus

            ?

            Object.entries(
                equipamento.bonus
            )

            .map(([nome,valor])=>

                `${formatarTextoST0(nome)} ${valor}`

            )

            .join(" • ")

            :

            "Sem bônus";



        return`

        <div
        class="equipComp-slot ${ativo}"
        data-slot="${categoria}">


            <span class="slot-titulo">

                ${formatarTextoST0(
                    categoria
                )}

            </span>



            <div class="slot-conteudo">


                <div class="slot-icone">

                    ${
                        equipamento
                        ?
                        "⚙️"
                        :
                        "—"
                    }

                </div>



                <div class="slot-info">


                    <strong>

                        ${
                            equipamento
                            ?
                            equipamento.nome
                            :
                            "Nenhum"
                        }

                    </strong>



                    <small class="slot-bonus">

                        ${bonus}

                    </small>


                </div>


            </div>



            <small>

                ${
                    equipamento
                    ?
                    "Equipado"
                    :
                    "Slot vazio"
                }

            </small>


        </div>

        `;


    }).join("");



    /*==================================================
    EVENTOS
    ==================================================*/


    box

    .querySelectorAll(
        ".equipComp-slot"
    )

    .forEach(card=>{


        card.onclick = ()=>{


            selecionarSlotEquipamentoCompanheiro(

                card.dataset.slot

            );


        };


    });

}
/*==================================================
EQUIPAMENTOS DE COMPANHEIROS
PARTE 1/4
GARANTIR + ABRIR + FECHAR
==================================================*/


//==================================================
// GARANTIR EQUIPAMENTOS
//==================================================

function garantirEquipamentosCompanheiro(animal){

    if(!animal)
        return;


    animal.equipamentos ??= {};


    animal.equipamentos.protecao ??=
        null;

    animal.equipamentos.mobilidade ??=
        null;

    animal.equipamentos.combate ??=
        null;

    animal.equipamentos.suporte ??=
        null;

}



//==================================================
// ABRIR MODAL
//==================================================

/*==================================================
ABRIR EQUIPAMENTOS COMPANHEIRO
==================================================*/

function abrirEquipamentosCompanheiro(){

    garantirAnimais();



    const index =
        ST0.animais.selecionado;



    if(index == null)
        return;



    const animal =
        ST0.animais.companheiros[index];



    if(!animal)
        return;



    garantirEquipamentosCompanheiro(
        animal
    );



    ST0.animais.equipamentoSelecionado =
        null;



    ST0.animais.slotEquipamentoSelecionado =
        "protecao";



    const modal =
        document.getElementById(
            "modalEquipamentosCompanheiro"
        );



    if(modal)

        modal.style.display =
            "flex";



    const imagem =
        document.getElementById(
            "equipCompImagem"
        );



    if(imagem){

        imagem.innerHTML =

        animal.imagem

        ?

        `
        <img
        src="${animal.imagem}"
        alt="${animal.nome}">
        `

        :

        "🐾";

    }



    alterarTexto(
        "equipCompNome",

        animal.nomePersonalizado ||
        animal.nome ||
        "Companheiro"
    );



    alterarTexto(
        "equipCompCategoria",

        formatarTextoST0(
            animal.categoria ??
            "-"
        )
    );



    alterarTexto(
        "equipCompPatente",

        formatarTextoST0(
            animal.patente ??
            "novato"
        )
    );



    alterarTexto(
        "equipCompVinculo",

        formatarTextoST0(
            animal.vinculo ??
            "aceitacao"
        )
    );



    renderEquipamentosCompanheiro(
        animal
    );



    renderCatalogoEquipamentosCompanheiro(
        animal,

        "protecao"
    );



    const selecionado =
        document.getElementById(
            "equipCompSelecionado"
        );



    if(selecionado)

        selecionado.innerHTML =

        `
        Selecione um equipamento.
        `;



    alterarTexto(
        "equipCompStatus",

        "Selecione um equipamento para instalar."
    );


}



//==================================================
// FECHAR MODAL
//==================================================

function fecharEquipamentosCompanheiro(){

    const modal =
        document.getElementById(
            "modalEquipamentosCompanheiro"
        );

    if(modal){

        modal.style.display =
            "none";

    }


    ST0.animais.equipamentoSelecionado =
        null;

    ST0.animais.slotEquipamentoSelecionado =
        null;


    const lista =
        document.getElementById(
            "equipCompLista"
        );

    if(lista){

        lista.innerHTML =
            "";

    }


    const painel =
        document.getElementById(
            "equipCompSelecionado"
        );

    if(painel){

        painel.innerHTML =

        `
        Selecione um equipamento.
        `;

    }


    const status =
        document.getElementById(
            "equipCompStatus"
        );

    if(status){

        status.textContent =

            "Nenhum equipamento selecionado.";

    }

}
/*==================================================
EQUIPAMENTOS DE COMPANHEIROS
PARTE 2/4
RENDERIZAÇÃO
==================================================*/



//==================================================
// SELECIONAR SLOT
//==================================================
function selecionarSlotEquipamentoCompanheiro(slot){

    garantirAnimais();


    const index =
        ST0.animais.selecionado;


    if(index == null)
        return;



    const animal =
        ST0.animais.companheiros[index];


    if(!animal)
        return;



    garantirEquipamentosCompanheiro(
        animal
    );



    ST0.animais.slotEquipamentoSelecionado =
        slot;



    const equipamento =

        animal.equipamentos?.[slot]
        ??
        null;



    ST0.animais.equipamentoSelecionado =

        equipamento?.uid
        ??
        null;



    /*==================================================
    ATUALIZA SLOTS
    ==================================================*/

    renderEquipamentosCompanheiro(
        animal
    );



    /*==================================================
    ATUALIZA CATÁLOGO
    ==================================================*/

    renderCatalogoEquipamentosCompanheiro(
        animal,
        slot
    );



    const painel =
        document.getElementById(
            "equipCompSelecionado"
        );



    if(painel){


        if(equipamento){


            const bonus =

                equipamento.bonus

                ?

                Object.entries(
                    equipamento.bonus
                )

                .map(([nome,valor])=>

                    `
                    <div class="equipComp-info">

                        <strong>

                            ${formatarTextoST0(nome)}

                        </strong>

                        <span>

                            ${valor}

                        </span>

                    </div>
                    `

                )

                .join("")

                :

                `
                <div class="equipComp-info">

                    <span>

                        Nenhum bônus.

                    </span>

                </div>
                `;



            const compatibilidade =

                equipamento.compatibilidade?.length

                ?

                equipamento.compatibilidade

                .map(tipo=>

                    `
                    <span class="mods-item-chip">

                        ${formatarTextoST0(tipo)}

                    </span>
                    `

                )

                .join("")

                :

                `
                <span class="mods-item-chip">

                    Todos

                </span>
                `;



            painel.innerHTML =


            `
            <div class="mods-item-header">


                <strong>

                    ${equipamento.nome}

                </strong>


                <span class="mods-item-tag">

                    ${formatarTextoST0(
                        equipamento.tipoEquipamento
                    )}

                </span>


            </div>



            <div class="mods-item-desc">

                ${equipamento.descricao}

            </div>



            <div class="mods-item-section">


                <label>

                    Bônus

                </label>


                ${bonus}


            </div>



            <div class="mods-item-section">


                <label>

                    Compatibilidade

                </label>


                <div class="mods-item-comp">

                    ${compatibilidade}

                </div>


            </div>

            `;


        }

        else{


            painel.innerHTML =


            `
            <div class="equipComp-vazio">


                <h3>

                    ${formatarTextoST0(slot)}

                </h3>


                <p>

                    Nenhum equipamento equipado neste slot.

                    <br><br>

                    Selecione um equipamento no catálogo.

                </p>


            </div>

            `;


        }

    }



    alterarTexto(

        "equipCompStatus",

        equipamento

        ?

        `${formatarTextoST0(slot)}: ${equipamento.nome}`

        :

        `Slot ativo: ${formatarTextoST0(slot)}.`

    );

}

//==================================================
// SELECIONAR EQUIPAMENTO
//==================================================

function selecionarEquipamentoCompanheiro(uid){

    garantirAnimais();

    const index =
        ST0.animais.selecionado;

    if(index == null)
        return;

    const animal =
        ST0.animais.companheiros[index];

    if(!animal)
        return;

    const equipamento =

        (
            ST0.animais.equipamentos
            ??
            []
        )

        .find(eq=>

            eq.uid===uid

        );

    if(!equipamento)
        return;

    ST0.animais.equipamentoSelecionado =
        uid;

    renderCatalogoEquipamentosCompanheiro(

        animal,

        ST0.animais.slotEquipamentoSelecionado

    );



    const bonus =

        equipamento.bonus

        ?

        Object.entries(
            equipamento.bonus
        )

        .map(([nome,valor])=>

            `
            <div class="equipComp-info">

                <strong>

                    ${formatarTextoST0(nome)}

                </strong>

                <span>

                    ${valor}

                </span>

            </div>
            `

        )

        .join("")

        :

        `
        <div class="equipComp-info">

            <span>

                Nenhum bônus.

            </span>

        </div>
        `;



    const compatibilidade =

        equipamento.compatibilidade?.length

        ?

        equipamento.compatibilidade

        .map(tipo=>

            `
            <span class="mods-item-chip">

                ${formatarTextoST0(tipo)}

            </span>
            `

        )

        .join("")

        :

        `
        <span class="mods-item-chip">

            Todos

        </span>
        `;



    const painel =

        document.getElementById(

            "equipCompSelecionado"

        );



    if(painel){

        painel.innerHTML =

        `
        <div class="mods-item-header">

            <strong>

                ${equipamento.nome}

            </strong>

            <span class="mods-item-tag">

                ${formatarTextoST0(
                    equipamento.tipoEquipamento
                )}

            </span>

        </div>

        <div class="mods-item-desc">

            ${equipamento.descricao}

        </div>

        <div class="mods-item-section">

            <label>

                Bônus

            </label>

            ${bonus}

        </div>

        <div class="mods-item-section">

            <label>

                Compatibilidade

            </label>

            <div class="mods-item-comp">

                ${compatibilidade}

            </div>

        </div>
        `;

    }



    alterarTexto(

        "equipCompStatus",

        `${equipamento.nome} selecionado.`

    );

}

//==================================================
// RENDERIZAR CATÁLOGO
//==================================================
function renderCatalogoEquipamentosCompanheiro(
    animal,
    categoria
){

    const lista =
        document.getElementById(
            "equipCompLista"
        );

    if(
        !lista ||
        !animal
    )
        return;

    garantirAnimais();

    const busca =

        (
            document
            .getElementById(
                "buscarEquipComp"
            )
            ?.value
            ??
            ""
        )

        .trim()

        .toLowerCase();

    const equipamentos =

        (
            ST0.animais.equipamentos
            ??
            []
        )

        .filter(eq=>

            eq.tipo==="equipamento"

        )

        .filter(eq=>

            eq.tipoEquipamento===categoria

        )

        .filter(eq=>

            !eq.compatibilidade ||

            eq.compatibilidade.includes(
                animal.subcategoria
            )

        )

        .filter(eq=>

            !busca ||

            eq.nome
            .toLowerCase()
            .includes(
                busca
            )

        );

    if(!equipamentos.length){

        lista.innerHTML =

        `
        <div class="mods-empty">

            Nenhum equipamento disponível.

        </div>
        `;

        return;

    }

    lista.innerHTML =

    equipamentos.map(eq=>{

        const ativo =

            ST0.animais.equipamentoSelecionado===eq.uid

            ?

            " selecionado"

            :

            "";



        const bonus =

            eq.bonus

            ?

            Object.entries(eq.bonus)

            .map(([atributo,valor])=>

                `
                <div class="mods-item-bonus">

                    + ${formatarTextoST0(atributo)} ${valor}

                </div>
                `

            )

            .join("")

            :

            `<div class="mods-item-bonus">Nenhum bônus.</div>`;



        const compatibilidade =

            eq.compatibilidade?.length

            ?

            eq.compatibilidade

            .map(tipo=>

                `
                <span class="mods-item-chip">

                    ${formatarTextoST0(tipo)}

                </span>
                `

            )

            .join("")

            :

            `
            <span class="mods-item-chip">

                Todos

            </span>
            `;



        return`

        <div
        class="mods-item${ativo}"
        data-uid="${eq.uid}"
        onclick="selecionarEquipamentoCompanheiro('${eq.uid}')">

            <div class="mods-item-header">

                <strong>

                    ${eq.nome}

                </strong>

                <span class="mods-item-tag">

                    ${formatarTextoST0(eq.tipoEquipamento)}

                </span>

            </div>

            <div class="mods-item-desc">

                ${eq.descricao}

            </div>

            <div class="mods-item-section">

                <label>

                    Bônus

                </label>

                ${bonus}

            </div>

            <div class="mods-item-section">

                <label>

                    Compatibilidade

                </label>

                <div class="mods-item-comp">

                    ${compatibilidade}

                </div>

            </div>

        </div>

        `;

    }).join("");

}
/*==================================================
EQUIPAMENTOS DE COMPANHEIROS
PARTE 4/4
EVENTOS
==================================================*/


//==================================================
// ABRIR
//==================================================

document
.getElementById(
    "btnEquipamentosAnimal"
)
?.addEventListener(
    "click",
    abrirEquipamentosCompanheiro
);


//==================================================
// FECHAR
//==================================================

document
.getElementById(
    "btnFecharEquipComp"
)
?.addEventListener(
    "click",
    fecharEquipamentosCompanheiro
);

document
.getElementById(
    "btnCancelarEquipComp"
)
?.addEventListener(
    "click",
    fecharEquipamentosCompanheiro
);


//==================================================
// EQUIPAR
//==================================================

document
.getElementById(
    "btnEquiparEquipComp"
)
?.addEventListener(
    "click",
    equiparEquipamentoCompanheiro
);


//==================================================
// REMOVER
//==================================================

document
.getElementById(
    "btnRemoverEquipComp"
)
?.addEventListener(
    "click",
    removerEquipamentoCompanheiro
);


//==================================================
// PESQUISA
//==================================================

document
.getElementById(
    "buscarEquipComp"
)
?.addEventListener(
    "input",
    ()=>{

        const index =
            ST0.animais.selecionado;

        if(index == null)
            return;

        const animal =
            ST0.animais.companheiros[
                index
            ];

        if(!animal)
            return;

        renderCatalogoEquipamentosCompanheiro(

            animal,

            ST0.animais
            .slotEquipamentoSelecionado
            ??
            "protecao"

        );

    }
);


//==================================================
// FECHAR CLICANDO FORA
//==================================================

document
.getElementById(
    "modalEquipamentosCompanheiro"
)
?.addEventListener(
    "click",
    e=>{

        if(
            e.target.id ===
            "modalEquipamentosCompanheiro"
        ){

            fecharEquipamentosCompanheiro();

        }

    }
);
//==================================================
// EQUIPAR EQUIPAMENTO
//==================================================
function equiparEquipamentoCompanheiro(){

    garantirAnimais();

    const index =
        ST0.animais.selecionado;

    if(index == null)
        return;

    const animal =
        ST0.animais.companheiros[index];

    if(!animal)
        return;

    garantirEquipamentosCompanheiro(
        animal
    );

    const slot =
        ST0.animais.slotEquipamentoSelecionado;

    if(!slot){

        alert(
            "Selecione um slot."
        );

        return;

    }

    const uid =
        ST0.animais.equipamentoSelecionado;

    if(!uid){

        alert(
            "Selecione um equipamento."
        );

        return;

    }

    ST0.animais.equipamentos ??= [];

    const inventario =
        ST0.animais.equipamentos;

    const indice =
        inventario.findIndex(
            eq=>eq.uid===uid
        );

    if(indice===-1){

        alert(
            "Equipamento não encontrado."
        );

        return;

    }

    const equipamento =
        inventario[indice];

    if(
        equipamento.tipoEquipamento!==slot
    ){

        alert(
            "Este equipamento pertence a outro slot."
        );

        return;

    }

    if(

        equipamento.compatibilidade &&

        !equipamento.compatibilidade.includes(
            animal.subcategoria
        )

    ){

        alert(
            "Equipamento incompatível com este companheiro."
        );

        return;

    }

    const antigo =
        animal.equipamentos[slot];

    if(antigo){

        inventario.push(
            antigo
        );

    }

    animal.equipamentos[slot] =
        equipamento;

    inventario.splice(
        indice,
        1
    );

    ST0.animais.equipamentoSelecionado =
        null;

    salvarAnimais();

    renderFichaAnimal();

    renderEquipamentosCompanheiro(
        animal
    );

    renderCatalogoEquipamentosCompanheiro(
        animal,
        slot
    );

    alterarTexto(
        "equipCompStatus",
        `${equipamento.nome} equipado com sucesso.`
    );

    const painel =
        document.getElementById(
            "equipCompSelecionado"
        );

    if(painel)

        painel.innerHTML =
            "Selecione um equipamento.";

}
function removerEquipamentoCompanheiro(){

    garantirAnimais();

    const index =
        ST0.animais.selecionado;

    if(index == null)
        return;

    const animal =
        ST0.animais.companheiros[index];

    if(!animal)
        return;

    garantirEquipamentosCompanheiro(
        animal
    );

    const slot =
        ST0.animais.slotEquipamentoSelecionado;

    if(!slot)
        return;

    const equipamento =
        animal.equipamentos[slot];

    if(!equipamento)
        return;

    ST0.animais.equipamentos ??= [];

    ST0.animais.equipamentos.push(
        equipamento
    );

    animal.equipamentos[slot] =
        null;

    salvarAnimais();

    renderFichaAnimal();

    renderEquipamentosCompanheiro(
        animal
    );

    renderCatalogoEquipamentosCompanheiro(
        animal,
        slot
    );

    alterarTexto(
        "equipCompStatus",
        "Equipamento removido."
    );

    const painel =
        document.getElementById(
            "equipCompSelecionado"
        );

    if(painel)

        painel.innerHTML =
            "Selecione um equipamento.";

}
// =====================================================
// BONUS
// =====================================================

function renderBonusCompanheiro(animal){

    const box =
        document.getElementById(
            "listaBonusAnimal"
        );


    if(!box)
        return;



    const bonus =
        animal.bonus ?? {};



    const chaves =
        Object.keys(bonus);



    if(!chaves.length){

        box.innerHTML =
        `
        <div class="linhaInfo">
            Nenhum bônus.
        </div>
        `;


        return;

    }



    box.innerHTML =

    chaves.map(b=>`

        <div class="linhaInfo">

            <strong>
                ${b}
            </strong>


            <p>
                ${bonus[b]}
            </p>

        </div>

    `).join("");

}


// =====================================================
// ATUALIZAR IMAGEM COMPANHEIRO
// =====================================================
function atualizarImagemAnimal(animal){

    const foto =
        document.getElementById(
            "companheiroFoto"
        );


    if(!foto)
        return;



    foto.className =
        "companheiroFoto";



    if(animal?.patente){

        foto.classList.add(
            "rank-" +
            String(
                animal.patente
            ).toLowerCase()
        );

    }



    if(animal?.ativo){

        foto.classList.add(
            "animal-ativo"
        );

    }



    if(animal?.imagem){

        foto.innerHTML =
        `
        <img
        src="${animal.imagem}"
        alt="${animal.nome || "Companheiro"}">
        `;

    }
    else{

        foto.innerHTML =
            "🐾";

    }

}
/*==================================================
LIMPAR FICHA
==================================================*/

function limparFichaAnimal(){

    [
        "companheiroNome",
        "companheiroEspecie",
        "companheiroCategoria",
        "companheiroTipo",
        "companheiroPorte",
        "companheiroVinculo",
        "companheiroNivel",
        "companheiroXP",
        "companheiroDescricao"
    ].forEach(id=>{

        alterarTexto(id,"-");

    });

    const foto =
        document.getElementById("companheiroFoto");

    if(foto)
        foto.innerHTML="🐾";

    const bonus =
        document.getElementById("companheiroBonus");

    if(bonus)
        bonus.innerHTML="Nenhum bônus.";

}

/*==================================================
ALTERAR TEXTO
==================================================*/

function alterarTexto(id,texto){

    const el =
        document.getElementById(id);

    if(el)
        el.textContent = texto ?? "-";

}

/*==================================================
BOTÃO ATIVO
==================================================*/

function atualizarBotaoAtivo(){

    const btn =
        document.getElementById("btnAtivarAnimal");

    if(!btn)
        return;

    const animal =
        getAnimalSelecionado();

    if(!animal){

        btn.disabled=true;

        return;

    }

    btn.disabled=false;

    btn.textContent =
        animal.ativo

        ?

        "REMOVER ATIVO"

        :

        "DEFINIR ATIVO";

}

/*==================================================
ATIVAR
==================================================*/

function alternarAnimalAtivo(){

    const animal =
        getAnimalSelecionado();

    if(!animal)
        return;

    ST0.animais.companheiros
    .forEach(a=>a.ativo=false);

    if(ST0.animais.ativo===ST0.animais.selecionado){

        ST0.animais.ativo=null;

    }

    else{

        animal.ativo=true;

        ST0.animais.ativo=
            ST0.animais.selecionado;

    }

    salvarAnimais();

    renderAnimais();

}

/*==================================================
DISPENSAR COMPANHEIRO
==================================================*/
let animalParaDispensar = null;

function dispensarAnimal(){

    garantirAnimais();


    const index =
        ST0.animais.selecionado;


    if(index == null){

        mostrarPopupCompanheiro(
            "Nenhum companheiro selecionado."
        );

        return;

    }


    if(!ST0.animais.companheiros[index])
        return;


    abrirConfirmacaoDispensa(index);

}





function abrirConfirmacaoDispensa(index){

    const animal =
        ST0.animais.companheiros[index];


    if(!animal)
        return;



    animalParaDispensar =
        index;



    const nome =
        document.getElementById(
            "dispensaNomeAnimal"
        );


    const especie =
        document.getElementById(
            "dispensaEspecieAnimal"
        );


    const imagem =
        document.getElementById(
            "dispensaImagemAnimal"
        );



    if(nome)
        nome.textContent =
            animal.nome;



    if(especie)
        especie.textContent =
            animal.especie || "-";



    if(imagem){

        if(animal.imagem){

            imagem.innerHTML =
            `
            <img
            src="${animal.imagem}"
            alt="${animal.nome}">
            `;

        }
        else{

            imagem.textContent =
                animal.icone || "🐾";

        }

    }



    document
    .getElementById(
        "modalDispensaAnimal"
    )
    ?.classList.add(
        "ativo"
    );

}





function fecharConfirmacaoDispensa(){

    document
    .getElementById(
        "modalDispensaAnimal"
    )
    ?.classList.remove(
        "ativo"
    );


    animalParaDispensar =
        null;

}

/*==================================================
EVENTOS COMPANHEIROS
==================================================*/

document.addEventListener(
"DOMContentLoaded",
()=>{


document
.getElementById(
"btnAtivarAnimal"
)
?.addEventListener(
"click",
alternarAnimalAtivo
);



document
.getElementById(
"btnDispensarAnimal"
)
?.addEventListener(
"click",
dispensarAnimal
);



document
.getElementById(
"confirmarDispensa"
)
?.addEventListener(
"click",
()=>{

document
.getElementById("btnRemoverEquipComp")
?.addEventListener(
"click",
()=>{

    const slot=
    document
    .querySelector(".equipComp-slot.ativo")
    ?.dataset.slot;


    if(slot)
        removerEquipamentoCompanheiro(slot);

});

if(animalParaDispensar == null)
return;



const animal =
ST0.animais.companheiros[
animalParaDispensar
];



if(!animal)
return;



const eraAtivo =
ST0.animais.ativo === animalParaDispensar;



ST0.animais.companheiros.splice(
animalParaDispensar,
1
);



ST0.animais.selecionado =
null;



if(eraAtivo){

ST0.animais.ativo =
null;

}
else if(
ST0.animais.ativo >
animalParaDispensar
){

ST0.animais.ativo--;

}



salvarAnimais();

renderAnimais();

fecharConfirmacaoDispensa();



mostrarPopupCompanheiro(
`
<b>COMPANHEIRO DISPENSADO</b>
<br><br>
${animal.nome}
<br>
Removido do registro operacional.
`
);


});





document
.getElementById(
"cancelarDispensa"
)
?.addEventListener(
"click",
fecharConfirmacaoDispensa
);


});
/*==================================================
MODAL EDITAR COMPANHEIRO
==================================================*/


let animalEditando = null;



/*==================================================
ABRIR MODAL
==================================================*/
function abrirModalAnimal(){

    const animal =
        getAnimalSelecionado();


    if(!animal)
        return;



    animalEditando = animal;



    const nome =
        document.getElementById(
            "editarAnimalNome"
        );


    const especie =
        document.getElementById(
            "editarAnimalEspecie"
        );


    const categoria =
        document.getElementById(
            "editarAnimalCategoria"
        );


    const descricao =
        document.getElementById(
            "editarAnimalDescricao"
        );



    if(nome)
        nome.value =
            animal.nomePersonalizado ||
            animal.nome ||
            "";



    if(especie)
        especie.value =
            animal.especie ||
            "";



    if(categoria)
        categoria.value =
            animal.categoria ||
            "";



    if(descricao)
        descricao.value =
            animal.descricao ||
            "";



    atualizarPreviewAnimal();



    document
    .getElementById(
        "modalEditarAnimal"
    )
    ?.classList.add(
        "ativo"
    );

}





/*==================================================
FECHAR MODAL
==================================================*/


function fecharModalAnimal(){

    document
    .getElementById(
        "modalEditarAnimal"
    )
    ?.classList.remove(
        "ativo"
    );


    animalEditando = null;

}

/*==================================================
ATUALIZAR PREVIEW
==================================================*/
function atualizarPreviewAnimal(){

    if(!animalEditando)
        return;


    const animal =
        animalEditando;



    const nome =
        document
        .getElementById(
            "editarAnimalNome"
        )
        ?.value
        .trim();



    const imagem =
        animal.imagem || "";



    const nomePreview =
        document.getElementById(
            "modalAnimalNome"
        );


    if(nomePreview)
        nomePreview.textContent =
            nome ||
            animal.nome ||
            "-";



    const especie =
        document.getElementById(
            "modalAnimalEspecie"
        );


    if(especie)
        especie.textContent =
            animal.especie ||
            "-";



    const foto =
        document.getElementById(
            "previewImagemAnimal"
        );


    if(!foto)
        return;



    foto.innerHTML =
        imagem
        ?
        `
        <img 
        src="${imagem}"
        alt="${animal.nome}">
        `
        :
        "🐾";

}





/*==================================================
UPLOAD FOTO
==================================================*/

function adicionarFotoAnimal(){


    const input =
        document.getElementById(
            "inputFotoAnimal"
        );


    if(!input)
        return;



    input.onchange =
    function(e){


        const arquivo =
            e.target.files[0];


        if(!arquivo)
            return;



        const leitor =
            new FileReader();



        leitor.onload =
        function(evento){


            animalEditando.imagem =
                evento.target.result;



            atualizarPreviewAnimal();


        };



        leitor.readAsDataURL(
            arquivo
        );


    };


    input.click();

}





/*==================================================
SALVAR EDIÇÃO
==================================================*/

function salvarEdicaoAnimal(){


    if(!animalEditando)
        return;



    const animal =
        animalEditando;



    const nome =
        document
        .getElementById(
            "editarAnimalNome"
        )
        ?.value
        .trim();



    const especie =
        document
        .getElementById(
            "editarAnimalEspecie"
        )
        ?.value
        .trim();



    const categoria =
        document
        .getElementById(
            "editarAnimalCategoria"
        )
        ?.value;



    const descricao =
        document
        .getElementById(
            "editarAnimalDescricao"
        )
        ?.value
        .trim();





    animal.nomePersonalizado =
        nome ||
        animal.nome;



    animal.especie =
        especie;



    animal.categoria =
        categoria;



    animal.descricao =
        descricao;



    salvarAnimais();



    fecharModalAnimal();



    renderAnimais();



    renderFichaAnimal();



    mostrarPopupST0?.(
        "Companheiro atualizado."
    );

}

/*==================================================
EVENTOS
==================================================*/
document.addEventListener(
"DOMContentLoaded",
()=>{


document
.getElementById(
"btnEditarAnimal"
)
?.addEventListener(
"click",
abrirModalAnimal
);



document
.getElementById(
"fecharModalEditar"
)
?.addEventListener(
"click",
fecharModalAnimal
);



document
.getElementById(
"salvarAnimal"
)
?.addEventListener(
"click",
salvarEdicaoAnimal
);





const btnFoto =
document.getElementById(
"btnTrocarFotoAnimal"
);



const inputFoto =
document.getElementById(
"input-foto-animal"
);



btnFoto
?.addEventListener(
"click",
()=>{

inputFoto?.click();

});





inputFoto
?.addEventListener(
"change",
function(e){


const arquivo =
e.target.files[0];


if(!arquivo)
return;



const leitor =
new FileReader();



leitor.onload =
function(evento){


if(animalEditando){

animalEditando.imagem =
evento.target.result;


}



atualizarPreviewAnimal();



};


leitor.readAsDataURL(
arquivo
);


});





document
.getElementById(
"editarAnimalNome"
)
?.addEventListener(
"input",
atualizarPreviewAnimal
);



});


/*==================================================
PROMOVER COMPANHEIRO
==================================================*/
function promoverCompanheiro(index){

    garantirAnimais();

    const animal =
        ST0.animais.companheiros[index];


    if(!animal){

        console.warn(
            "Companheiro não encontrado."
        );

        return false;

    }


    console.log(
        "[ST0] Promovendo:",
        animal
    );


    animal.atributos ??=
        atributosBaseCompanheiro();


    const atual =
        PATENTES_COMPANHEIROS.indexOf(
            animal.patente
        );


    if(atual === -1){

        animal.patente =
            "novato";

        salvarAnimais();

        renderFichaAnimal();

        return false;

    }


    if(
        atual >=
        PATENTES_COMPANHEIROS.length - 1
    ){

        mostrarPopupCompanheiro(
            `
            <b>PATENTE MÁXIMA</b>
            <br><br>
            ${animal.nome}
            <br>
            Já atingiu o limite operacional.
            `
        );

        return false;

    }


    const patenteAntiga =
        animal.patente;


    const novaPatente =
        PATENTES_COMPANHEIROS[
            atual + 1
        ];


    animal.patente =
        novaPatente;


    const atributo =
        escolherAtributoPromocao(
            animal
        );


    const antigo =
        animal.atributos[atributo];


    const novo =
        aumentarDado(
            antigo
        );


    animal.atributos[atributo] =
        novo;


    console.log(
        "[ST0] Evolução:",
        atributo,
        antigo,
        "→",
        novo
    );


    alterarTexto(
        "companheiroPatente",
        animal.patente
    );


    alterarTexto(
        "companheiroSlotsTreinamento",
        `${animal.treinamentos?.length ?? 0} / ${getSlotsTreinamentoCompanheiro(animal)}`
    );


    salvarAnimais();

    renderFichaAnimal();

    renderListaAnimais();


    mostrarPopupCompanheiro(
        `
        <b>PROMOÇÃO DE COMPANHEIRO</b>
        <br><br>
        ${animal.nome}
        <br>
        <strong>
        ${patenteAntiga}
        →
        ${novaPatente}
        </strong>
        <br><br>
        ALTERAÇÃO:
        <br>
        ${atributo.toUpperCase()}
        <br>
        ${antigo}
        →
        ${novo}
        <br><br>
        SLOTS DE TREINAMENTO:
        <br>
        ${getSlotsTreinamentoCompanheiro(animal)}
        `
    );


    return true;

}





document
.getElementById(
    "btnPromoverAnimal"
)
?.addEventListener(
    "click",
    ()=>{

        const index =
            ST0.animais.selecionado;


        if(index == null)
            return;


        promoverCompanheiro(index);

    }
);


//================================
// SISTEMA DE VÍNCULO COMPANHEIRO
//================================


const VINCULOS_COMPANHEIROS = [

    "aceitacao",

    "confianca",

    "lealdade",

    "parceria"

];




//================================
// FORMATAR VÍNCULO
//================================


const NOMES_VINCULO_COMPANHEIRO = {

    aceitacao:
        "Aceitação",

    confianca:
        "Confiança",

    lealdade:
        "Lealdade",

    parceria:
        "Parceria"

};


function formatarVinculoCompanheiro(
    vinculo
){

    return (

        NOMES_VINCULO_COMPANHEIRO[
            vinculo
        ]

        ??

        "Aceitação"

    );

}

function abrirInfoVinculo(){

    mostrarModalST0(
    `
    <div class="infoST0">

        <h2>
        SISTEMA DE VÍNCULO
        </h2>


        <p>
        O vínculo representa a relação entre o agente e seu companheiro.
        Quanto maior o vínculo, maior a confiança e as capacidades liberadas.
        </p>



        <hr>



        <h3>
        ACEITAÇÃO
        </h3>

        <p>
        O animal reconhece o agente como alguém seguro.
        Permite comandos básicos e treinamento inicial.
        </p>



        <h3>
        CONFIANÇA
        </h3>

        <p>
        O animal segue suas ordens mesmo em situações de pressão.
        </p>



        <h3>
        LEALDADE
        </h3>

        <p>
        O animal coloca a proteção do agente acima dos próprios instintos.
        </p>



        <h3>
        PARCERIA
        </h3>

        <p>
        Agente e companheiro atuam como uma única unidade.
        </p>


    </div>
    `
    );

}
document
.getElementById(
    "btnInfoVinculo"
)
?.addEventListener(
    "click",
    ()=>{

        document
        .getElementById(
            "modalInfoVinculo"
        )
        .classList.add(
            "ativo"
        );

    }
);

document
.getElementById(
    "fecharInfoVinculo"
)
?.addEventListener(
    "click",
    fecharModalInfoVinculo
);

document.addEventListener(
    "keydown",
    (e)=>{

        if(
            e.key === "Escape" &&
            document
                .getElementById("modalInfoVinculo")
                ?.classList.contains("ativo")
        ){

            fecharModalInfoVinculo();

        }

    }
);

function fecharModalInfoVinculo(){

    document
    .getElementById(
        "modalInfoVinculo"
    )
    .classList.remove(
        "ativo"
    );

}

//================================
// PROMOVER VÍNCULO
//================================

function promoverVinculoCompanheiro(index){

    garantirAnimais();


    const animal =
        ST0.animais.companheiros[index];



    if(!animal){

        console.warn(
            "Companheiro não encontrado."
        );

        return false;

    }



    animal.vinculo ??=
        "aceitacao";



    const atual =
        VINCULOS_COMPANHEIROS.indexOf(
            animal.vinculo
        );



    if(atual === -1){

        animal.vinculo =
            "aceitacao";

        salvarAnimais();

        renderFichaAnimal();

        return false;

    }



    if(
        atual >=
        VINCULOS_COMPANHEIROS.length - 1
    ){

        mostrarPopupCompanheiro(
            `
            <b>VÍNCULO MÁXIMO</b>

            <br><br>

            ${animal.nome}

            <br>

            Já possui a conexão máxima com o agente.

            `
        );


        return false;

    }



    const antigo =
        animal.vinculo;



    const novo =
        VINCULOS_COMPANHEIROS[
            atual + 1
        ];



    animal.vinculo =
        novo;



    salvarAnimais();



    renderFichaAnimal();

    renderListaAnimais();



    mostrarPopupCompanheiro(
        `
        <b>EVOLUÇÃO DE VÍNCULO</b>

        <br><br>

        ${animal.nome}

        <br><br>

        <strong>

        ${formatarVinculoCompanheiro(
            antigo
        )}

        →

        ${formatarVinculoCompanheiro(
            novo
        )}

        </strong>

        `
    );



    return true;

}



//================================
// GET VÍNCULO ATUAL
//================================

function getVinculoCompanheiro(
    animal
){

    if(!animal)
        return "aceitacao";


    return (
        animal.vinculo
        ??
        "aceitacao"
    );

}



//================================
// NÍVEL NUMÉRICO DO VÍNCULO
//================================

function getNivelVinculoCompanheiro(
    animal
){

    const vinculo =
        getVinculoCompanheiro(
            animal
        );


    const nivel =
        VINCULOS_COMPANHEIROS.indexOf(
            vinculo
        );


    return nivel < 0
        ?
        1
        :
        nivel + 1;

}



//================================
// VERIFICAR REQUISITO
//================================

function possuiVinculoCompanheiro(
    animal,
    nivel
){

    return (

        getNivelVinculoCompanheiro(
            animal
        )

        >=

        nivel

    );

}



//================================
// EVENTO BOTÃO
//================================

document
.getElementById(
    "btnPromoverVinculoAnimal"
)
?.addEventListener(
    "click",
    ()=>{

        const index =
            ST0.animais.selecionado;


        if(index == null)
            return;



        promoverVinculoCompanheiro(
            index
        );

    }
);


/*==================================================
POPUP
==================================================*/

function mostrarPopupCompanheiro(texto){

    mostrarPopupST0(
        texto
    );

}



/*==================================================
INIT
==================================================*/

function initAnimaisUI(){

    garantirAnimais();

    renderAnimais();

}

window.salvarAnimais =
    salvarAnimais;


window.carregarAnimais =
    carregarAnimais;

/*==============================================
Personalidade
===============================================*/

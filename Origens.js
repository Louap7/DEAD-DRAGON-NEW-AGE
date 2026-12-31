// =====================================================
// ST0
// ORIGENS OPERACIONAIS
// =====================================================
//
// Sistema responsável pelas origens biológicas,
// modificações e características iniciais do agente.
//
// Compatível com:
// ST0.agente.origem
// ST0.efeitos.origem
// Perfil Operacional
// Painel ST0
//
// =====================================================


const ORIGENS={

humano:{
    nome:"Humano",
    descricao:"Representantes da humanidade original. Sem alterações biológicas permanentes, dependem de treinamento, experiência e capacidade de adaptação para superar qualquer desafio.",

    bonus:{
        combate:{
            iniciativa:0,
            defesa:0,
            dano:0
        }
    },

    especializacoes:{
        atributos:{
            espirito:1
        },
        pericias:{
            escolha:1
        }
    },

    habilidade_exclusiva:{
        preparacao_tatica:{
            nome:"Preparação Tática",
            tipo:"Pré-Missão",
            efeito:"Antes de cada missão escolha uma perícia. Até o fim da missão recebe +1 nessa perícia."
        },
        resiliencia_humana:{
            nome:"Resiliência Humana",
            tipo:"Reativo",
            efeito:"Pode refazer um teste falho uma vez por missão."
        }
    },

    limitacao:{
        biologica:"Não possui vantagens biológicas naturais, dependendo exclusivamente de treinamento, equipamentos e experiência."
    }
},

humano_modificado:{
    nome:"Humano Modificado",
    descricao:"Humanos submetidos a modificacoes cibernéticos e aprimoramentos controlados. Mantêm sua humanidade, mas sacrificaram parte do próprio corpo em busca de desempenho superior.",

    bonus:{
        combate:{
            iniciativa:1,
            defesa:1
        }
    },

    especializacoes:{
        atributos:{
            vigor:1,
            agilidade:1
        },
        pericias:{
            eletronica:1,
            engenharia:1
        }
    },

    habilidade_exclusiva:{
        interface_neural:{
            nome:"Interface Neural",
            tipo:"Passivo",
            efeito:"Recebe +2 em testes para interagir com sistemas eletrônicos e pode repetir um teste de Tecnologia por missão."
        },
        corpo_reforcado:{
            nome:"Corpo Reforçado",
            tipo:"Passivo",
            efeito:"Ignora a primeira penalidade de Fadiga sofrida durante cada missão."
        }
    },

    limitacao:{
        biologica:"Campos de interferência eletromagnética podem comprometer modificacoes e sistemas internos."
    }
},

androide:{
    nome:"Androide",
    descricao:"Unidades sintéticas dotadas de inteligência artificial avançada e corpos artificiais projetados para operações de alto risco. Precisão e lógica substituem instintos humanos.",

    bonus:{
        combate:{
            defesa:2
        }
    },

    especializacoes:{
        atributos:{
            inteligencia:1,
            vigor:1
        },
        pericias:{
            eletronica:1,
            operacoes:1
        }
    },

    habilidade_exclusiva:{
        processamento_logico:{
            nome:"Processamento Lógico",
            tipo:"Passivo",
            efeito:"Pode utilizar Inteligência no lugar de Espírito em testes apropriados, a critério do Mestre."
        },
        estrutura_sintetica:{
            nome:"Estrutura Sintética",
            tipo:"Passivo",
            efeito:"Não sofre efeitos de fome, sede, doenças ou toxinas convencionais."
        }
    },

    limitacao:{
        biologica:"Não recupera Ferimentos por meios biológicos, necessitando manutenção e reparos especializados."
    }
},

clone:{
    nome:"Clone",
    descricao:"Seres humanos produzidos artificialmente através de engenharia genética. Criados para cumprir funções específicas, apresentam desenvolvimento acelerado e organismos extremamente estáveis, mas frequentemente enfrentam dúvidas sobre sua própria identidade.",

    bonus:{
        combate:{
            iniciativa:1
        }
    },

    especializacoes:{
        atributos:{
            vigor:1,
            espirito:1
        },
        pericias:{
            medicina:1,
            conhecimento:1
        }
    },

    habilidade_exclusiva:{
        memoria_genetica:{
            nome:"Memória Genética",
            tipo:"Passivo",
            efeito:"Pode repetir um teste envolvendo Conhecimento ou Medicina uma vez por missão."
        },
        organismo_estavel:{
            nome:"Organismo Estável",
            tipo:"Passivo",
            efeito:"Recebe +2 em testes para resistir a doenças, venenos e condições ambientais."
        }
    },

    limitacao:{
        biologica:"Grande parte dos clones possui origem conhecida por registros genéticos, dificultando ocultar sua verdadeira identidade."
    }
},

eco:{
    nome:"Eco",
    descricao:"Indivíduos cuja biologia entrou em ressonância permanente com a energia das Anomalias. Embora continuem humanos em sua origem, manifestam alterações únicas e uma afinidade natural com Protocolos.",

    bonus:{
        protocolos:{
            pp:1,
            foco:1
        }
    },

    especializacoes:{
        atributos:{
            espirito:1
        },
        pericias:{
            conhecimento:1,
            persuasao:1
        }
    },

    habilidade_exclusiva:{
        ressonancia:{
            nome:"Ressonância",
            tipo:"Passivo",
            efeito:"Pode repetir um teste relacionado a Protocolos uma vez por cena."
        },
        sintonia_anomala:{
            nome:"Sintonia Anômala",
            tipo:"Passivo",
            efeito:"A energia dos Protocolos responde naturalmente ao Eco, facilitando seu controle e estabilidade."
        }
    },

    limitacao:{
        biologica:"Sua ligação permanente com as Anomalias torna sua presença facilmente identificável por equipamentos especializados e desperta receio em parte da população."
    }
}

};


// =====================================================
// EXPORTAÇÃO GLOBAL
// =====================================================

window.ORIGENS = ORIGENS;
// =====================================================
// ST0
// FUNÇÕES OPERACIONAIS
// =====================================================
//
// Sistema de funções de combate e especialização.
// Compatível com:
// ST0.agente.funcao
// ST0.efeitos.funcao
// Perfil Operacional
// Painel ST0
//
// =====================================================


const BONUS_FUNCAO={

    assalto:{

        nome:"Assalto",

        descricao:"Especialista em combate direto, avanço ofensivo e eliminação rápida de ameaças.",

        bonus:{

            combate:{
                dano:1,
                iniciativa:2
            }

        },

        especializacoes:{

            atributos:{
                vigor:1
            },

            pericias:{
                luta:1,
                pontaria:1
            }

        },

        efeitos:{

            investida_tatica:{

                nome:"Investida Tática",

                tipo:"Passivo",

                efeito:"Quando se move antes de atacar, recebe +2 de dano no primeiro ataque do turno e ignora penalidades por movimento."

            }

        }

    },

   defesa:{

    nome:"Defesa",

    descricao:"Sua força está em resistir. Personagens dessa função protegem a si mesmos e aos outros, enfrentando o perigo de frente e permanecendo firmes mesmo nas situações mais difíceis.",

    bonus:{},

    especializacoes:{

        atributos:{},

        pericias:{

            luta:1,
            atletismo:1

        }

    },

    efeitos:{

        inabalavel:{

            nome:"Inabalável",

            tipo:"Passivo",

            efeito:"Uma vez por cena, reduza em 1 um Ferimento recebido."

        }

    }

},

  mobilidade:{

    nome:"Mobilidade",

    descricao:"Movimento é sua maior vantagem. Personagens dessa função utilizam velocidade, posicionamento e adaptação para controlar o ritmo dos confrontos e alcançar objetivos antes dos demais.",

    bonus:{},

    especializacoes:{

        atributos:{},

        pericias:{

            atletismo:1,
            furtividade:1

        }

    },

    efeitos:{

        em_movimento:{

            nome:"Em Movimento",

            tipo:"Passivo",

            efeito:"Sempre que se mover pelo menos metade do seu Deslocamento durante o turno, recebe 1 rerrolagem gratuita para um teste de Atletismo ou Furtividade. Essa rerrolagem pode ser utilizada até o final da cena. Você pode manter apenas 1 rerrolagem concedida por esta habilidade por vez. A partir da patente Elite, esse limite aumenta para 2."

        }

    }

},

controle:{

    nome:"Controle",

    descricao:"Protocolos são sua maior arma. Personagens dessa função dominam habilidades especiais para controlar o ritmo dos confrontos, limitar seus adversários e criar oportunidades para seus aliados.",

    bonus:{},

    especializacoes:{

        atributos:{},

        pericias:{

            conhecimento:1,
            persuasao:1

        }

    },

    efeitos:{

        dominio_protocolos:{

            nome:"Domínio de Protocolos",

            tipo:"Passivo",

            efeito:"Sempre que um Protocolo seu afetar pelo menos um alvo, recebe 1 rerrolagem gratuita para um teste de Protocolo. Essa rerrolagem pode ser utilizada até o final da cena. Você pode manter apenas 1 rerrolagem concedida por esta habilidade por vez. A partir da patente Elite, esse limite aumenta para 2."

        }

    }

},

  tecnologia:{

    nome:"Tecnologia",

    descricao:"A tecnologia é sua maior ferramenta. Personagens dessa função utilizam equipamentos, dispositivos e invenções para superar obstáculos, fortalecer aliados e obter vantagens durante qualquer situação.",

    bonus:{},

    especializacoes:{

        atributos:{},

        pericias:{

            tecnologia:1,
            conhecimento:1

        }

    },

    efeitos:{

        improviso_tecnico:{

            nome:"Improviso Técnico",

            tipo:"Passivo",

            efeito:"Sempre que utilizar um equipamento ou dispositivo durante uma cena, recebe 1 rerrolagem gratuita para um teste de Tecnologia. Essa rerrolagem pode ser utilizada até o final da cena. Você pode manter apenas 1 rerrolagem concedida por esta habilidade por vez. A partir da patente Elite, esse limite aumenta para 2."

        }

    }

},
suporte:{

    nome:"Suporte",

    descricao:"Seus aliados são sua maior força. Personagens dessa função fortalecem o grupo, recuperam recursos e mantêm a equipe preparada para superar qualquer desafio.",

    bonus:{},

    especializacoes:{

        atributos:{},

        pericias:{

            medicina:1,
            persuasao:1

        }

    },

    efeitos:{

        apoio_constante:{

            nome:"Apoio Constante",

            tipo:"Passivo",

            efeito:"Sempre que ajudar um aliado em um teste, recebe 1 rerrolagem gratuita para Medicina ou Persuasão. Essa rerrolagem pode ser utilizada até o final da cena. Você pode manter apenas 1 rerrolagem concedida por esta habilidade por vez. A partir da patente Elite, esse limite aumenta para 2."

        }

    }

},

};

// =====================================================
// EXPORTAÇÃO GLOBAL
// =====================================================

window.BONUS_FUNCAO = BONUS_FUNCAO;
// =====================================================
// NORMALIZAÇÃO DE ORIGEM
// =====================================================

function normalizarOrigem(origem){

    if(!origem)
        return "humano";

    origem =
        origem
        .toLowerCase()
        .trim()
        .replaceAll(" ","_")
        .replaceAll("-","_");

    const mapa={

        humano:
        "humano",

        humano_modificado:
        "humano_modificado",

        humano_mod:
        "humano_modificado",

        humanoaprimorado:
        "humano_modificado",

        androide:
        "androide",

        clone:
        "clone",

        eco:
        "eco"

    };

    return mapa[origem] ?? "humano";

}



// =====================================================
// NORMALIZAÇÃO DE FUNÇÃO
// =====================================================

function normalizarFuncao(funcao){

    if(!funcao)
        return "assalto";


    funcao =
    funcao
    .toLowerCase()
    .trim()
    .replaceAll(" ","_");


    const mapa = {

        assalto:
        "assalto",

        defesa:
        "defesa",

        mobilidade:
        "mobilidade",

        controle:
        "controle",

        tecnologia:
        "tecnologia",

        suporte:
        "suporte"

    };


    return mapa[funcao] || "assalto";

}



// =====================================================
// GARANTIR DADOS DO AGENTE
// =====================================================

function garantirOrigemAgente(){


    ST0.agente ??= {};


    ST0.agente.origem =
    normalizarOrigem(
        ST0.agente.origem
    );


    ST0.agente.funcao =
    normalizarFuncao(
        ST0.agente.funcao
    );


}



// =====================================================
// GARANTIR ESTRUTURA DE EFEITOS
// =====================================================

function garantirEfeitos(){

    ST0.efeitos ??= {};

    ST0.efeitos.origem ??= {};

    ST0.efeitos.funcao ??= {};

    ST0.efeitos.especializacao ??= {};

    ST0.efeitos.vantagens ??= {};

    ST0.efeitos.protocolos ??= {};

    ST0.efeitos.equipamentos ??= {};

    ST0.efeitos.companheiros ??= {};

    ST0.efeitos.condicoes ??= {};

    ST0.efeitos.final ??= {};

}



// =====================================================
// RESETAR EFEITOS
// =====================================================
function resetEfeitos(){

    ST0.efeitos={

        origem:{},

        funcao:{},

        especializacao:{},

        vantagens:{},

        protocolos:{},

        equipamentos:{},

        companheiros:{},

        condicoes:{},

        final:{}

    };

}


// =====================================================
// APLICAR ORIGEM
// =====================================================

function aplicarOrigem(){

    garantirEfeitos();

    const dados =
        ORIGENS[
            ST0.agente.origem
        ];

    if(!dados)
        return;

    ST0.efeitos.origem = {

        tipo:"Origem",

        fonte:dados.nome,

        bonus:
        structuredClone(
            dados.bonus || {}
        ),

        especializacoes:
        structuredClone(
            dados.especializacoes || {}
        ),

        habilidades:
        structuredClone(
            dados.habilidade_exclusiva || {}
        ),

        limitacao:
        structuredClone(
            dados.limitacao || {}
        )

    };

}

// =====================================================
// APLICAR FUNÇÃO
// =====================================================

function aplicarBonusFuncao(){

    garantirEfeitos();

    const dados =
        BONUS_FUNCAO[
            ST0.agente.funcao
        ];

    if(!dados)
        return;

    ST0.efeitos.funcao = {

        tipo:"Função",

        fonte:dados.nome,

        bonus:
        structuredClone(
            dados.bonus || {}
        ),

        especializacoes:
        structuredClone(
            dados.especializacoes || {}
        ),

        habilidades:
        structuredClone(
            dados.efeitos || {}
        )

    };
window.atualizarEstado?.();
}


// =====================================================
// SOMAR EFEITOS
// =====================================================

function mesclarEfeitos(destino,origem){

    if(!origem)
        return;

    destino._fontes ??= {};

    //==================================
    // BONUS
    //==================================

    const bonus=

        origem.bonus ??

        Object.fromEntries(

            Object.entries(origem).filter(

                ([k])=>

                    ![
                        "tipo",
                        "fonte",
                        "_fontes",
                        "especializacoes",
                        "habilidades",
                        "descricao",
                        "limitacao"
                    ].includes(k)

            )

        );

    for(const categoria in bonus){

        destino[categoria] ??= {};

        destino._fontes[categoria] ??= {};

        for(const chave in bonus[categoria]){

            const valor=
                Number(
                    bonus[categoria][chave]
                ) || 0;

            destino[categoria][chave]=
                (destino[categoria][chave]||0)
                + valor;

            destino._fontes[categoria][chave] ??= [];

            destino._fontes[categoria][chave].push({

                valor,

                tipo:origem.tipo,

                fonte:origem.fonte

            });

        }

    }

    //==================================
    // ESPECIALIZAÇÕES
    //==================================

    if(origem.especializacoes){

        for(const categoria in origem.especializacoes){

            destino[categoria] ??= {};

            destino._fontes[categoria] ??= {};

            for(const chave in origem.especializacoes[categoria]){

                const valor=
                    Number(
                        origem.especializacoes[categoria][chave]
                    ) || 0;

                destino[categoria][chave]=
                    (destino[categoria][chave]||0)
                    + valor;

                destino._fontes[categoria][chave] ??= [];

                destino._fontes[categoria][chave].push({

                    valor,

                    tipo:origem.tipo,

                    fonte:origem.fonte

                });

            }

        }

    }

}


// =====================================================
// CALCULO FINAL DOS EFEITOS
// =====================================================

function calcularEfeitosFinais(){

    garantirEfeitos();

    ST0.efeitos.final = {};

    //==================================
    // ORIGEM
    //==================================

    mesclarEfeitos(

        ST0.efeitos.final,

        ST0.efeitos.origem

    );

    //==================================
    // FUNÇÃO
    //==================================

    mesclarEfeitos(

        ST0.efeitos.final,

        ST0.efeitos.funcao

    );

    //==================================
    // ESPECIALIZAÇÃO
    //==================================

    mesclarEfeitos(

        ST0.efeitos.final,

        ST0.efeitos.especializacao

    );

    //==================================
    // VANTAGENS
    //==================================

    mesclarEfeitos(

        ST0.efeitos.final,

        ST0.efeitos.vantagens

    );

    //==================================
    // PROTOCOLOS
    //==================================

    mesclarEfeitos(

        ST0.efeitos.final,

        ST0.efeitos.protocolos

    );

    //==================================
    // EQUIPAMENTOS
    //==================================

    mesclarEfeitos(

        ST0.efeitos.final,

        ST0.efeitos.equipamentos

    );
    console.log("ORIGEM",ST0.efeitos.origem);
console.log("FUNÇÃO",ST0.efeitos.funcao);
console.log("PROTOCOLOS",ST0.efeitos.protocolos);
console.log("FINAL",ST0.efeitos.final);
window.atualizarEstado?.();
}



// =====================================================
// ATUALIZADOR GERAL DO AGENTE
// =====================================================
function atualizarAgenteOperacional(){

    garantirOrigemAgente();

    resetEfeitos();

    aplicarOrigem();

    aplicarBonusFuncao();

    aplicarEspecializacao();

    aplicarEfeitosVantagens?.();

    atualizarBonusProtocolos?.();

    calcularEfeitosFinais();

    // o bônus de atributo muda o custo das perícias
    iniciarPericias?.();

    atualizarPainelPericias?.();

    atualizarPainelOperacional?.();

    salvarAgente?.();

}

function formatarNomeExibicao(nome){

    if(!nome)
        return "";


    const nomes={

        forca:"Força",
        agilidade:"Agilidade",
        vigor:"Vigor",
        inteligencia:"Inteligência",
        presenca:"Presença",

        operacoes:"Operações",
        percepcao:"Percepção",
        especializacao:"Especialização"

    };


    nome =
        nome.toLowerCase();


    if(nomes[nome])
        return nomes[nome];


    return nome
        .replaceAll("_"," ")
        .replace(/\b\w/g,
            l=>l.toUpperCase()
        );

}


// =====================================================
// PAINEL OPERACIONAL ST0
// =====================================================
function atualizarPainelOperacional(){

    console.log("Painel atualizado");

    if(!ST0.agente)
        return;


    garantirOrigemAgente();


    const funcao =
        BONUS_FUNCAO[ST0.agente.funcao];

    const origem =
        ORIGENS[ST0.agente.origem];

    const especializacao =
        ESPECIALIZACOES[ST0.agente.especializacao];


    if(!funcao || !origem)
        return;



    // IDENTIFICAÇÃO

    const painelFuncao =
        document.getElementById("painel-funcao");

    if(painelFuncao)
        painelFuncao.textContent =
            especializacao
            ?
            `${funcao.nome.toUpperCase()} • ${especializacao.nome.toUpperCase()}`
            :
            funcao.nome.toUpperCase();



    const painelOrigem =
        document.getElementById("painel-origem");

    if(painelOrigem)
        painelOrigem.textContent =
            origem.nome.toUpperCase();



    const descricao =
        document.getElementById("painel-descricao");

    if(descricao)
        descricao.textContent =
            especializacao
            ?
            `${funcao.descricao} ${especializacao.descricao} ${origem.descricao}`
            :
            `${funcao.descricao} ${origem.descricao}`;




    // BÔNUS OPERACIONAIS

    const listaFuncao =
        document.getElementById("painel-bonus-funcao");


    if(listaFuncao){

        listaFuncao.innerHTML = "";

        const bonus = obterBonusFinais();


        for(const grupo in bonus){

            for(const efeito in bonus[grupo]){

                const dado =
                    bonus[grupo][efeito];


                listaFuncao.innerHTML += `

                <li>

                    <strong>
                        ${formatarNomeExibicao(efeito)}
                    </strong>

                    <br>

                    <small>
                        Total: +${dado.total}
                    </small>


                    ${dado.fontes.map(f=>`

                        <div>
                            +${f.valor}
                            (${formatarNomeExibicao(f.tipo)}
                            •
                            ${formatarNomeExibicao(f.fonte)})
                        </div>

                    `).join("")}

                </li>

                `;

            }

        }

    }

    // BÔNUS DA ORIGEM

    const listaOrigem =
        document.getElementById("painel-bonus-origem");


    if(listaOrigem){

        listaOrigem.innerHTML = "";


        for(const grupo in origem.bonus){

            for(const efeito in origem.bonus[grupo]){

                listaOrigem.innerHTML += `

                    <li>

                        ${formatarNomeExibicao(efeito)}
                        :
                        +${origem.bonus[grupo][efeito]}

                    </li>

                `;

            }

        }

    }




    // ATRIBUTOS

    const listaAtributos =
        document.getElementById(
            "painel-especializacoes-atributos"
        );


    if(listaAtributos){

        listaAtributos.innerHTML = "";


        const atributos =
            obterEspecializacoesFinais("atributos");


        for(const atributo in atributos){

            const dado =
                atributos[atributo];


            listaAtributos.innerHTML += `

                <li>

                    <strong>
                        ${formatarNomeExibicao(atributo)}
                    </strong>

                    <br>

                    <small>
                        Total: +${dado.total}
                    </small>


                    ${dado.fontes.map(f=>`

                        <div>

                            +${f.valor}

                            (${formatarNomeExibicao(f.tipo)}
                            •
                            ${formatarNomeExibicao(f.fonte)})

                        </div>

                    `).join("")}


                </li>

            `;

        }

    }




    // PERÍCIAS

    const listaPericias =
        document.getElementById(
            "painel-especializacoes-pericias"
        );


    if(listaPericias){

        listaPericias.innerHTML = "";


        const pericias =
            obterEspecializacoesFinais("pericias");


        for(const nome in pericias){

            const dado =
                pericias[nome];


            listaPericias.innerHTML += `

                <li>

                    <strong>
                        ${formatarNomePericia(nome)}
                    </strong>

                    <br>

                    <small>
                        Total: +${dado.total}
                    </small>


                    ${dado.fontes.map(f=>`

                        <div>

                            +${f.valor}

                            (${formatarNomeExibicao(f.tipo)}
                            •
                            ${formatarNomeExibicao(f.fonte)})

                        </div>

                    `).join("")}


                </li>

            `;

        }

    }


    // HABILIDADES

    const habilidade =
        document.getElementById("painel-habilidade");


    if(habilidade){

        habilidade.innerHTML = "";


        const fontes = [

            {
                titulo:"ORIGEM",
                dados:origem.habilidade_exclusiva
            },

            {
                titulo:"ESPECIALIZAÇÃO",
                dados:especializacao?.efeitos
            }

        ];


        fontes.forEach(fonte=>{


            if(!fonte.dados)
                return;



            for(const chave in fonte.dados){


                const h =
                    fonte.dados[chave];


                habilidade.innerHTML += `

                    <div class="habilidade-card">


                        <strong>

                            [${formatarNomeExibicao(fonte.titulo)}]
                            ${h.nome}

                        </strong>


                        <br>


                        <small>

                            ${formatarNomeExibicao(h.tipo)}

                        </small>


                        <br>


                        <span>

                            ${h.efeito}

                        </span>


                    </div>

                `;

            }

        });



        if(!habilidade.innerHTML.trim()){

            habilidade.innerHTML = `

                <div class="habilidade-card">

                    Nenhuma habilidade registrada.

                </div>

            `;

        }

    }




    // LIMITAÇÃO

    const limitacao =
        document.getElementById("painel-limitacao");


    if(limitacao){

        limitacao.textContent =
            origem.limitacao?.biologica
            ||
            "Sem limitações registradas.";

    }


}
//==================================================
// ESPECIALIZAÇÕES FINAIS
//==================================================

//==================================================
// FONTES OPERACIONAIS
//==================================================

function obterFontesOperacionais(){

    return [

        ST0.efeitos.origem,

        ST0.efeitos.funcao,

        ST0.efeitos.especializacao,

        ST0.efeitos.vantagens,

        ST0.efeitos.protocolos,

        ST0.efeitos.equipamentos,

        ST0.efeitos.companheiros,

        ST0.efeitos.condicoes

    ].filter(Boolean);

}

//==================================================
// ESPECIALIZAÇÕES FINAIS
//==================================================

function obterEspecializacoesFinais(tipo){

    const resultado={};

    obterFontesOperacionais()

    .forEach(fonte=>{

        const lista=
            fonte
            ?.especializacoes
            ?.[tipo];

        if(!lista)
            return;

        for(const chave in lista){

            resultado[chave] ??={

                total:0,

                fontes:[]

            };

            resultado[chave].total+=
                lista[chave];

            resultado[chave].fontes.push({

                valor:lista[chave],

                tipo:fonte.tipo,

                fonte:fonte.fonte

            });

        }

    });

    return resultado;

    
}

//==================================================
// BÔNUS FINAIS
//==================================================

function obterBonusFinais(){

    const resultado={};

    obterFontesOperacionais()

    .forEach(fonte=>{

        if(!fonte?.bonus)
            return;

        for(const grupo in fonte.bonus){

            resultado[grupo] ??= {};

            for(const bonus in fonte.bonus[grupo]){

                resultado[grupo][bonus] ??={

                    total:0,

                    fontes:[]

                };

                resultado[grupo][bonus].total+=

                    fonte.bonus[grupo][bonus];

                resultado[grupo][bonus].fontes.push({

                    valor:
                        fonte.bonus[grupo][bonus],

                    tipo:
                        fonte.tipo,

                    fonte:
                        fonte.fonte

                });

            }

        }

    });

    return resultado;

}
// =====================================================
// EXPORTAÇÃO
// =====================================================

window.atualizarPainelOperacional =
atualizarPainelOperacional;
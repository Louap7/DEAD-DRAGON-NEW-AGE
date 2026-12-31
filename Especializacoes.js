const ESPECIALIZACOES={

    //==================================================
    // ASSALTO
    //==================================================

  vanguarda:{

    nome:"Vanguarda",

    funcao:"assalto",

    descricao:"Especialista em romper linhas inimigas e dominar combates de curta distância através de agressividade, resistência e pressão constante.",

    bonus:{},

    especializacoes:{

        atributos:{},

        pericias:{

            luta:2,

            atletismo:1

        }

    },

    efeitos:{

        investida:{

            nome:"Investida",

            tipo:"Passivo",

            efeito:"Sempre que realizar um ataque corpo a corpo após se mover no mesmo turno, recebe +2 no acerto."

        }

    }

},

cacador:{

    nome:"Caçador",

    funcao:"assalto",

    descricao:"Especialista em eliminar alvos prioritários utilizando precisão, paciência e posicionamento superior.",

    bonus:{},

    especializacoes:{

        atributos:{},

        pericias:{

            pontaria:2,

            percepcao:1

        }

    },

    efeitos:{

        disparo_calculado:{

            nome:"Disparo Calculado",

            tipo:"Passivo",

            efeito:"Sempre que realizar um ataque sem ter se movido no mesmo turno, ignora até 2 pontos de penalidade causados por cobertura ou distância."

        }

    }

},

guardiao:{

    nome:"Guardião",

    funcao:"defesa",

    descricao:"Especialista em proteger aliados, interceptando ameaças e mantendo o grupo seguro mesmo sob intensa pressão.",

    bonus:{},

    especializacoes:{

        atributos:{},

        pericias:{

            atletismo:2,
            percepcao:1

        }

    },

    efeitos:{

        interposicao:{

            nome:"Interposição",

            tipo:"Passivo",

            efeito:"Uma vez por rodada, quando um aliado adjacente for alvo de um ataque, você pode se tornar o novo alvo antes da rolagem de dano."

        }

    }

},

bastiao:{

    nome:"Bastião",

    funcao:"defesa",

    descricao:"Especialista em resistir aos ataques inimigos, transformando sua posição em uma verdadeira fortaleza.",

    bonus:{},

    especializacoes:{

        atributos:{},

        pericias:{

            luta:2,
            intimidacao:1

        }

    },

    efeitos:{

        muralha:{

            nome:"Muralha",

            tipo:"Passivo",

            efeito:"Caso não tenha se movido durante seu turno, recebe +2 em Aparar até o início do seu próximo turno."

        }

    }

},
infiltrador:{

    nome:"Infiltrador",

    funcao:"mobilidade",

    descricao:"Especialista em infiltração e operações discretas, utilizando furtividade e precisão para alcançar objetivos sem ser detectado.",

    bonus:{},

    especializacoes:{

        atributos:{},

        pericias:{

            furtividade:2,
            percepcao:1

        }

    },

    efeitos:{

        fantasma:{

            nome:"Fantasma",

            tipo:"Passivo",

            efeito:"Enquanto estiver Oculto, recebe +2 para permanecer Oculto contra testes de Percepção."

        }

    }

},
batedor:{

    nome:"Batedor",

    funcao:"mobilidade",

    descricao:"Especialista em reconhecimento e deslocamento, encontrando rotas, evitando obstáculos e alcançando qualquer destino antes dos demais.",

    bonus:{},

    especializacoes:{

        atributos:{},

        pericias:{

            atletismo:2,
            percepcao:1

        }

    },

    efeitos:{

        deslocamento_livre:{

            nome:"Deslocamento Livre",

            tipo:"Passivo",

            efeito:"Ignora terreno difícil durante seu deslocamento e pode atravessar obstáculos menores sem penalidades."

        }

    }

},
estrategista:{

    nome:"Estrategista",

    funcao:"controle",

    descricao:"Especialista em antecipar movimentos, coordenar aliados e utilizar Protocolos para controlar o campo de batalha.",

    bonus:{},

    especializacoes:{

        atributos:{},

        pericias:{

            conhecimento:2,
            percepcao:1

        }

    },

    efeitos:{

        plano_de_acao:{

            nome:"Plano de Ação",

            tipo:"Passivo",

            efeito:"Aliados em até 5 metros recebem +1 na Iniciativa enquanto puderem ver ou ouvir você."

        }

    }

},
manipulador:{

    nome:"Manipulador",

    funcao:"controle",

    descricao:"Especialista em utilizar Protocolos para enfraquecer, confundir e limitar as ações dos adversários.",

    bonus:{},

    especializacoes:{

        atributos:{},

        pericias:{

            persuasao:2,
            intimidacao:1

        }

    },

    efeitos:{

        pressao_psicologica:{

            nome:"Pressão Psicológica",

            tipo:"Passivo",

            efeito:"Inimigos Abalados por você recebem -1 em testes para remover o estado Abalado."

        }

    }

},
hacker:{

    nome:"Hacker",

    funcao:"tecnologia",

    descricao:"Especialista em invasão digital, guerra eletrônica e manipulação de sistemas computacionais.",

    bonus:{},

    especializacoes:{

        atributos:{},

        pericias:{

            tecnologia:2,
            furtividade:1

        }

    },

    efeitos:{

        invasao_digital:{

            nome:"Invasão Digital",

            tipo:"Passivo",

            efeito:"Recebe +2 em testes para invadir, desativar ou assumir o controle de sistemas eletrônicos."

        }

    }

},
engenheiro:{

    nome:"Engenheiro",

    funcao:"tecnologia",

    descricao:"Especialista em manutenção, construção e modificação de equipamentos utilizados durante as operações.",

    bonus:{},

    especializacoes:{

        atributos:{},

        pericias:{

            tecnologia:2,
            conhecimento:1

        }

    },

    efeitos:{

        manutencao_avancada:{

            nome:"Manutenção Avançada",

            tipo:"Passivo",

            efeito:"Equipamentos utilizados por você possuem sua durabilidade dobrada e testes para repará-los recebem +2."

        }

    }

},
medico:{

    nome:"Médico",

    funcao:"suporte",

    descricao:"Especialista em primeiros socorros, recuperação e manutenção da capacidade de combate dos aliados.",

    bonus:{},

    especializacoes:{

        atributos:{},

        pericias:{

            medicina:2,
            conhecimento:1

        }

    },

    efeitos:{

        atendimento_rapido:{

            nome:"Atendimento Rápido",

            tipo:"Passivo",

            efeito:"Recebe +2 em testes de Medicina realizados durante um combate."

        }

    }

},
comandante:{

    nome:"Comandante",

    funcao:"suporte",

    descricao:"Especialista em liderança, coordenação e motivação, conduzindo aliados a alcançarem seu máximo potencial.",

    bonus:{},

    especializacoes:{

        atributos:{},

        pericias:{

            persuasao:2,
            intimidacao:1

        }

    },

    efeitos:{

        lider_nato:{

            nome:"Líder Nato",

            tipo:"Passivo",

            efeito:"Aliados em até 5 metros recebem +1 em testes para remover o estado Abalado."

        }

    }

},
};

function preencherEspecializacoes(funcao){

    const campo=
        document.getElementById(
            "campoSubfuncao"
        );

    const select=
        document.getElementById(
            "subfuncao"
        );

    if(!campo || !select)
        return;

    select.innerHTML="";

    if(!funcao){

        campo.style.display="none";

        select.innerHTML=`
            <option value="">
                Selecione uma Função primeiro...
            </option>
        `;

        ST0.agente.especializacao="";

        return;

    }

    campo.style.display="";

    const lista=

        Object.entries(
            ESPECIALIZACOES
        ).filter(([,esp])=>

            esp.funcao===funcao

        );

    lista.forEach(([id,esp])=>{

        const option=
            document.createElement(
                "option"
            );

        option.value=id;

        option.textContent=
            esp.nome;

        select.appendChild(option);

    });

    //==================================
    // MANTÉM A ESPECIALIZAÇÃO SALVA
    //==================================

    const existe=

        lista.some(([id])=>

            id===ST0.agente.especializacao

        );

    if(existe){

        select.value=
            ST0.agente.especializacao;

    }

    else if(lista.length){

        select.value=
            lista[0][0];

        ST0.agente.especializacao=
            lista[0][0];

    }

}
//==================================================
// ALTERA ESPECIALIZAÇÃO
//==================================================

function alterarEspecializacao(valor){

    ST0.agente ??= {};

    ST0.agente.especializacao = valor;

    atualizarAgente();

}
//==================================================
// ALTERA FUNÇÃO
//==================================================

function alterarFuncao(valor){

    ST0.agente ??= {};

    ST0.agente.funcao = valor;

    preencherEspecializacoes(valor);

      atualizarAgente();

}

//==================================================
// APLICA ESPECIALIZAÇÃO
//==================================================

function aplicarEspecializacao(){

    garantirEfeitos();

    const dados=

        ESPECIALIZACOES[
            ST0.agente.especializacao
        ];

    if(!dados)
        return;

    ST0.efeitos.especializacao={

        tipo:"Especialização",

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

}
const MAP_COMPLICACOES = {

    //==================================================
    // FÍSICAS
    //==================================================

    fisicas: [

        {
            id:"manco",
            nome:"Manco",

            custo:2,

            pre:"Nenhum",

            desc:
            "Uma lesão permanente compromete uma de suas pernas, dificultando sua movimentação e reduzindo sua eficiência em combate.",

            basico:
            "Seu Movimento é reduzido em 1 e você sofre -1 em testes relacionados a corrida, equilíbrio ou deslocamento físico.",

            avancado:
            "A lesão se agravou ou tornou-se extremamente debilitante. Seu Movimento é reduzido em 2 e você sofre -2 em testes relacionados a movimentação.",

            efeitos:{
                movimento:{
                    reducao:1
                },
                fisico:{
                    penalidade_movimento:-1
                }
            }
        },

        {
            id:"franzino",
            nome:"Franzino",

            custo:1,

            pre:"Vigor D4",

            desc:
            "Seu corpo é naturalmente frágil e pouco desenvolvido, tornando atividades físicas intensas mais difíceis.",

            basico:
            "Você sofre -1 em testes de Vigor realizados para resistir a esforço físico prolongado, exaustão ou condições ambientais severas.",

            avancado:
            "Sua fragilidade é acentuada. Você sofre -2 nos testes afetados pela complicação.",

            efeitos:{
                vigor:{
                    penalidade:-1
                }
            }
        },

        {
            id:"cego",
            nome:"Cego",

            custo:2,

            pre:"Nenhum",

            desc:
            "Você perdeu completamente a visão e precisa utilizar outros sentidos ou equipamentos para perceber o ambiente ao seu redor.",

            basico:
            "Você sofre as penalidades normais de um personagem Cego e não pode realizar ações que dependam exclusivamente da visão sem algum tipo de auxílio.",

            avancado:
            "Sua adaptação aos demais sentidos permite reduzir em 1 as penalidades causadas pela cegueira quando você puder utilizar audição, tato ou tecnologia apropriada.",

            efeitos:{
                sentidos:{
                    visao:false,
                    adaptacao:true
                }
            }
        },

        {
            id:"surdo",
            nome:"Surdo",

            custo:2,

            pre:"Nenhum",

            desc:
            "Você perdeu completamente a audição e não consegue perceber sons normalmente.",

            basico:
            "Você não pode realizar testes que dependam exclusivamente da audição e possui dificuldade para perceber ameaças sonoras.",

            avancado:
            "Você desenvolveu uma leitura excepcional do ambiente por meio de visão, vibrações ou tecnologia, reduzindo em 1 as penalidades relacionadas à surdez quando aplicável.",

            efeitos:{
                sentidos:{
                    audicao:false,
                    percepcao_vibracoes:true
                }
            }
        },

        {
            id:"doenca_cronica",
            nome:"Doença Crônica",

            custo:2,

            pre:"Nenhum",

            desc:
            "Você sofre de uma doença permanente que exige acompanhamento constante e pode afetar seu desempenho durante operações prolongadas.",

            basico:
            "Após uma situação de esforço extremo, o Mestre pode exigir um teste de Vigor para evitar uma crise da doença.",

            avancado:
            "As crises são mais frequentes e você sofre -1 adicional nos testes realizados enquanto estiver sob os efeitos da doença.",

            efeitos:{
                sobrevivencia:{
                    teste_crise:true,
                    penalidade:-1
                }
            }
        },

        {
            id:"aleijado",
            nome:"Aleijado",

            custo:2,

            pre:"Nenhum",

            desc:
            "Uma lesão permanente compromete severamente um membro ou parte importante do seu corpo.",

            basico:
            "Escolha com o Mestre o membro afetado. Você sofre -2 em ações diretamente relacionadas à utilização dessa parte do corpo.",

            avancado:
            "A limitação é extrema. Além da penalidade básica, determinadas ações relacionadas ao membro afetado tornam-se impossíveis sem equipamento especializado.",

            efeitos:{
                fisico:{
                    membro_afetado:true,
                    penalidade:-2
                }
            }
        }

    ],


    //==================================================
    // MENTAIS
    //==================================================

    mentais: [

        {
            id:"curioso",
            nome:"Curioso",

            custo:1,

            pre:"Nenhum",

            desc:
            "Você possui uma necessidade quase irresistível de descobrir o que está escondido, mesmo quando investigar pode colocar sua vida em risco.",

            basico:
            "Quando encontrar algo misterioso, desconhecido ou aparentemente fora do lugar, você dificilmente conseguirá simplesmente ignorá-lo.",

            avancado:
            "Sua curiosidade tornou-se praticamente compulsiva. O Mestre pode oferecer uma tentação adicional sempre que você tentar resistir ao impulso de investigar.",

            efeitos:{
                mental:{
                    curiosidade:true
                }
            }
        },

        {
            id:"teimoso",
            nome:"Teimoso",

            custo:1,

            pre:"Nenhum",

            desc:
            "Você confia excessivamente em suas próprias decisões e possui enorme dificuldade para admitir que está errado.",

            basico:
            "Sofre -1 em testes para aceitar coerção, persuasão ou ordens que contradigam diretamente sua opinião.",

            avancado:
            "Sua teimosia é extrema e a penalidade aumenta para -2 quando a situação envolve admitir um erro.",

            efeitos:{
                mental:{
                    penalidade_persuasao:-1
                }
            }
        },

        {
            id:"vingativo",
            nome:"Vingativo",

            custo:2,

            pre:"Nenhum",

            desc:
            "Você jamais esquece uma ofensa grave e possui uma necessidade profunda de fazer aqueles que o prejudicaram pagarem pelo que fizeram.",

            basico:
            "Quando alguém lhe causar uma ofensa grave, você deve buscar uma oportunidade razoável de vingança.",

            avancado:
            "Sua necessidade de vingança domina seu julgamento. Você sofre -1 em ações quando precisa ignorar deliberadamente alguém que considera responsável por uma injustiça.",

            efeitos:{
                mental:{
                    vinganca:true,
                    penalidade_ignorar_inimigo:-1
                }
            }
        },

        {
            id:"trauma",
            nome:"Trauma",

            custo:2,

            pre:"Nenhum",

            desc:
            "Um acontecimento do passado deixou marcas profundas em sua mente e determinadas situações podem trazer essas lembranças de volta.",

            basico:
            "Defina com o Mestre o acontecimento que causou o trauma. Situações relacionadas podem exigir um teste de Espírito para manter o controle.",

            avancado:
            "O trauma é mais severo. Quando confrontado diretamente com o gatilho, você sofre -1 em todas as ações enquanto estiver sob seu efeito.",

            efeitos:{
                mental:{
                    gatilho:true,
                    teste_espirito:true,
                    penalidade:-1
                }
            }
        },

        {
            id:"fobia",
            nome:"Fobia",

            custo:2,

            pre:"Nenhum",

            desc:
            "Você possui um medo intenso e irracional de algo específico, tornando determinadas situações extremamente difíceis de enfrentar.",

            basico:
            "Escolha uma fobia com o Mestre. Quando confrontado diretamente com ela, sofre -2 em suas ações enquanto permanecer exposto.",

            avancado:
            "A fobia é incapacitante. Além da penalidade, você deve realizar um teste de Espírito para agir normalmente diante do objeto de seu medo.",

            efeitos:{
                mental:{
                    fobia:true,
                    penalidade:-2,
                    teste_espirito:true
                }
            }
        }

    ],


    //==================================================
    // SOCIAIS
    //==================================================

    sociais: [

        {
            id:"procurado",
            nome:"Procurado",

            custo:2,

            pre:"Nenhum",

            desc:
            "Seu nome consta entre os procurados por uma organização, autoridade ou grupo poderoso.",

            basico:
            "Você pode ser reconhecido, rastreado ou abordado por agentes ligados à organização que o procura.",

            avancado:
            "Sua identidade tornou-se amplamente conhecida. A organização possui recursos significativos dedicados à sua captura.",

            efeitos:{
                social:{
                    procurado:true
                }
            }
        },

        {
            id:"inimigo",
            nome:"Inimigo",

            custo:2,

            pre:"Nenhum",

            desc:
            "Uma pessoa ou organização possui uma razão concreta para desejar sua queda.",

            basico:
            "O Mestre estabelece um inimigo recorrente que pode aparecer durante a campanha.",

            avancado:
            "Seu inimigo possui recursos consideráveis e fará esforços ativos para prejudicar ou eliminar você.",

            efeitos:{
                social:{
                    inimigo:true
                }
            }
        },

        {
            id:"segredo",
            nome:"Grande Segredo",

            custo:1,

            pre:"Nenhum",

            desc:
            "Você guarda uma informação capaz de alterar sua vida caso seja descoberta.",

            basico:
            "O segredo deve ser definido com o Mestre e pode gerar consequências quando sua existência for descoberta.",

            avancado:
            "O segredo possui consequências graves para você ou para pessoas próximas caso venha à tona.",

            efeitos:{
                social:{
                    segredo:true
                }
            }
        },

        {
            id:"ma_reputacao",
            nome:"Má Reputação",

            custo:1,

            pre:"Nenhum",

            desc:
            "Seu nome carrega uma reputação negativa que dificulta sua relação com outras pessoas.",

            basico:
            "Você sofre -1 em testes de Persuasão quando sua reputação for relevante para a situação.",

            avancado:
            "Sua reputação é conhecida em diversos círculos e a penalidade aumenta para -2 quando alguém reconhece seu nome.",

            efeitos:{
                social:{
                    penalidade_persuasao:-1
                }
            }
        },

        {
            id:"responsabilidade",
            nome:"Responsabilidade",

            custo:1,

            pre:"Nenhum",

            desc:
            "Existe alguém ou alguma coisa sob sua responsabilidade e você não pode simplesmente abandoná-la.",

            basico:
            "Você deve considerar a segurança dessa responsabilidade durante suas decisões.",

            avancado:
            "A responsabilidade é extremamente exigente e pode colocá-lo diretamente em situações perigosas.",

            efeitos:{
                social:{
                    responsabilidade:true
                }
            }
        }

    ],


    //==================================================
    // ESPECIAIS
    //==================================================

    especiais: [

        {
            id:"dependencia",
            nome:"Dependência",

            custo:2,

            pre:"Nenhum",

            desc:
            "Você depende regularmente de uma substância, medicamento ou tecnologia específica para funcionar normalmente.",

            basico:
            "A ausência do objeto de sua dependência provoca dificuldades e pode gerar penalidades determinadas pelo Mestre.",

            avancado:
            "Sua dependência é severa. Os efeitos da ausência tornam-se mais frequentes e difíceis de ignorar.",

            efeitos:{
                sobrevivencia:{
                    dependencia:true
                }
            }
        },

        {
            id:"pesadelos",
            nome:"Pesadelos",

            custo:1,

            pre:"Nenhum",

            desc:
            "Seu sono é constantemente interrompido por sonhos perturbadores relacionados a acontecimentos passados ou medos profundos.",

            basico:
            "Após uma noite particularmente ruim, você pode sofrer -1 em testes relacionados à concentração e resistência mental.",

            avancado:
            "Os pesadelos são recorrentes e severos, podendo impedir completamente uma recuperação adequada em determinadas situações.",

            efeitos:{
                mental:{
                    pesadelos:true,
                    penalidade:-1
                }
            }
        },

        {
            id:"paranoia",
            nome:"Paranoia",

            custo:2,

            pre:"Nenhum",

            desc:
            "Você acredita que existe sempre algo escondido por trás das ações das pessoas ao seu redor.",

            basico:
            "Você possui dificuldade para confiar completamente em outras pessoas e tende a procurar ameaças ocultas.",

            avancado:
            "Sua paranoia é intensa. Você sofre -1 em testes sociais quando precisa confiar diretamente em alguém.",

            efeitos:{
                mental:{
                    paranoia:true,
                    penalidade_confianca:-1
                }
            }
        },

        {
            id:"juramento",
            nome:"Juramento",

            custo:2,

            pre:"Nenhum",

            desc:
            "Você fez um juramento que considera sagrado e está disposto a enfrentar grandes riscos para cumpri-lo.",

            basico:
            "Você deve respeitar seu juramento sempre que houver uma oportunidade razoável de cumpri-lo.",

            avancado:
            "Quebrar ou ignorar o juramento possui consequências graves para seu personagem e sua relação com aqueles que compartilham desse compromisso.",

            efeitos:{
                mental:{
                    juramento:true
                }
            }
        },

        {
            id:"azarado",
            nome:"Azarado",

            custo:2,

            pre:"Nenhum",

            desc:
            "Quando alguma coisa pode dar errado, existe uma boa chance de que dê errado justamente com você.",

            basico:
            "O Mestre pode introduzir pequenas complicações narrativas adicionais em situações nas quais você já esteja em dificuldade.",

            avancado:
            "Seu azar é notório e pode transformar falhas ou situações negativas em complicações ainda maiores.",

            efeitos:{
                especial:{
                    azar:true
                }
            }
        }

    ]

};
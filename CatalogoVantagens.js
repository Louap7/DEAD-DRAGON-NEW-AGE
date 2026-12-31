/*==================================================
ST0 • CATÁLOGO DE VANTAGENS
SWADE ADAPTADO
==================================================*/

/*==================================================
COMBATE
==================================================*/
const vantagensCombate = [

{
    id:"ambidestro",

    nome:"Ambidestro",

    custo:1,

    pre:"Agilidade D8",

    desc:
    "Você treinou para utilizar ambas as mãos com a mesma eficiência, executando ataques e manipulando equipamentos sem revelar um lado dominante.",

    basico:
    "Ignora completamente a penalidade de -2 por usar a mão secundária e recebe normalmente todos os benefícios de armas empunhadas em ambas as mãos.",

    avancado:
    "Sacar, trocar de arma, recarregar ou alternar equipamentos torna-se uma Ação Livre uma vez por turno.",

    efeitos:{
        combate:{
            penalidade_mao_secundaria:0,
            saque_livre:true
        }
    }

},

{
    id:"artista_marcial",

    nome:"Artista Marcial",

    custo:1,

    pre:"Luta D6",

    desc:
    "Seu corpo foi treinado para se tornar uma arma letal, capaz de enfrentar inimigos armados apenas com técnica e disciplina.",

    basico:
    "Ataques desarmados causam +2 de dano, contam como Arma Natural e nunca são considerados ataques improvisados.",

    avancado:
    "Ataques desarmados recebem AP 2 e, sempre que obtiver um Aumento, o alvo deve realizar um teste de Vigor ou ficará Abalado.",

    efeitos:{
        combate:{
            dano_desarmado:+2,
            ap_desarmado:2,
            abalado_aumento:true
        }
    }

},

{
    id:"atirador",

    nome:"Atirador",

    custo:1,

    pre:"Agilidade D8 + Pontaria D6",

    desc:
    "Você domina técnicas avançadas de tiro, mantendo a precisão mesmo sob pressão ou em condições desfavoráveis.",

    basico:
    "Recebe +1 em testes de Pontaria e ignora até -1 em penalidades por cobertura leve ou iluminação.",

    avancado:
    "Passa a ignorar até -2 em penalidades por cobertura leve, iluminação e alcance.",

    efeitos:{
        combate:{
            pontaria:+1,
            ignorar_penalidade_tiro:2
        }
    }

},

{
    id:"bloqueio",

    nome:"Bloqueio",

    custo:1,

    pre:"Luta D8",

    desc:
    "Você domina técnicas defensivas que dificultam encontrar qualquer abertura durante o combate corpo a corpo.",

    basico:
    "Recebe +1 em Aparar contra ataques corpo a corpo.",

    avancado:
    "Uma vez por rodada, pode conceder metade desse bônus (+1) a um aliado adjacente até o início do seu próximo turno.",

    efeitos:{
        combate:{
            defesa_luta:+1
        }
    }

},

{
    id:"bloqueio_aprimorado",

    nome:"Bloqueio Aprimorado",

    custo:2,

    pre:"Bloqueio + Luta D10",

    desc:
    "Sua defesa tornou-se quase impenetrável, transformando ataques inimigos em oportunidades.",

    basico:
    "Seu bônus de Aparar aumenta para +2.",

    avancado:
    "Sempre que um inimigo errar um ataque corpo a corpo contra você por 4 ou mais, poderá realizar um Contra-Ataque gratuitamente.",

    efeitos:{
        combate:{
            defesa_luta:+1  // soma com o +1 de Bloqueio = +2
        }
    }

},

{
    id:"contra_ataque",

    nome:"Contra-Ataque",

    custo:1,

    pre:"Luta D8",

    desc:
    "Você sabe transformar uma defesa perfeita em uma resposta imediata contra o adversário.",

    basico:
    "Sempre que um inimigo errar um ataque corpo a corpo contra você, poderá realizar um ataque corpo a corpo gratuito contra ele uma vez por rodada.",

    avancado:
    "Esse ataque ocorre imediatamente após o erro do inimigo, antes do restante das ações dele.",

    efeitos:{
        combate:{
            contra_ataque:true
        }
    }

},

{
    id:"contra_ataque_aprimorado",

    nome:"Contra-Ataque Aprimorado",

    custo:2,

    pre:"Contra-Ataque + Luta D10",

    desc:
    "Sua capacidade de reagir é tão refinada que praticamente qualquer abertura do inimigo se torna fatal.",

    basico:
    "Pode realizar até dois Contra-Ataques por rodada.",

    avancado:
    "Caso diferentes inimigos errem ataques contra você na mesma rodada, poderá responder contra ambos.",

    efeitos:{
        combate:{
            contra_ataque_avancado:true
        }
    }

},

{
    id:"duro_de_matar",

    nome:"Duro de Matar",

    custo:1,

    pre:"Vigor D8",

    desc:
    "Você resiste a ferimentos que normalmente colocariam outros combatentes fora de ação.",

    basico:
    "Recebe +1 em testes de Vigor para resistir a incapacitação, sangramento ou morte.",

    avancado:
    "Uma vez por combate, pode ignorar uma Ferida ou permanecer consciente após ser Incapacitado.",

    efeitos:{
        combate:{
            resistencia_ferimentos:+1
        }
    }

},

{
    id:"esquiva",

    nome:"Esquiva",

    custo:1,

    pre:"Agilidade D8",

    desc:
    "Seu treinamento permite escapar da linha de tiro antes mesmo do disparo acontecer.",

    basico:
    "Recebe +1 na Defesa contra ataques à distância enquanto puder se mover normalmente.",

    avancado:
    "Recebe +2 na Defesa contra ataques à distância e ignora Ataques de Oportunidade ao sair de cobertura.",

    efeitos:{
        combate:{
            defesa_distancia:+1
        }
    }

},

{
    id:"esquiva_aprimorada",

    nome:"Esquiva Aprimorada",

    custo:2,

    pre:"Esquiva + Agilidade D10",

    desc:
    "Sua movimentação é tão refinada que acertá-lo torna-se extremamente difícil.",

    basico:
    "Seu bônus de Defesa contra ataques à distância aumenta para +2.",

    avancado:
    "Pode atravessar áreas sob fogo de supressão sem sofrer penalidades de movimento.",

    efeitos:{
        combate:{
            defesa_distancia:+2
        }
    }

},

{
    id:"furia",

    nome:"Fúria",

    custo:1,

    pre:"Vigor D8",

    desc:
    "Você canaliza sua agressividade em golpes devastadores sem perder completamente o controle.",

    basico:
    "Recebe +2 de dano em ataques corpo a corpo.",

    avancado:
    "Enquanto estiver Ferido, recebe +2 adicionais de dano corpo a corpo.",

    efeitos:{
        combate:{
            dano_corpo:+2
        }
    }

},

{
    id:"golpe_poderoso",

    nome:"Golpe Poderoso",

    custo:1,

    pre:"Força D8 + Luta D6",

    desc:
    "Você concentra toda sua força em um único ataque devastador.",

    basico:
    "Recebe +2 de dano em ataques corpo a corpo com armas ou ataques desarmados.",

    avancado:
    "Pode declarar um Golpe Poderoso: recebe +4 de dano, mas sofre −2 no teste de ataque.",

    efeitos:{
        combate:{
            dano_luta:+2,
            golpe_poderoso:true
        }
    }

},

{
    id:"maos_firmes",

    nome:"Mãos Firmes",

    custo:1,

    pre:"Agilidade D8",

    desc:
    "Você mantém a arma perfeitamente estável mesmo sob movimento intenso.",

    basico:
    "Reduz em 1 as penalidades por disparar em movimento.",

    avancado:
    "Ignora completamente penalidades por disparar após deslocamento normal.",

    efeitos:{
        combate:{
            penalidade_disparo_movel:-1
        }
    }

},

{
    id:"mestre_de_armas",

    nome:"Mestre de Armas",

    custo:2,

    pre:"Luta D10",

    desc:
    "Você domina praticamente qualquer arma corpo a corpo com habilidade excepcional.",

    basico:
    "Recebe +1 em testes de Luta ao utilizar armas corpo a corpo.",

    avancado:
    "Pode trocar qualquer arma corpo a corpo sem perder eficiência e ignora penalidades por armas improvisadas.",

    efeitos:{
        combate:{
            arma_melee:+1
        }
    }

},

{
    id:"nervos_de_aco",

    nome:"Nervos de Aço",

    custo:1,

    pre:"Vigor D6",

    desc:
    "Você suporta dor, choque e fadiga mantendo a calma em combate.",

    basico:
    "Recebe +2 em testes para remover a condição Abalado.",

    avancado:
    "Uma vez por combate pode ignorar completamente um resultado de Abalado.",

    efeitos:{
        combate:{
            resistencia_choque:true
        }
    }

},

{
    id:"reflexos_de_combate",

    nome:"Reflexos de Combate",

    custo:1,

    pre:"Agilidade D8",

    desc:
    "Você reage mais rápido que a maioria dos combatentes diante do perigo.",

    basico:
    "Recebe +2 em Iniciativa.",

    avancado:
    "Em empates de Iniciativa, sempre age primeiro.",

    efeitos:{
        combate:{
            iniciativa:+2
        }
    }

},

{
    id:"sacar_rapido",

    nome:"Saque Rápido",

    custo:1,

    pre:"Agilidade D8",

    desc:
    "Você é capaz de sacar armas e equipamentos quase instantaneamente.",

    basico:
    "Sacar uma arma ou equipamento torna-se uma Ação Livre.",

    avancado:
    "Pode sacar duas armas ao mesmo tempo ou sacar e recarregar rapidamente uma vez por turno.",

    efeitos:{
        combate:{
            sacar:true
        }
    }

},

{
    id:"tiro_preciso",

    nome:"Tiro Preciso",

    custo:1,

    pre:"Pontaria D8",

    desc:
    "Você sabe explorar pequenas aberturas para atingir pontos vulneráveis.",

    basico:
    "Recebe +1 em ataques direcionados ou contra alvos parcialmente protegidos.",

    avancado:
    "Acertos com Aumento recebem +2 de dano adicional.",

    efeitos:{
        combate:{
            precisao_critica:+1
        }
    }

},

{
    id:"tiro_rapido",

    nome:"Tiro Rápido",

    custo:2,

    pre:"Pontaria D8 + Agilidade D8",

    desc:
    "Você dispara várias vezes em sequência mantendo o controle da arma.",

    basico:
    "Pode realizar ataques múltiplos com armas de fogo sem sofrer penalidades adicionais além das normais da regra.",

    avancado:
    "Reduz em 1 as penalidades por disparos múltiplos.",

    efeitos:{
        combate:{
            disparos_multiplos:true
        }
    }

},

{
    id:"veloz",

    nome:"Veloz",

    custo:1,

    pre:"Agilidade D6",

    desc:
    "Sua velocidade supera a maioria dos combatentes em qualquer terreno.",

    basico:
    "Recebe +2 de Movimento.",

    avancado:
    "Pode realizar uma Corrida por turno sem sofrer penalidades em ações simples.",

    efeitos:{
        combate:{
            movimento:+2
        }
    }

},

{
    id:"vigoroso",

    nome:"Vigoroso",

    custo:1,

    pre:"Vigor D8",

    desc:
    "Sua resistência física permite suportar esforço intenso durante muito mais tempo.",

    basico:
    "Recebe +1 em testes de Vigor contra fadiga, doenças e exaustão.",

    avancado:
    "Ignora o primeiro nível de Fadiga sofrido em cada missão.",

    efeitos:{
        combate:{
            resistencia_fisica:+1
        }
    }

},

{
    id:"vontade_de_ferro",

    nome:"Vontade de Ferro",

    custo:1,

    pre:"Espírito D8",

    desc:
    "Sua determinação impede que medo, manipulação ou dor afetem seu desempenho.",

    basico:
    "Recebe +1 em testes de Espírito contra efeitos mentais, medo e intimidação.",

    avancado:
    "Uma vez por combate pode ignorar completamente um efeito mental hostil.",

    efeitos:{
        combate:{
            resistencia_mental:+1
        }
    }

},

];
/*==================================================
Pressão
==================================================*/
const vantagensPressao = [

{
    id:"alerta",

    nome:"Alerta",

    custo:1,

    pre:"Percepção D6",

    desc:
    "Você mantém atenção constante ao ambiente, percebendo detalhes e ameaças antes da maioria.",

    basico:
    "Recebe +2 em testes de Percepção para detectar emboscadas, armadilhas, inimigos ocultos e perigos iminentes.",

    avancado:
    "Nunca é considerado Surpreendido enquanto estiver consciente e capaz de agir.",

    efeitos:{
        pressao:{
            percepcao_ameaca:+1
        }
    }

},

{
    id:"carismatico",

    nome:"Carismático",

    custo:1,

    pre:"Espírito D6",

    desc:
    "Sua presença inspira confiança e facilita qualquer interação social.",

    basico:
    "Recebe +1 em testes de Persuasão, Liderança e interações sociais amigáveis.",

    avancado:
    "Uma vez por cena pode repetir um teste social malsucedido.",

    efeitos:{
        pressao:{
            influencia:+1
        }
    }

},

{
    id:"corajoso",

    nome:"Corajoso",

    custo:1,

    pre:null,

    desc:
    "Você encara situações assustadoras sem perder a capacidade de agir.",

    basico:
    "Recebe +2 em testes de Espírito contra Medo e Intimidação.",

    avancado:
    "Caso falhe em um teste de Medo, pode repetir o teste uma vez por cena.",

    efeitos:{
        pressao:{
            medo:-1
        }
    }

},

{
    id:"comando",

    nome:"Comando",

    custo:1,

    pre:"Liderança D6",

    desc:
    "Você sabe coordenar pequenas equipes mesmo sob forte pressão.",

    basico:
    "Aliados sob seu comando recebem +1 em testes para remover Abalado.",

    avancado:
    "Pode conceder +1 em um teste realizado por um aliado adjacente uma vez por rodada.",

    efeitos:{
        pressao:{
            lideranca:+1
        }
    }

},

{
    id:"destemido",

    nome:"Destemido",

    custo:1,

    pre:"Espírito D8",

    desc:
    "Poucas coisas conseguem abalar sua determinação.",

    basico:
    "Você é imune às penalidades comuns de Medo.",

    avancado:
    "Ignora automaticamente o primeiro teste de Medo realizado em cada missão.",

    efeitos:{
        pressao:{
            medo_imunidade:true
        }
    }

},

{
    id:"empatia",

    nome:"Empatia",

    custo:1,

    pre:"Espírito D6",

    desc:
    "Você compreende facilmente emoções, intenções e mudanças de comportamento.",

    basico:
    "Recebe +1 em testes para detectar mentiras, intenções ocultas ou manipulações.",

    avancado:
    "Após conversar por alguns minutos com um alvo, pode descobrir automaticamente seu estado emocional predominante.",

    efeitos:{
        pressao:{
            leitura_social:+1
        }
    }

},

{
    id:"inspirador",

    nome:"Inspirador",

    custo:2,

    pre:"Liderança D8",

    desc:
    "Sua presença fortalece o moral da equipe durante qualquer operação.",

    basico:
    "Todos os aliados em alcance curto recebem +1 em testes de Espírito.",

    avancado:
    "Uma vez por combate, remove automaticamente a condição Abalado de todos os aliados em alcance curto.",

    efeitos:{
        pressao:{
            moral_equipe:+1
        }
    }

},

{
    id:"lider_nato",

    nome:"Líder Nato",

    custo:2,

    pre:"Espírito D8",

    desc:
    "Você nasceu para comandar pessoas e tomar decisões sob pressão.",

    basico:
    "Recebe +2 em testes de Liderança.",

    avancado:
    "Pode coordenar qualquer número de aliados sem sofrer penalidades narrativas de comando.",

    efeitos:{
        pressao:{
            comando:+1
        }
    }

},

{
    id:"lingua_afiatada",

    nome:"Língua Afiada",

    custo:1,

    pre:"Espírito D6",

    desc:
    "Você domina argumentos rápidos, respostas inteligentes e manipulação verbal.",

    basico:
    "Recebe +1 em testes de Persuasão e Provocação.",

    avancado:
    "Uma vez por cena pode obrigar um alvo a responder verbalmente antes de agir.",

    efeitos:{
        pressao:{
            persuasao:+1
        }
    }

},

{
    id:"mestre_intimidacao",

    nome:"Mestre da Intimidação",

    custo:2,

    pre:"Intimidação D8",

    desc:
    "Sua presença é suficiente para controlar ambientes inteiros.",

    basico:
    "Recebe +2 em testes de Intimidação.",

    avancado:
    "Pode afetar múltiplos alvos com um único teste de Intimidação.",

    efeitos:{
        pressao:{
            intimidacao:+2
        }
    }

},

{
    id:"mente_forte",

    nome:"Mente Forte",

    custo:1,

    pre:"Espírito D8",

    desc:
    "Você suporta enorme pressão psicológica sem perder o foco.",

    basico:
    "Recebe +1 em testes contra estresse, trauma, tortura e manipulação mental.",

    avancado:
    "Ignora a primeira penalidade psicológica sofrida em cada missão.",

    efeitos:{
        pressao:{
            resistencia_mental:+1
        }
    }

},

{
    id:"persuasivo",

    nome:"Persuasivo",

    custo:1,

    pre:"Espírito D6",

    desc:
    "Você encontra as palavras certas mesmo nas negociações mais difíceis.",

    basico:
    "Recebe +2 em testes de Persuasão durante negociações.",

    avancado:
    "Uma vez por cena pode repetir um teste de Persuasão malsucedido.",

    efeitos:{
        pressao:{
            persuasao:+1
        }
    }

},

{
    id:"provocador",

    nome:"Provocador",

    custo:1,

    pre:"Espírito D6",

    desc:
    "Você sabe exatamente como tirar um adversário do sério.",

    basico:
    "Recebe +1 em testes de Provocação.",

    avancado:
    "Se obtiver um Aumento ao provocar, o alvo também sofre -1 em seu próximo teste.",

    efeitos:{
        pressao:{
            provocacao:+1
        }
    }

},

{
    id:"resistente_mentalmente",

    nome:"Resistente Mentalmente",

    custo:1,

    pre:"Espírito D8",

    desc:
    "Sua disciplina mental protege contra manipulação e ataques psicológicos.",

    basico:
    "Recebe +2 em testes para resistir a poderes, habilidades ou efeitos mentais hostis.",

    avancado:
    "Uma vez por combate pode ignorar completamente um efeito mental recebido.",

    efeitos:{
        pressao:{
            defesa_mental:+2
        }
    }

},

{
    id:"vontade_de_ferro_2",

    nome:"Vontade de Ferro",

    custo:2,

    pre:"Espírito D10",

    desc:
    "Sua determinação é praticamente inabalável, mesmo diante das piores situações.",

    basico:
    "Você é imune a intimidação comum e recebe +2 contra qualquer efeito mental.",

    avancado:
    "Uma vez por missão pode ignorar completamente um efeito psicológico, medo ou controle mental.",

    efeitos:{
        pressao:{
            controle_emocional:true
        }
    }

}

];
/*==================================================
tecnologia
==================================================*/
const vantagensTecnologia = [

{
    id:"artesao",

    nome:"Artesão",

    custo:1,

    pre:"Reparos D8",

    desc:
    "Você domina manutenção, construção e adaptação de equipamentos em qualquer situação.",

    basico:
    "Recebe +1 em testes de Reparos e reduz pela metade o tempo necessário para consertos simples.",

    avancado:
    "Pode improvisar reparos em campo sem ferramentas adequadas e criar modificações temporárias funcionais.",

    efeitos:{
        tecnologia:{
            reparos:+1
        }
    }

},

{
    id:"conhecimento_amplo",

    nome:"Conhecimento Amplo",

    custo:1,

    pre:"Inteligência D6",

    desc:
    "Seu treinamento cobre diversas áreas técnicas e científicas.",

    basico:
    "Recebe +1 em testes de Conhecimento quando o assunto envolver ciência, história, cultura ou tecnologia.",

    avancado:
    "Uma vez por cena pode repetir um teste de Conhecimento malsucedido.",

    efeitos:{
        tecnologia:{
            conhecimento:+1
        }
    }

},

{
    id:"inventor",

    nome:"Inventor",

    custo:2,

    pre:"Ciência D8 ou Engenharia D8",

    desc:
    "Você desenvolve dispositivos incomuns utilizando criatividade e conhecimento técnico.",

    basico:
    "Pode criar Gadgets, protótipos e equipamentos personalizados durante períodos de preparação.",

    avancado:
    "Os equipamentos criados por você recebem +1 em testes relacionados ao seu funcionamento.",

    efeitos:{
        tecnologia:{
            criacao_equipamento:true
        }
    }

},

{
    id:"mestre_tecnico",

    nome:"Mestre Técnico",

    custo:2,

    pre:"Eletrônica D10 ou Engenharia D10",

    desc:
    "Poucos operadores compreendem sistemas tecnológicos tão profundamente quanto você.",

    basico:
    "Recebe +2 em testes de Reparos, Engenharia e Eletrônica envolvendo equipamentos avançados.",

    avancado:
    "Pode operar ou reparar tecnologia alienígena, experimental ou altamente restrita sem penalidades.",

    efeitos:{
        tecnologia:{
            tecnico_avancado:true
        }
    }

},

{
    id:"pesquisador",

    nome:"Pesquisador",

    custo:1,

    pre:"Ciência D6",

    desc:
    "Você é treinado para encontrar respostas onde outros enxergam apenas dados.",

    basico:
    "Recebe +1 em testes de Ciência e Investigação científica.",

    avancado:
    "Reduz pela metade o tempo necessário para pesquisas e análises laboratoriais.",

    efeitos:{
        tecnologia:{
            pesquisa:+1
        }
    }

},

{
    id:"preparado",

    nome:"Preparado",

    custo:1,

    pre:"Inteligência D6",

    desc:
    "Você sempre parece possuir exatamente o equipamento necessário para a missão.",

    basico:
    "Uma vez por cena pode declarar possuir um equipamento comum previamente preparado.",

    avancado:
    "Pode declarar possuir dois equipamentos diferentes por missão.",

    efeitos:{
        tecnologia:{
            equipamento_reserva:true
        }
    }

},

{
    id:"hacker",

    nome:"Hacker",

    custo:1,

    pre:"Hacking D8",

    desc:
    "Você invade, manipula e explora sistemas digitais com facilidade.",

    basico:
    "Recebe +1 em testes de Hacking e ignora até -1 de penalidades por segurança eletrônica.",

    avancado:
    "Pode realizar invasões rápidas em combate sem sofrer penalidade adicional de tempo.",

    efeitos:{
        tecnologia:{
            hacking:+1
        }
    }

},

{
    id:"operador_drone",

    nome:"Operador de Drone",

    custo:1,

    pre:"Eletrônica D6",

    desc:
    "Você controla drones e plataformas remotas com extrema precisão.",

    basico:
    "Recebe +1 em testes envolvendo drones e sensores remotos.",

    avancado:
    "Pode controlar dois drones simultaneamente sem penalidades.",

    efeitos:{
        tecnologia:{
            drones:+1
        }
    }

},

{
    id:"tecnico_campo",

    nome:"Técnico de Campo",

    custo:1,

    pre:"Reparos D6",

    desc:
    "Você consegue manter equipamentos funcionando mesmo nas piores condições.",

    basico:
    "Pode realizar Reparos em combate como uma ação normal.",

    avancado:
    "Reparos improvisados duram toda a missão em vez de apenas algumas cenas.",

    efeitos:{
        tecnologia:{
            reparo_campo:true
        }
    }

},

{
    id:"especialista_sistemas",

    nome:"Especialista em Sistemas",

    custo:2,

    pre:"Tecnologia D8",

    desc:
    "Você compreende profundamente redes, bancos de dados e sistemas operacionais complexos.",

    basico:
    "Recebe +2 em testes envolvendo Tecnologia e Sistemas ST0.",

    avancado:
    "Pode ignorar uma camada de segurança eletrônica durante invasões ou diagnósticos.",

    efeitos:{
        tecnologia:{
            sistemas:+2
        }
    }

},

{
    id:"engenheiro",

    nome:"Engenheiro",

    custo:2,

    pre:"Engenharia D8",

    desc:
    "Você domina construção, adaptação e otimização de equipamentos complexos.",

    basico:
    "Recebe +2 em testes de Engenharia.",

    avancado:
    "Equipamentos construídos ou modificados por você possuem +1 de Durabilidade ou Eficiência, à escolha.",

    efeitos:{
        tecnologia:{
            engenharia:+2
        }
    }

}
];

/*==================================================
VANTAGENS SOBREVIVENCIA
==================================================*/
const vantagensSobrevivencia = [

{

    id:"atletico",

    nome:"Atlético",

    custo:1,

    pre:"Agilidade D6",

    desc:
    "O agente possui preparo físico superior e controle corporal avançado.",


    basico:
    "Melhora ações envolvendo movimento, resistência e esforço físico.",


    avancado:
    "Executa manobras físicas com maior eficiência.",


    efeitos:{

        sobrevivencia:{

            atletismo:+1

        }

    }

},


{

    id:"ambidestro_2",

    nome:"Ambidestro",

    custo:2,

    pre:"Agilidade D8",

    desc:
    "O operador possui treinamento avançado usando ambos os lados do corpo.",


    basico:
    "Reduz dificuldades ao utilizar equipamentos com qualquer mão.",


    avancado:
    "Opera armas e ferramentas sem penalidades de lado dominante.",


    efeitos:{

        sobrevivencia:{

            ambidestro:true

        }

    }

},


{

    id:"casca_grossa",

    nome:"Casca Grossa",

    custo:1,

    pre:"Vigor D8",

    desc:
    "O agente suporta impactos e condições físicas extremas.",


    basico:
    "Aumenta resistência física geral.",


    avancado:
    "Continua funcional após sofrer grandes danos.",


    efeitos:{

        sobrevivencia:{

            resistencia:+1

        }

    }

},


{

    id:"defensor",

    nome:"Defensor",

    custo:1,

    pre:"Luta D6",

    desc:
    "Especialista em proteção pessoal e defesa em combate próximo.",


    basico:
    "Melhora ações defensivas.",


    avancado:
    "Protege aliados próximos com maior eficiência.",


    efeitos:{

        sobrevivencia:{

            defesa:+1

        }

    }

},
{

    id:"duro_de_matar_2",

    nome:"Duro de Matar",

    custo:1,

    pre:"Vigor D8",

    desc:
    "O agente possui uma resistência física excepcional e continua ativo quando outros cairiam.",


    basico:
    "Maior tolerância a ferimentos graves.",


    avancado:
    "Reduz consequências de danos críticos.",


    efeitos:{

        sobrevivencia:{

            resistencia_ferimentos:+1

        }

    }

},


{

    id:"firmeza",

    nome:"Firmeza",

    custo:1,

    pre:"Vigor D6",

    desc:
    "O operador possui equilíbrio e estabilidade corporal superiores.",


    basico:
    "Maior resistência contra empurrões, quedas e efeitos físicos.",


    avancado:
    "Mantém posição mesmo sob condições extremas.",


    efeitos:{

        sobrevivencia:{

            estabilidade:+1

        }

    }

},


{

    id:"resistencia_dano",

    nome:"Resistência ao Dano",

    custo:2,

    pre:"Vigor D8",

    desc:
    "O agente possui condicionamento e treinamento capazes de absorver impactos extremos.",


    basico:
    "Aumenta a capacidade de suportar dano físico.",


    avancado:
    "Permite sobreviver a impactos que incapacitaram outros operadores.",


    efeitos:{

        sobrevivencia:{

            resistencia_dano:+1

        }

    }

},


{

    id:"rastreador",

    nome:"Rastreador",

    custo:1,

    pre:"Sobrevivência D6",

    desc:
    "Especialista em seguir rastros, identificar sinais e localizar alvos.",


    basico:
    "Melhora rastreamento e análise ambiental.",


    avancado:
    "Consegue identificar movimentações antigas e ocultas.",


    efeitos:{

        sobrevivencia:{

            rastreamento:+1

        }

    }

},
{

    id:"sentidos_aguçados",

    nome:"Sentidos Aguçados",

    custo:1,

    pre:"Percepção D6",

    desc:
    "O agente possui percepção sensorial acima do padrão humano.",


    basico:
    "Melhora identificação de sons, movimentos e detalhes.",


    avancado:
    "Detecta ameaças ocultas com maior facilidade.",


    efeitos:{

        sobrevivencia:{

            percepcao:+1

        }

    }

},


{

    id:"sobrevivente",

    nome:"Sobrevivente",

    custo:1,

    pre:"Sobrevivência D6",

    desc:
    "Especialista em permanecer vivo em ambientes hostis.",


    basico:
    "Melhora adaptação em ambientes extremos.",


    avancado:
    "Consegue manter operações com poucos recursos.",


    efeitos:{

        sobrevivencia:{

            sobrevivencia:+1

        }

    }

},


{

    id:"sorte",

    nome:"Sorte",

    custo:1,

    pre:null,

    desc:
    "O agente possui uma combinação rara de preparo, oportunidade e circunstância favorável.",


    basico:
    "Recebe uma vantagem adicional em situações críticas.",


    avancado:
    "Situações improváveis tendem a favorecer o operador.",


    efeitos:{

        sobrevivencia:{

            sorte:true

        }

    }

},


{

    id:"vigoroso_2",

    nome:"Vigoroso",

    custo:1,

    pre:"Vigor D8",

    desc:
    "O agente possui resistência física acima do normal.",


    basico:
    "Suporta esforço prolongado e desgaste físico.",


    avancado:
    "Opera por longos períodos sem perda significativa.",


    efeitos:{

        sobrevivencia:{

            vigor:+1

        }

    }

}

];
const MAP_VANTAGENS = {

    combate:
    vantagensCombate,

    pressao:
    vantagensPressao,

    tecnologia:
    vantagensTecnologia,

    sobrevivencia:
    vantagensSobrevivencia

};
window.vantagensCombate = vantagensCombate;
window.vantagensPressao = vantagensPressao;
window.vantagensTecnologia = vantagensTecnologia;
window.vantagensSobrevivencia = vantagensSobrevivencia;
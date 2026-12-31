/*==================================================
AUDIO ST0 - SISTEMA
==================================================*/
window.ST0_AUDIO={

    ativo:true,

    volume:0.10,

    volumeMusica:0.05,

    musica:null,

    sons:{},


    ui:{

        clique:{
            arquivo:"assets/audio/ui/ui-click.mp3",
            volume:0.25
        },


        abrir:{
            arquivo:"assets/audio/ui/ui-open.mp3",
            volume:0.60
        },


        fechar:{
            arquivo:"assets/audio/ui/ui-close.mp3",
            volume:0.45
        },

        virar:{
            arquivo:"assets/audio/ui/ui-card-flip.mp3",
            volume:0.04
        }

    }

};
/*==================================================
SONS DE STATUS / COMBATE
==================================================*/

/*==================================================
SOM GLOBAL DE MODAIS
==================================================*/


const ST0_SHOW_MODAL =
HTMLDialogElement.prototype.showModal;


HTMLDialogElement.prototype.showModal =
function(){

    tocarSomSistema(
        "abrir"
    );


    return ST0_SHOW_MODAL.apply(
        this,
        arguments
    );

};



const ST0_SHOW_DIALOG =
HTMLDialogElement.prototype.show;


HTMLDialogElement.prototype.show =
function(){

    tocarSomSistema(
        "abrir"
    );


    return ST0_SHOW_DIALOG.apply(
        this,
        arguments
    );

};



const ST0_CLOSE_MODAL =
HTMLDialogElement.prototype.close;


HTMLDialogElement.prototype.close =
function(){

    tocarSomSistema(
        "fechar"
    );


    return ST0_CLOSE_MODAL.apply(
        this,
        arguments
    );

};

function somVirarProtocolo(){

    tocarSomSistema(
        "virar"
    );

}


/*==================================================
REGISTRO DE SONS
==================================================*/
function registrarSomUI(
    id
){

    const dados =
        ST0_AUDIO.ui[id];


    if(!dados)
        return;


    const audio =
        new Audio(
            dados.arquivo
        );


    audio.preload="auto";


    ST0_AUDIO.sons[id]={

        audio:audio,

        volume:dados.volume

    };

}

/*==================================================
TOCAR SOM
==================================================*/

function tocarSom(
    id
){

    if(
        !ST0_AUDIO.ativo
    )
        return;


    const registro =
        ST0_AUDIO.sons[id];


    if(!registro)
        return;


    const audio =
        registro.audio;


    audio.currentTime=0;


    audio.volume =
        registro.volume *
        ST0_AUDIO.volume;


    audio.play()
    .catch(()=>{});

}



/*==================================================
TOCAR SOM DIRETO
==================================================*/

function tocarFX(
    caminho,
    volume=ST0_AUDIO.volume
){

    if(
        !ST0_AUDIO.ativo ||
        !caminho
    )
        return;


    const audio =
        new Audio(caminho);


    audio.volume =
        Math.max(
            0,
            Math.min(
                1,
                volume
            )
        );


    audio.play()
    .catch(()=>{});

}





/*==================================================
SISTEMA UI
==================================================*/

function tocarSomSistema(
    tipo
){

    tocarSom(
        tipo
    );

}





/*==================================================
REGISTRO UI
==================================================*/

registrarSomUI(
    "clique",
    ST0_AUDIO.ui.clique
);


registrarSomUI(
    "abrir",
    ST0_AUDIO.ui.abrir
);


registrarSomUI(
    "fechar",
    ST0_AUDIO.ui.fechar
);


registrarSomUI(
    "virar",
    ST0_AUDIO.ui.virar
);




/*==================================================
CLICK GLOBAL ST0
==================================================*/

document.addEventListener(
    "click",
    e=>{

        const elemento =
            e.target.closest(
                "button,input,select,[onclick],a"
            );


        if(!elemento)
            return;


        if(
            elemento.disabled
        )
            return;


        tocarSomSistema(
            "clique"
        );

    }
);

/*==================================================
AUDIO ST0 - ARMAS
==================================================*/
/*==================================================
SONS DE FERIMENTO
==================================================*/

ST0_AUDIO.status={

    batimento_nivel2:{

        arquivo:
            "assets/audio/status/heartbeat_slow.mp3",

        volume:
            0.10

    },


    batimento_nivel3:{

        arquivo:
            "assets/audio/status/heartbeat_fast.mp3",

        volume:
            0.20

    }

};





/*==================================================
REGISTRAR SOM STATUS
==================================================*/

function registrarSomStatus(
    id
){

    const dados =
        ST0_AUDIO.status[id];


    if(!dados)
        return;



    const audio =
        new Audio(
            dados.arquivo
        );


    audio.preload="auto";


    ST0_AUDIO.sons[id]={

        audio:audio,

        volume:dados.volume

    };

}





/*==================================================
REGISTRO DOS SONS
==================================================*/

registrarSomStatus(
    "batimento_nivel2"
);


registrarSomStatus(
    "batimento_nivel3"
);





/*==================================================
CONTROLE BATIMENTO
==================================================*/

ST0_AUDIO.batimentoFerimento=null;





/*==================================================
TOCAR BATIMENTO
==================================================*/

function tocarBatimentoFerimento(
    nivel
){

    let id=null;



    if(
        nivel===2
    ){

        id=
            "batimento_nivel2";

    }



    if(
        nivel>=3
    ){

        id=
            "batimento_nivel3";

    }



    if(!id)
        return;



    if(
        ST0_AUDIO.batimentoFerimento
    ){

        if(
            ST0_AUDIO.batimentoFerimento.id===id
        )
            return;



        ST0_AUDIO.batimentoFerimento.audio.pause();

        ST0_AUDIO.batimentoFerimento.audio.currentTime=0;

    }



    const registro =
        ST0_AUDIO.sons[id];


    if(!registro)
        return;



    const audio =
        registro.audio;



    audio.loop=true;

    audio.currentTime=0;

    audio.volume=
        registro.volume;



    ST0_AUDIO.batimentoFerimento={

        id:id,

        audio:audio

    };



    audio.play()
    .catch(()=>{});

}





/*==================================================
PARAR BATIMENTO
==================================================*/

function pararBatimentoFerimento(){

    if(
        !ST0_AUDIO.batimentoFerimento
    )
        return;



    const audio =
        ST0_AUDIO.batimentoFerimento.audio;



    audio.pause();

    audio.currentTime=0;



    ST0_AUDIO.batimentoFerimento=null;

}





/*==================================================
ATUALIZAR SOM DE FERIMENTO
==================================================*/

function atualizarSomFerimento(){

    const nivel =
        ST0.estado.ferimentos;



    if(
        nivel<2
    ){

        pararBatimentoFerimento();

        return;

    }



    tocarBatimentoFerimento(
        nivel
    );

}


/*==================================================
REGISTRO DE SONS DE ARMAS
==================================================*/

function registrarSomArma(
    id,
    caminho,
    volume=0.10
){

    const audio =
        new Audio(caminho);


    audio.preload="auto";

    audio.volume=volume;


    ST0_AUDIO.sons[id]=audio;

}





/*==================================================
TOCAR SOM DE ARMA
==================================================*/

function somArma(
    id
){

    if(
        !ST0_AUDIO.ativo
    )
        return;


    const audio =
        ST0_AUDIO.sons[id];


    if(!audio)
        return;


    audio.currentTime=0;


    audio.volume=
        ST0_AUDIO.volume;


    audio.play()
    .catch(()=>{});

}





/*==================================================
MAPAS DE DISPARO
==================================================*/

const SONS_DISPARO={

    pistolas:
        "fire_pistol",

    revolveres:
        "fire_revolver",

    smgs:
        "fire_smg",

    rifles:
        "fire_rifle",

    precisao:
        "fire_sniper",

    escopetas:
        "fire_shotgun",

    pesadas:
        "fire_lmg",

    arcos:
        "fire_bow"

};





/*==================================================
MAPAS DE RECARGA
==================================================*/

const SONS_RECARGA={

    pistolas:
        "reload_pistol",

    revolveres:
        "reload_revolver",

    smgs:
        "reload_smg",

    rifles:
        "reload_rifle",

    precisao:
        "reload_sniper",

    escopetas:
        "reload_shotgun",

    pesadas:
        "reload_lmg",

    arcos:
        "reload_bow"

};





/*==================================================
DISPARO
==================================================*/

function somDisparo(
    arma
){

    if(!arma)
        return;



    if(
        arma.subcategoria==="pesadas"
    ){

        switch(arma.tipo){

            case "Metralhadora":
                return somArma(
                    "fire_lmg"
                );


            case "Lança-Granadas":
                return somArma(
                    "fire_grenade"
                );

 case "Lança-Foguete":
                return somArma(
                    "fire_rocket"
                );



        }

    }



    if(
        arma.subcategoria==="precisao"
    ){

        if(
            arma.tipo==="Arco"
        )
            return somArma(
                "fire_bow"
            );


        return somArma(
            "fire_sniper"
        );

    }



    const som =
        SONS_DISPARO[
            arma.subcategoria
        ];


    if(som)
        somArma(som);

}





/*==================================================
RECARGA
==================================================*/

function somRecarga(
    arma
){

    if(!arma)
        return;



    if(
        arma.subcategoria==="pesadas"
    ){

        switch(arma.tipo){

            case "Metralhadora":
                return somArma(
                    "reload_lmg"
                );


            case "Lança-Granadas":
                return somArma(
                    "reload_grenade"
                );

 case "Lança-Foguete":
                return somArma(
                    "reload_rocket"
                );



        }

    }



    if(
        arma.subcategoria==="precisao"
    ){

        if(
            arma.tipo==="Arco"
        )
            return somArma(
                "reload_bow"
            );


        return somArma(
            "reload_sniper"
        );

    }



    const som =
        SONS_RECARGA[
            arma.subcategoria
        ];


    if(som)
        somArma(som);

}

/*==================================================
REGISTRO ARQUIVOS DE ARMAS
==================================================*/

const AUDIO_ARMAS={

    fire_pistol:"fire_pistol.mp3",
    reload_pistol:"reload_pistol.mp3",

    fire_revolver:"fire_revolver.mp3",
    reload_revolver:"reload_revolver.mp3",

    fire_smg:"fire_smg.mp3",
    reload_smg:"reload_smg.mp3",

    fire_rifle:"fire_rifle.mp3",
    reload_rifle:"reload_rifle.mp3",

    fire_sniper:"fire_sniper.mp3",
    reload_sniper:"reload_sniper.mp3",

    fire_shotgun:"fire_shotgun.mp3",
    reload_shotgun:"reload_shotgun.mp3",

    fire_lmg:"fire_lmg.mp3",
    reload_lmg:"reload_lmg.mp3",

    fire_bow:"fire_bow.mp3",
    reload_bow:"reload_bow.mp3",

    fire_grenade:"fire_grenade.mp3",
    reload_grenade:"reload_grenade.mp3",

    fire_rocket:"fire_rocket.mp3",
    reload_rocket:"reload_rocket.mp3",

    fire_missile:"fire_missile.mp3",
    reload_missile:"reload_missile.mp3"

};



Object.entries(
    AUDIO_ARMAS
)
.forEach(
    ([id,arquivo])=>{

        registrarSomArma(
            id,
            `assets/audio/weapons/${arquivo}`
        );

    }
);
/*==================================================
AUDIO ST0 - MÚSICA
==================================================*/
/*==================================================
MÚSICA ST0
==================================================*/

ST0_AUDIO.musica=null;


const MUSICAS_ST0={

    menu:
        "assets/audio/music/menu.mp3",

    combate:
        "assets/audio/music/combat.mp3",

    perigo:
        "assets/audio/music/danger.mp3"

};



/*==================================================
TOCAR MÚSICA
==================================================*/

function tocarMusica(
    caminho,
    volume=ST0_AUDIO.volumeMusica,
    loop=true
){

    if(
        !ST0_AUDIO.ativo ||
        !caminho
    )
        return;


    if(ST0_AUDIO.musica){

        ST0_AUDIO.musica.pause();

        ST0_AUDIO.musica.currentTime=0;

    }



    volume=Math.max(
        0,
        Math.min(
            1,
            volume
        )
    );



    const audio =
        new Audio(caminho);



    audio.preload="auto";

    audio.loop=loop;

    audio.volume=volume;



    ST0_AUDIO.musica=
        audio;



    ST0_AUDIO.volumeMusica=
        volume;



    atualizarBarraVolume(
        "audio-musica-fill",
        volume
    );


    audio.play()
    .catch(()=>{});

}





/*==================================================
CONTROLE MÚSICA
==================================================*/

function pararMusica(){

    if(!ST0_AUDIO.musica)
        return;


    ST0_AUDIO.musica.pause();

    ST0_AUDIO.musica.currentTime=0;

}





function pausarMusica(){

    ST0_AUDIO.musica?.pause();

}





function continuarMusica(){

    if(
        !ST0_AUDIO.ativo ||
        !ST0_AUDIO.musica
    )
        return;


    ST0_AUDIO.musica
    .play()
    .catch(()=>{});

}





function alternarMusica(){

    if(!ST0_AUDIO.musica)
        return;


    if(
        ST0_AUDIO.musica.paused
    ){

        continuarMusica();

    }
    else{

        pausarMusica();

    }

}





/*==================================================
VOLUME
==================================================*/

function atualizarBarraVolume(
    id,
    valor
){

    const barra =
        document.getElementById(id);


    if(!barra)
        return;


    barra.style.width =
        `${valor*100}%`;

}





function definirVolumeFX(
    volume
){

    volume=Math.max(
        0,
        Math.min(
            1,
            volume
        )
    );


    ST0_AUDIO.volume=
        volume;


    atualizarBarraVolume(
        "audio-fx-fill",
        volume
    );

}





function definirVolumeMusica(
    volume
){

    volume=Math.max(
        0,
        Math.min(
            1,
            volume
        )
    );


    ST0_AUDIO.volumeMusica=
        volume;



    if(
        ST0_AUDIO.musica
    ){

        ST0_AUDIO.musica.volume=
            volume;

    }


    atualizarBarraVolume(
        "audio-musica-fill",
        volume
    );

}





function alterarVolume(
    tipo,
    direcao
){

    const passo=
        0.05 * direcao;


    if(
        tipo==="musica"
    ){

        definirVolumeMusica(
            ST0_AUDIO.volumeMusica+
            passo
        );


        return;

    }



    definirVolumeFX(
        ST0_AUDIO.volume+
        passo
    );

}





/*==================================================
CONTROLE RODA VOLUME
==================================================*/

function registrarControleVolume(
    id,
    tipo
){

    const controle =
        document.getElementById(id);


    if(!controle)
        return;



    controle.addEventListener(
        "wheel",
        e=>{

            e.preventDefault();


            alterarVolume(
                tipo,
                e.deltaY<0
                ?1
                :-1
            );

        },
        {
            passive:false
        }
    );

}





/*==================================================
INICIAR MÚSICA APÓS INTERAÇÃO
==================================================*/

function iniciarMusicaST0(){

    if(
        ST0_AUDIO.musica
    )
        return;


    tocarMusica(
        MUSICAS_ST0.menu,
        ST0_AUDIO.volumeMusica,
        true
    );

}





document.addEventListener(
    "click",
    ()=>{

        iniciarMusicaST0();

    },
    {
        once:true
    }
);





/*==================================================
CLICK GLOBAL UI
==================================================*/

document.addEventListener(
    "click",
    e=>{

        const elemento =
            e.target.closest(
                "button,input,select,textarea,[onclick],a,.btn"
            );


        if(!elemento)
            return;


        if(
            elemento.disabled ||
            elemento.classList.contains("disabled")
        )
            return;



        tocarSomSistema(
            "clique"
        );

    }
);





/*==================================================
INICIALIZA CONTROLES
==================================================*/

window.addEventListener(
    "load",
    ()=>{

        registrarControleVolume(
            "audio-fx",
            "fx"
        );


        registrarControleVolume(
            "audio-musica",
            "musica"
        );


        atualizarBarraVolume(
            "audio-fx-fill",
            ST0_AUDIO.volume
        );


        atualizarBarraVolume(
            "audio-musica-fill",
            ST0_AUDIO.volumeMusica
        );

    }
);
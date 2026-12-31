const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const { autoUpdater } = require("electron-updater");

let mainWindow;



function createWindow(){


    mainWindow = new BrowserWindow({

        width:1200,
        height:800,

        minWidth:1000,
        minHeight:700,


        icon:path.join(
            __dirname,
            "assets",
            "icon.ico"
        ),


        frame:false,

        transparent:false,

        backgroundColor:"#050505",


        title:"ST0 // SETOR FANTASMA",


        autoHideMenuBar:true,


        webPreferences:{

            nodeIntegration:true,

            contextIsolation:false

        }


    });



    mainWindow.loadFile(

        path.join(
            __dirname,
            "index.html"
        )

    );



    mainWindow.once(
        "ready-to-show",
        ()=>{

            mainWindow.show();

        }

    );


}




// =================================
// SISTEMA DE ATUALIZAÇÃO ST0
// =================================


function verificarAtualizacao(){


    if(!app.isPackaged){

        console.log(
            "ST0 em modo desenvolvimento. Update ignorado."
        );

        return;

    }


    console.log(
        "Procurando atualização..."
    );


    autoUpdater.checkForUpdates();


}



autoUpdater.on(
"checking-for-update",
()=>{

    console.log(
        "Verificando atualização..."
    );

});




autoUpdater.on(
"update-available",
(info)=>{


    console.log(
        "Atualização encontrada:",
        info.version
    );


    if(mainWindow){

        mainWindow.webContents.send(
            "update-disponivel",
            info.version
        );

    }


});




autoUpdater.on(
"update-not-available",
()=>{


    console.log(
        "ST0 está atualizado."
    );


});




autoUpdater.on(
"download-progress",
(progress)=>{


    console.log(
        `Download: ${Math.round(progress.percent)}%`
    );


    if(mainWindow){

        mainWindow.webContents.send(
            "update-progresso",
            progress.percent
        );

    }


});




// versão já baixada, aguardando reinício
let versaoBaixada = null;


// o popup é desenhado pela interface (Atualizacao.js)
function avisarAtualizacaoPronta(){

    if(mainWindow && versaoBaixada){

        mainWindow.webContents.send(
            "update-pronto",
            versaoBaixada
        );

    }

}


autoUpdater.on(
"update-downloaded",
(info)=>{


    console.log(
        "Atualização pronta."
    );


    versaoBaixada = info.version;

    avisarAtualizacaoPronta();


});


// a interface pergunta ao abrir, caso o download termine antes dela carregar
ipcMain.on(
"update-consultar",
avisarAtualizacaoPronta
);


ipcMain.on(
"update-instalar",
()=>{

    autoUpdater.quitAndInstall();

});





autoUpdater.on(
"error",
(error)=>{


    console.log(
        "Erro no updater:",
        error
    );


});






app.whenReady()
.then(()=>{


    createWindow();


    verificarAtualizacao();


});






app.on(
"window-all-closed",
()=>{


    if(
        process.platform !== "darwin"
    ){

        app.quit();

    }


});






app.on(
"activate",
()=>{


    if(
        BrowserWindow
        .getAllWindows()
        .length === 0
    ){

        createWindow();

    }


});






ipcMain.on(
"janela-minimizar",
()=>{

    mainWindow.minimize();

});






ipcMain.on(
"janela-maximizar",
()=>{


    if(mainWindow.isMaximized()){


        mainWindow.restore();


    }else{


        mainWindow.maximize();


    }


});






ipcMain.on(
"janela-fechar",
()=>{

    mainWindow.close();

});
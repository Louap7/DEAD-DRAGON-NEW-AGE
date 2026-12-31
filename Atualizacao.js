//==================================================
// ST0 • POPUP DE ATUALIZAÇÃO
//==================================================

// ipcRenderer já é declarado no Core.js

function mostrarPopupAtualizacao(versao){

    const dialog =
        document.getElementById("st0Update");

    if(!dialog || dialog.open)
        return;

    document.getElementById("updateVersao").textContent =
        versao;

    dialog.showModal();

}


document.getElementById("updateReiniciar").onclick = (evento)=>{

    evento.target.disabled = true;
    evento.target.textContent = "Reiniciando...";

    ipcRenderer.send("update-instalar");

};


// ESC não fecha: a atualização é obrigatória, como antes
document.getElementById("st0Update")
.addEventListener("cancel", evento=>evento.preventDefault());


ipcRenderer.on(
    "update-pronto",
    (evento,versao)=>mostrarPopupAtualizacao(versao)
);

ipcRenderer.send("update-consultar");

window.mostrarPopupAtualizacao =
    mostrarPopupAtualizacao;

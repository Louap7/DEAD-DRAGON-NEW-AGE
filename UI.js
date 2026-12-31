//==================================================
// ST0 • SISTEMA DE ABAS
//==================================================
function iniciarAbas(){

    const botoes =
        document.querySelectorAll(".tab");


    botoes.forEach(botao=>{

        botao.addEventListener("click",()=>{

            const destino =
                botao.dataset.aba;


            document
            .querySelectorAll(".aba")
            .forEach(aba=>
                aba.classList.remove("ativo")
            );


            botoes.forEach(b=>
                b.classList.remove("active")
            );


            botao.classList.add("active");


            const pagina =
                document.getElementById(destino);


            if(!pagina)
                return;


            pagina.classList.add("ativo");



            switch(destino){


                case "equipamentos":

                    renderEquipamentos?.();

                break;



                case "pericias":

                    renderPericias?.();

                    atualizarPainelPericias?.();

                break;



                case "vantagens":

                    renderVantagens?.();

                    atualizarPainelVantagens?.();

                break;



                case "atributos":

                    atualizarPainelAtributos?.();

                break;

case "protocolos":

    requestAnimationFrame(()=>{

      

        renderProtocolos?.();

        renderProtocolosComprados?.();

        renderProtocolosAtivos?.();

        atualizarPainelProtocolos?.();

    });

break;


            }

        });

    });

}

window.iniciarAbas =
iniciarAbas;



document.addEventListener(
"DOMContentLoaded",
()=>{

    iniciarAbas();

});


function iniciarAbasVantagens() {

  const tabs = document.querySelectorAll(".tab-vantagem");
  const abas = document.querySelectorAll(".v-aba");

  tabs.forEach(tab => {

    tab.addEventListener("click", () => {

      const alvo = tab.dataset.vaba;

      tabs.forEach(t => t.classList.remove("active"));
      abas.forEach(a => a.classList.remove("ativo"));

      tab.classList.add("active");

      const aba = document.getElementById("v-" + alvo);
      if (aba) aba.classList.add("ativo");

    });

  });

}



ST0.criacao = {

    pontosAtributo: 5,
    pontosPericia: 12,
    vantagens: 2,

    limiteAtributo: 5,
    limitePericia: 12,
    limiteVantagem: 2,

    vantagensCompradas:{}
}




window.atualizarPainelPatente =
    atualizarPainelPatente;
function atualizarUI() {
  try {
    ST0?.renderLoja?.();
    ST0?.renderEquipamentos?.();
    ST0?.renderVantagens?.();
    ST0?.renderPericias?.();
  } catch (e) {
    console.warn("Erro atualizarUI:", e);
  }
}


ST0.agente.complicacoes =
  document.getElementById("complicacoes")?.value || "";

ST0.agente.anotacoes =
  document.getElementById("anotacoes")?.value || "";
  
//==================================================
// ALERTA
//==================================================

function mostrarDialogo(
    titulo,
    texto,
    botoes=[
        {
            texto:"OK"
        }
    ]
){

    const dialog=

        document.getElementById(

            "st0Dialog"

        );

    const tituloEl=

        document.getElementById(

            "dialogTitulo"

        );

    const textoEl=

        document.getElementById(

            "dialogTexto"

        );

    const botoesEl=

        document.getElementById(

            "dialogBotoes"

        );

    tituloEl.textContent=titulo;

    textoEl.innerHTML=texto;

    botoesEl.innerHTML="";

    botoes.forEach(botao=>{

        const b=

            document.createElement(

                "button"

            );

        b.textContent=

            botao.texto;

        if(botao.classe){

            b.className=

                botao.classe;

        }

        b.onclick=()=>{

            dialog.close();

            botao.acao?.();

        };

        botoesEl.appendChild(

            b

        );

    });

    dialog.showModal();

}

function mostrarAlerta(
    titulo,
    texto
){

    mostrarDialogo(

        titulo,

        texto,

        [

            {

                texto:"OK",

                classe:"dialog-confirmar"

            }

        ]

    );

}
//==================================================
// MOSTRAR CONFIRMAÇÃO
//==================================================
function mostrarConfirmacao(
    titulo,
    texto,
    confirmar
){

    mostrarDialogo(

        titulo,

        texto,

        [

            {

                texto:"Cancelar",

                classe:"dialog-cancelar"

            },

            {

                texto:"Confirmar",

                classe:"dialog-confirmar",

                acao:confirmar

            }

        ]

    );

}
/*==================================================
ST0 BOOT SCREEN V3
==================================================*/
ST0.registros = [

    {
        id: 1,

        categoria: "missao",

        prioridade: "critica",

        titulo: "Operação Atlas",

        texto: "Equipe Alfa infiltrou o complexo.",

        data: "08/07/2038",

        hora: "22:17",

        favorito: false
    }

];
/*==================================================
REGISTRO OPERACIONAL
==================================================*/

if (!ST0.registros) {

    ST0.registros = [];

}
let filtroRegistro = "";
let categoriaFiltro = "todos";

let prioridadeFiltro = "todos";
/*==================================================
PESQUISA DE REGISTROS
==================================================*/

function pesquisarRegistros(){

    const campo = document.getElementById(
        "pesquisaRegistro"
    );


    if(!campo) return;


    filtroRegistro = campo.value
        .toLowerCase()
        .trim();


    renderRegistros();

}
/*==================================================
FILTROS REGISTRO
==================================================*/

function aplicarFiltrosRegistro(){


    categoriaFiltro =
        document
        .getElementById("filtroCategoria")
        .value;



    prioridadeFiltro =
        document
        .getElementById("filtroPrioridade")
        .value;



    renderRegistros();

}
/*==================================================
CONTADOR
==================================================*/

function atualizarTotalRegistros() {

    const total = document.getElementById("totalRegistros");

    if (!total) return;

    total.textContent = ST0.registros.length;

}

/*==================================================
ID ÚNICO
==================================================*/

function gerarIDRegistro() {

    return Date.now() + Math.floor(Math.random() * 1000);

}

/*==================================================
CÓDIGO OPERACIONAL
==================================================*/

function gerarCodigoRegistro() {

    const numero = ST0.registros.length + 1;

    return "LOG-" + String(numero).padStart(5, "0");

}

/*==================================================
DATA
==================================================*/

function dataRegistro() {

    const agora = new Date();

    return agora.toLocaleDateString("pt-BR", {

        day: "2-digit",
        month: "2-digit",
        year: "numeric"

    });

}

/*==================================================
HORA
==================================================*/

function horaRegistro() {

    const agora = new Date();

    return agora.toLocaleTimeString("pt-BR", {

        hour: "2-digit",
        minute: "2-digit"

    });

}

/*==================================================
LIMPAR FORMULÁRIO
==================================================*/

function limparFormularioRegistro() {

    const categoria = document.getElementById("registroCategoria");

    const prioridade = document.getElementById("registroPrioridade");

    const titulo = document.getElementById("registroTitulo");

    const texto = document.getElementById("registroTexto");


    if(categoria)
        categoria.value = "missao";


    if(prioridade)
        prioridade.value = "normal";


    if(titulo)
        titulo.value = "";


    if(texto)
        texto.value = "";


}
/*==================================================
INICIALIZAÇÃO
==================================================*/

function iniciarRegistro(){

    carregarRegistros();

    atualizarTotalRegistros();

    renderRegistros();

}
/*==================================================
ADICIONAR REGISTRO
==================================================*/

function adicionarRegistro() {


    const categoria =
        document.getElementById("registroCategoria").value;


    const prioridade =
        document.getElementById("registroPrioridade").value;


    const titulo =
        document
        .getElementById("registroTitulo")
        .value
        .trim();


    const texto =
        document
        .getElementById("registroTexto")
        .value
        .trim();



    if(!titulo){

        alert("Informe um título para o registro.");

        return;

    }


    if(!texto){

        alert("Informe uma descrição.");

        return;

    }



    const registro = {


        id: gerarIDRegistro(),


        codigo: gerarCodigoRegistro(),


        categoria: categoria,


        prioridade: prioridade,


        titulo: titulo,


        texto: texto,


        data: dataRegistro(),


        hora: horaRegistro(),


        timestamp: Date.now(),


        favorito:false


    };



    ST0.registros.unshift(registro);



    salvarRegistros();


    atualizarTotalRegistros();


    renderRegistros();


    limparFormularioRegistro();



}

/*==================================================
SALVAR
==================================================*/

function salvarRegistros() {

    localStorage.setItem(

        "st0_registros",

        JSON.stringify(ST0.registros)

    );

}
/*==================================================
CARREGAR
==================================================*/

function carregarRegistros() {

    const dados = localStorage.getItem("st0_registros");

    if (!dados) return;

    try{

        ST0.registros = JSON.parse(dados);

    }

    catch(e){

        console.error(e);

        ST0.registros=[];

    }

}
/*==================================================
RENDERIZAR REGISTROS
==================================================*/
/*==================================================
RENDERIZAR REGISTROS
==================================================*/

function renderRegistros() {

    const lista = document.getElementById("listaRegistros");

    if (!lista) return;


    lista.innerHTML = "";


    const registros = ST0.registros || [];


    const pesquisa = 
        (typeof filtroRegistro !== "undefined")
        ? filtroRegistro
        : "";


    const categoria =
        (typeof categoriaFiltro !== "undefined")
        ? categoriaFiltro
        : "todos";


    const prioridade =
        (typeof prioridadeFiltro !== "undefined")
        ? prioridadeFiltro
        : "todos";



    const registrosFiltrados = registros.filter(registro => {


       const textoBusca = (

(registro.codigo ?? "")+
" "+
(registro.categoria ?? "")+
" "+
(registro.prioridade ?? "")+
" "+
(registro.titulo ?? "")+
" "+
(registro.texto ?? "")

).toLowerCase();



        const pesquisaOk =

            !pesquisa ||

            textoBusca.includes(
                pesquisa.toLowerCase()
            );



        const categoriaOk =

            categoria === "todos"

            ||

            registro.categoria === categoria;



        const prioridadeOk =

            prioridade === "todos"

            ||

            registro.prioridade === prioridade;



        return (

            pesquisaOk

            &&

            categoriaOk

            &&

            prioridadeOk

        );


    });



    if(registrosFiltrados.length === 0){

        lista.innerHTML = `

            <div class="registro-vazio">

                <h3>NENHUM REGISTRO</h3>

                <p>

                    Nenhum registro corresponde ao filtro atual.

                </p>

            </div>

        `;

        return;

    }



    registrosFiltrados.forEach(registro => {


        const card = document.createElement("div");


        card.className = "registro-card";


        card.dataset.registro = registro.id;



        card.innerHTML = `

            <div class="registro-card-topo">


                <span class="registro-badge">

                    ${registro.codigo}

                </span>


                <span class="registro-data">

                    ${registro.data} • ${registro.hora}

                </span>


            </div>



            <div class="registro-meta">


                <span class="registro-categoria categoria-${registro.categoria}">

                    ${registro.categoria.toUpperCase()}

                </span>



                <span class="registro-prioridade prioridade-${registro.prioridade}">

                    ${registro.prioridade.toUpperCase()}

                </span>


            </div>




            <h3 class="registro-titulo">

                ${registro.titulo}

            </h3>




            <p class="registro-texto">

                ${registro.texto}

            </p>




            <div class="registro-footer">


               <button 
class="btn-editar"
onclick="editarRegistro(${registro.id})">

EDITAR

</button>


<button
class="btn-excluir"
onclick="excluirRegistro(${registro.id})">

EXCLUIR

</button>


            </div>

        `;



        lista.appendChild(card);


    });


}
/*==================================================
FAVORITAR
==================================================*/

function favoritarRegistro(id){

}


/*==================================================
EDITAR REGISTRO NO CARD
==================================================*/

function editarRegistro(id){

    const registro = ST0.registros.find(
        r => r.id === id
    );


    const card = document.querySelector(
        `[data-registro="${id}"]`
    );


    if(!registro || !card) return;



    card.innerHTML = `

        <div class="registro-editando">


            <h3>

                EDITANDO ${registro.codigo}

            </h3>



            <select class="edit-categoria">

                <option value="missao">
                    MISSÃO
                </option>

                <option value="equipamento">
                    EQUIPAMENTO
                </option>

                <option value="inteligencia">
                    INTELIGÊNCIA
                </option>

                <option value="comunicacao">
                    COMUNICAÇÃO
                </option>

                <option value="complicacao">
                    COMPLICAÇÃO
                </option>

                <option value="observacao">
                    OBSERVAÇÃO
                </option>

            </select>



            <select class="edit-prioridade">

                <option value="normal">
                    NORMAL
                </option>

                <option value="importante">
                    IMPORTANTE
                </option>

                <option value="critica">
                    CRÍTICA
                </option>

            </select>



            <input 
                class="edit-titulo"
                value="${registro.titulo}"
            >



            <textarea 
                class="edit-texto">${registro.texto}</textarea>



            <div class="registro-acoes">


                <button onclick="salvarEdicaoRegistro(${id})">

                    SALVAR

                </button>



                <button onclick="renderRegistros()">

                    CANCELAR

                </button>


            </div>


        </div>

    `;



    card.querySelector(".edit-categoria").value =
        registro.categoria;


    card.querySelector(".edit-prioridade").value =
        registro.prioridade;


}
/*==================================================
SALVAR EDIÇÃO
==================================================*/

function salvarEdicaoRegistro(id){

    const registro = ST0.registros.find(
        r => r.id === id
    );


    const card = document.querySelector(
        `[data-registro="${id}"]`
    );


    if(!registro || !card) return;



    registro.categoria =
        card.querySelector(".edit-categoria").value;


    registro.prioridade =
        card.querySelector(".edit-prioridade").value;


    registro.titulo =
        card.querySelector(".edit-titulo").value.trim();


    registro.texto =
        card.querySelector(".edit-texto").value.trim();



    salvarRegistros();


    renderRegistros();

}
/*==================================================
EXCLUIR REGISTRO
==================================================*/

let registroParaExcluir = null;


/*==================================================
ABRIR MODAL EXCLUSÃO
==================================================*/

function excluirRegistro(id){

    registroParaExcluir = id;


    document
    .getElementById("modalExcluirRegistro")
    .classList.add("ativo");

}



/*==================================================
CONFIRMAR EXCLUSÃO
==================================================*/

function confirmarExclusaoRegistro(){

    if(!registroParaExcluir)
        return;


    ST0.registros =
        ST0.registros.filter(
            registro =>
            registro.id !== registroParaExcluir
        );


    salvarRegistros();

    atualizarTotalRegistros();

    renderRegistros();


    fecharModalExcluir();

}



/*==================================================
FECHAR MODAL
==================================================*/

function fecharModalExcluir(){

    registroParaExcluir = null;


    document
    .getElementById("modalExcluirRegistro")
    .classList.remove("ativo");

}



// Variável global que guarda o índice do livro selecionado. 
// Inicialmente é 0, mas será atualizado quando a página de detalhes carregar.
var numeroLivro = 0;

function carregarDetalhes() {// preenche a página com os dados do livro selecionado.


    // pegar o número salvo no index
    numeroLivro = localStorage.getItem("livroSelecionado"); // Recupera do localStorage qual livro foi selecionado na página principal (index.html).


    if (!numeroLivro) { // Se nenhum livro foi selecionado, avisa o usuário e interrompe a função.
        alert("Nenhum livro selecionado!");
        return;
    }

    // carregar dados usando o padrão livro1_titulo, livro1_autor etc. Aqui a função pega todos os dados do livro do localStorage, viu?
    var titulo  = localStorage.getItem("livro" + numeroLivro + "_titulo");
    var autor   = localStorage.getItem("livro" + numeroLivro + "_autor");
    var status  = localStorage.getItem("livro" + numeroLivro + "_status");
    var ano     = localStorage.getItem("livro" + numeroLivro + "_ano");
    var genero  = localStorage.getItem("livro" + numeroLivro + "_genero");
    var sinopse = localStorage.getItem("livro" + numeroLivro + "_sinopse");
    var capa    = localStorage.getItem("livro" + numeroLivro + "_capa");

    // preenche campos. Atualiza os elementos HTML com os dados do livro carregados.

    document.getElementById("detTitulo").textContent  = titulo;
    document.getElementById("detAutor").textContent   = autor;
    document.getElementById("detAno").textContent     = ano || "—";// se estiver vazio, mostra "—"
    document.getElementById("detGenero").textContent  = genero || "—";
    document.getElementById("detSinopse").textContent = sinopse || "—"; 

    // select
    document.getElementById("detStatus").value = status;

  // Se houver uma capa, atribui o caminho/URL à tag <img> para exibir a capa.
        document.getElementById("capaLivro").src = capa;
    }


function salvarAlteracoes() { // quando o usuário muda o status do livro e clica em salvar.


    var novoStatus = document.getElementById("detStatus").value; // Pega o valor atual do select de status.


    localStorage.setItem("livro" + numeroLivro + "_status", novoStatus);// Atualiza o status do livro no localStorage.


    alert("Status atualizado com sucesso!");// Aviso para o usuário: "Deu certo, viu?""
}
function apagarLivro() { //Quando o usuário clica em "Apagar livro".


    excluirLivro(numeroLivro); // Chama a função que remove todas as informações do livro do localStorage e marca o livro como "apagado".
    alert("Livro excluído com sucesso!");//"deu certo, viu?""
    window.location.href = "index.html";// Redireciona de volta para a página principal. Usamos window.location.href para garantir que a página só mude depois que a exclusão acontecer.

}

function voltar() {//Volta para a página principal sem fazer alterações.
    window.location.href = "index.html";
}

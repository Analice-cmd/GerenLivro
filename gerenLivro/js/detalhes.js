var numeroLivro = 0;

function carregarDetalhes() {

    // pegar o número salvo no index
    numeroLivro = localStorage.getItem("livroSelecionado");

    if (!numeroLivro) {
        alert("Nenhum livro selecionado!");
        return;
    }

    // carregar dados usando o padrão livro1_titulo, livro1_autor etc.
    var titulo  = localStorage.getItem("livro" + numeroLivro + "_titulo");
    var autor   = localStorage.getItem("livro" + numeroLivro + "_autor");
    var status  = localStorage.getItem("livro" + numeroLivro + "_status");
    var ano     = localStorage.getItem("livro" + numeroLivro + "_ano");
    var genero  = localStorage.getItem("livro" + numeroLivro + "_genero");
    var sinopse = localStorage.getItem("livro" + numeroLivro + "_sinopse");
    var capa    = localStorage.getItem("livro" + numeroLivro + "_capa");

    // preencher campos
    document.getElementById("detTitulo").textContent  = titulo;
    document.getElementById("detAutor").textContent   = autor;
    document.getElementById("detAno").textContent     = ano || "—";
    document.getElementById("detGenero").textContent  = genero || "—";
    document.getElementById("detSinopse").textContent = sinopse || "—"; 

    // select
    document.getElementById("detStatus").value = status;

    // capa
    if (capa) {
        document.getElementById("capaLivro").src = capa;
    }
}

function salvarAlteracoes() {

    var novoStatus = document.getElementById("detStatus").value;

    localStorage.setItem("livro" + numeroLivro + "_status", novoStatus);

    alert("Status atualizado com sucesso!");
}
function apagarLivro() {

    excluirLivro(numeroLivro);
    alert("Livro excluído com sucesso!");
    window.location.href = "index.html";
}

function voltar() {
    window.location.href = "index.html";
}

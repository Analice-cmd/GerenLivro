// ==============================
// CARREGAR A TELA DE CADASTRO
// ==============================

function carregarCadastro() {
    console.log("Tela de cadastro carregada");
}

// ==============================
// SALVAR LIVRO NOVO
// ==============================

function salvarCadastro() {

    var titulo  = document.getElementById("campoTitulo").value;
    var autor   = document.getElementById("campoAutor").value;
    var status  = document.getElementById("campoStatus").value;
    var ano     = document.getElementById("campoAno").value;
    var genero  = document.getElementById("campoGenero").value;
    var sinopse = document.getElementById("campoSinopse").value;
    var arquivoCapa = document.getElementById("campoCapa").files[0];

    if (titulo === "" || autor === "" || status === "" || ano === "" || genero === "" || sinopse === "") {
        alert("Preencha os dados do livro!");
        return;
    }

    // SE TEM FOTO
    if (arquivoCapa) {

        var leitor = new FileReader();

        leitor.onload = function(evento) { 

            var imagemBase64 = evento.target.result;

            salvarLivro(titulo, autor, status, ano, genero, sinopse, imagemBase64);

            alert("Livro cadastrado com sucesso!");
            window.location.href = "index.html";
        };

        leitor.readAsDataURL(arquivoCapa);
    }

    // SE NÃO TEM FOTO
    else {

        salvarLivro(titulo, autor, status, ano, genero, sinopse, "");

        alert("Livro cadastrado com sucesso!");
        window.location.href = "index.html";
    }
}

function voltar() {
    window.location.href = "index.html";
}
    


// ==============================
// CARREGAR A TELA DE CADASTRO
// ==============================

function carregarCadastro() {
    console.log("Tela de cadastro carregada");//registra no console que a tela de cadastro foi aberta.
}

// ==============================
// SALVAR LIVRO NOVO
// ==============================

function salvarCadastro() {//quando o usuário clica em "Salvar" no formulário de cadastro.

    var titulo  = document.getElementById("campoTitulo").value;// PEGA VALORES DO FORMULÁRIO(usando os IDs dos campos...)
    var autor   = document.getElementById("campoAutor").value;
    var status  = document.getElementById("campoStatus").value;
    var ano     = document.getElementById("campoAno").value;
    var genero  = document.getElementById("campoGenero").value;
    var sinopse = document.getElementById("campoSinopse").value;
    var arquivoCapa = document.getElementById("campoCapa").files[0]; // `arquivoCapa` é o arquivo de imagem que o usuário pode ter selecionado.


    if (titulo === "" || autor === "" || status === "" || ano === "" || genero === "" || sinopse === "") {//PREENCHEU TUDO?
        alert("Preencha os dados do livro!");
        return;
    }

    // SE TEM FOTO
    if (arquivoCapa) {

        var leitor = new FileReader(); // Cria um objeto FileReader para ler o arquivo de imagem selecionado.

        leitor.onload = function(evento) {  // Arquivo arregado,função em acao(com um evento criado)

            var imagemBase64 = evento.target.result;// Converte a imagem em uma string base64, que pode ser salva no localStorage.

            salvarLivro(titulo, autor, status, ano, genero, sinopse, imagemBase64); // Chama a função salvarLivro (do arquivo main.js) para realmente salvar o livro com a capa.


            alert("Livro cadastrado com sucesso!");//"DEU CERTO, VIU?"
            window.location.href = "index.html";
        };

        leitor.readAsDataURL(arquivoCapa); // Inicia a leitura do arquivo como Data URL (base64).
    }

    // SE NÃO TEM FOTO
    else {

        salvarLivro(titulo, autor, status, ano, genero, sinopse, "");// Salva o livro sem capa (passa string vazia para o parâmetro de capa).

        alert("Livro cadastrado com sucesso!");//"DEU CERTO, VIU? MESMO SEM A CAPA"
        window.location.href = "index.html";// volta para a página principal
    }
}

function voltar() {// Volta para a página principal sem salvar nada.
    window.location.href = "index.html";
}
    


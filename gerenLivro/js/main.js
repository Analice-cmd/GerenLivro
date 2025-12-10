// =======================================
// PEGAR QUANTOS LIVROS EXISTEM
// =======================================

function pegarTotal() {
    var total = localStorage.getItem("totalLivros");

    if (total === null) {
        return 0;
    }

    return Number(total);
}



// =======================================
// SALVAR UM LIVRO SIMPLES
// =======================================

function salvarLivro(titulo, autor, status,ano, genero, sinopse, capa) {
    var total = pegarTotal();          
    var novoNumero = total + 1;       

    // salva cada parte separada no localStorage
    localStorage.setItem("livro" + novoNumero + "_titulo", titulo);
    localStorage.setItem("livro" + novoNumero + "_autor", autor);
    localStorage.setItem("livro" + novoNumero + "_status", status);
    localStorage.setItem("livro" + novoNumero + "_ano", ano);
    localStorage.setItem("livro" + novoNumero + "_genero", genero);
    localStorage.setItem("livro" + novoNumero + "_sinopse", sinopse);
    localStorage.setItem("livro" + novoNumero + "_capa", capa);

    // atualiza o total de livros
    localStorage.setItem("totalLivros", novoNumero);
}



// =======================================
// PEGAR INFORMAÇÕES DE UM LIVRO
// (ÚTIL PARA A TELA DE DETALHES)
// =======================================

function pegarLivro(numero) {
    var titulo = localStorage.getItem("livro" + numero + "_titulo");
    var autor  = localStorage.getItem("livro" + numero + "_autor");
    var status = localStorage.getItem("livro" + numero + "_status");
    var ano    = localStorage.getItem("livro" + numero + "_ano");
    var genero = localStorage.getItem("livro" + numero + "_genero");
    var sinopse = localStorage.getItem("livro" + numero + "_sinopse");
    var capa   = localStorage.getItem("livro" + numero + "_capa");

    return {
        titulo: titulo,
        autor: autor,
        status: status,
        ano : ano,
        genero : genero,
        sinopse : sinopse,
        capa : capa
    };
}



// =======================================
// MUDAR STATUS DE UM LIVRO (PARA DETALHES)
// =======================================

function atualizarStatus(numero, novoStatus) {
    localStorage.setItem("livro" + numero + "_status", novoStatus);
}



// =======================================
// EXCLUIR LIVRO (PARA FUTURO SE QUISER)
// =======================================

function excluirLivro(numero) {
    localStorage.removeItem("livro" + numero + "_titulo");
    localStorage.removeItem("livro" + numero + "_autor");
    localStorage.removeItem("livro" + numero + "_status");
    localStorage.removeItem("livro" + numero + "_ano");
    localStorage.removeItem("livro" + numero + "_genero");
    localStorage.removeItem("livro" + numero + "_sinopse");
    localStorage.removeItem("livro" + numero + "_capa");

    localStorage.setItem("livro" + numero + "_apagado", "sim");
}



// =======================================
// LIMPAR A ESTANTE INTEIRA (OPCIONAL)
// =======================================

function limparEstante() {
    localStorage.clear();
}

var sugestoes = [
    { titulo: "O Pequeno Príncipe", autor: "Antoine de Saint-Exupéry", status: "Quero ler" },
    { titulo: "Mulherzinhas", autor: "Louisa May Alcott", status: "Lendo" }
];

function montarSugestoes() {
    var area = document.getElementById("sugestoes");
    area.innerHTML = ""; // limpa antes

    var i = 0;
    while (i < sugestoes.length) {

        var livro = sugestoes[i];

        var item = document.createElement("div");
        item.className = "item";

        // título
        var titulo = document.createElement("p");
        titulo.textContent = livro.titulo;
        item.appendChild(titulo);

        // autor
        var autor = document.createElement("p");
        autor.textContent = livro.autor;
        item.appendChild(autor);

        // select
        var select = document.createElement("select");
        select.id = "statusSug" + i;

        var opt1 = document.createElement("option");
        opt1.textContent = "Quero ler";
        select.appendChild(opt1);

        var opt2 = document.createElement("option");
        opt2.textContent = "Lendo";
        select.appendChild(opt2);

        var opt3 = document.createElement("option");
        opt3.textContent = "Lido";
        select.appendChild(opt3);

        item.appendChild(select);

        // botão
        var botao = document.createElement("button");
        botao.textContent = "Adicionar";
        botao.onclick = function(indice) {
            return function() {
                adicionarSugestao(indice);
            };
        }(i);

        item.appendChild(botao);

        // adiciona na área
        area.appendChild(item); 

        i = i + 1;
    }
}
function adicionarSugestao(indice) {

    // pega o livro da lista de sugestões
    var livro = sugestoes[indice];

    // pega o status escolhido no select
    var select = document.getElementById("statusSug" + indice);
    var statusEscolhido = select.value;

    // salva esse livro como se fosse um livro normal da estante
    salvarLivro(
        livro.titulo,
        livro.autor,
        statusEscolhido,
        "",   // ano vazio
        "",   // gênero vazio
        ""    // sinopse vazia
    );

    alert("Livro adicionado à estante!");

    // atualiza a estante para aparecer o novo livro
    montarEstante();
}


function montarEstante() {
    
    var campo = document.getElementById("campoBusca");
    var termo = "";

    if (campo) {
        termo = campo.value.toLowerCase();
    }

    // ==============================
    var area = document.getElementById("estante");
    area.innerHTML = "";

    var total = pegarTotal();
    if (total === 0) {
        var txt = document.createElement("p");
        txt.textContent = "Nenhum livro na estante";
        area.appendChild(txt);
        return;
    }

    var exibidos = 0;
    var i = 1;
    while (i <= total) {
        var titulo = localStorage.getItem("livro" + i + "_titulo");
        var autor = localStorage.getItem("livro" + i + "_autor");
        var status = localStorage.getItem("livro" + i + "_status");

        var _apagado = localStorage.getItem("livro" + i + "_apagado");
        if (_apagado === "sim") {
            i = i + 1;
            continue;
        }
         // ==========================================
        // BUSCA EXATA (título OU autor)
        // ==========================================
        if (termo !== "") {

            var tituloMin = titulo.toLowerCase();
            var autorMin  = autor.toLowerCase();

            if (tituloMin !== termo && autorMin !== termo) {
                i = i + 1;
                continue;
            }
        }
        // ==========================================


        var item = document.createElement("div");
        item.className = "item";

        var capa = localStorage.getItem("livro" + i + "_capa");

        if (capa) {
            var img = document.createElement("img");
            img.src = capa;
            img.style.width = "120px";
            img.style.height = "160px";
            img.style.objectFit = "cover";
            img.style.borderRadius = "10px";
            item.appendChild(img);
        }

        var p1 = document.createElement("p");
        p1.textContent = titulo;
        item.appendChild(p1);

        var p2 = document.createElement("p");
        p2.textContent = autor;
        item.appendChild(p2);

        var p3 = document.createElement("p");
        p3.textContent = "Status: " + status;
        item.appendChild(p3);

        var botao = document.createElement("button");
        botao.textContent = "Detalhes";

        botao.onclick = function(indice) {
            return function() {
                localStorage.setItem("livroSelecionado", indice);
                window.location.href = "detalhes.html";
            };
        }(i);

        item.appendChild(botao);

        area.appendChild(item);

        exibidos = exibidos + 1;

        i = i + 1;
    }
    if (exibidos === 0) {
        var txt = document.createElement("p");
        txt.textContent = "Nenhum livro na estante";
        area.appendChild(txt);
    }
}
    

function carregarPagina() {
    montarSugestoes();
    montarEstante();
}

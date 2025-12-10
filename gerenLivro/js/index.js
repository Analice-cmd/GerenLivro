// Lista fixa de sugestões iniciais (exibidas na seção "Sugestões")
var sugestoes = [
    { titulo: "O Pequeno Príncipe", autor: "Antoine de Saint-Exupéry", status: "Quero ler" },
    { titulo: "Mulherzinhas", autor: "Louisa May Alcott", status: "Lendo" }
];

function montarSugestoes() { // Monta visualmente a lista de sugestões na tela

    var area = document.getElementById("sugestoes");// pega o espaço onde as sugestões aparecem
    area.innerHTML = ""; // limpa antes

    var i = 0;
    while (i < sugestoes.length) {

        var livro = sugestoes[i]; // sugestão atual

        var item = document.createElement("div");// bloco do livro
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
        select.id = "statusSug" + i; // id único para cada sugestão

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

       // botão que adiciona a sugestão à estante
        var botao = document.createElement("button");
        botao.textContent = "Adicionar";

        // closure para salvar o índice certo da sugestão clicada
        botao.onclick = function(indice) {
            return function() {
                adicionarSugestao(indice); // envia o livro correto
            };
        }(i);

        item.appendChild(botao); // coloca o item pronto dentro da área de sugestões

        // adiciona na área
        area.appendChild(item); 

        i = i + 1;
    }
}
function adicionarSugestao(indice) {// Quando o usuário adiciona uma sugestão à estante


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

    alert("Livro adicionado à estante!");// aviso para o usuário

    // atualiza a estante para aparecer o novo livro
    montarEstante();
}


function montarEstante() {
    
    var campo = document.getElementById("campoBusca");// campo de pesquisa
    var termo = "";

    if (campo) {
        termo = campo.value.toLowerCase();// termo digitado (minúsculo para comparação)
    }

    // ==============================
    var area = document.getElementById("estante"); // área da estante
    area.innerHTML = ""; // limpa antes de montar

    var total = pegarTotal(); // total de livros cadastrados

    if (total === 0) { // se não houver nada salvo
        var txt = document.createElement("p");
        txt.textContent = "Nenhum livro na estante";
        area.appendChild(txt);
        return;
    }

    var exibidos = 0;
    var i = 1; // livros começam a ser numerados pelo índice 1
    while (i <= total) {


        var titulo = localStorage.getItem("livro" + i + "_titulo"); // pega os dados salvos do livro no localStorage
        var autor = localStorage.getItem("livro" + i + "_autor");
        var status = localStorage.getItem("livro" + i + "_status");

        var _apagado = localStorage.getItem("livro" + i + "_apagado"); // se o livro foi apagado, pula ele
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

            if (tituloMin !== termo && autorMin !== termo) {// se nenhum deles é igual ao termo digitado, pula o livro
                i = i + 1;
                continue;
            }
        }
        // ==========================================


        var item = document.createElement("div");// cria o bloco visual do livro
        item.className = "item";

        var capa = localStorage.getItem("livro" + i + "_capa"); // imagem da capa (se existir)

        if (capa) {
            var img = document.createElement("img");
            img.src = capa;
            img.style.width = "120px";
            img.style.height = "160px";
            img.style.objectFit = "cover";
            img.style.borderRadius = "10px";
            item.appendChild(img);
        }

        var p1 = document.createElement("p");// título

        p1.textContent = titulo;
        item.appendChild(p1);

        var p2 = document.createElement("p");//autor
        p2.textContent = autor;
        item.appendChild(p2);

        var p3 = document.createElement("p");//status
        p3.textContent = "Status: " + status;
        item.appendChild(p3);

        var botao = document.createElement("button"); // botão para abrir a página de detalhes
        botao.textContent = "Detalhes";

        botao.onclick = function(indice) { // closure para abrir os detalhes do livro correto

            return function() {
                localStorage.setItem("livroSelecionado", indice); // salva qual livro será aberto
                window.location.href = "detalhes.html"; //vai para a página de detalhes
            };
        }(i);

        item.appendChild(botao);

        area.appendChild(item);// coloca o item pronto na área da estante


        exibidos = exibidos + 1;// conta quantos livros foram mostrados ate agora

        i = i + 1; // próximo livro
    }
    if (exibidos === 0) { // se depois do filtro nenhum livro foi mostrado

        var txt = document.createElement("p");
        txt.textContent = "Nenhum livro na estante";
        area.appendChild(txt);
    }
}
    

function carregarPagina() {// Função que roda quando a página abre (carrega as duas funcoes dessa página)

    montarSugestoes();
    montarEstante();
}

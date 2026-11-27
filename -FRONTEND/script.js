
/* =========================================
   1. EASTER EGG DA MONSTER
========================================= */

// Busca no HTML o elemento Monster e o elemento de áudio.
const monster = document.getElementById("monsterLeite");
const audio = document.getElementById("audioLeite");

// Verifica se os dois elementos existem na página.
if (monster && audio) {

    // Adiciona um evento para detectar quando o Monster é clicado.
    monster.addEventListener("click", function() {

        // Reinicia o áudio para começar do início.
        audio.currentTime = 0;

        // Reproduz o áudio.
        audio.play();

    });

}


/* =========================================
   2. FUNÇÃO PARA IDENTIFICAR VÍDEOS DO YOUTUBE
========================================= */

// Recebe o link de um vídeo e tenta extrair seu ID.
function extrairIdYoutube(link) {

    try {

        // Transforma o texto recebido em um objeto URL.
        const url = new URL(link);

        // Obtém o domínio do endereço e converte para letras minúsculas.
        const dominio = url.hostname.toLowerCase();

        // Variável que armazenará o ID do vídeo.
        let id = "";

        // Verifica se o link utiliza o formato curto do YouTube (youtu.be).
        if (dominio === "youtu.be") {

            // Separa o endereço e pega a parte que contém o ID.
            id = url.pathname.split("/")[1];

        } else if (
            // Verifica outros formatos de endereço do YouTube.
            dominio === "youtube.com" ||
            dominio === "www.youtube.com" ||
            dominio === "m.youtube.com"
        ) {

            // Tenta obter o ID através do parâmetro "v".
            id = url.searchParams.get("v");

            // Se não encontrar, verifica outros formatos de URL.
            if (!id) {

                // Divide o caminho do endereço em partes.
                const partes = url.pathname.split("/");

                // Verifica se é um link de Shorts, Embed ou Live.
                if (["shorts", "embed", "live"].includes(partes[1])) {
                    id = partes[2];
                }

            }

        }

        // Confere se o ID possui exatamente 11 caracteres válidos.
        // Se estiver correto, retorna o ID. Caso contrário, retorna null.
        return /^[a-zA-Z0-9_-]{11}$/.test(id || "") ? id : null;

    } catch (erro) {

        // Se o endereço não for válido, retorna null.
        return null;

    }

}


/* =========================================
   3. RECOMENDAÇÕES DO CATÁLOGO
========================================= */

// Busca o formulário de recomendações no HTML.
const formRecomendacao = document.getElementById("formRecomendacao");

// Executa o código abaixo somente se o formulário existir na página.
if (formRecomendacao) {

    // Busca os campos de nome e link do vídeo.
    const nomeVideo = document.getElementById("nomeVideo");
    const linkVideo = document.getElementById("linkVideo");

    // Elemento responsável por mostrar mensagens ao usuário.
    const mensagemRecomendacao =
        document.getElementById("mensagemRecomendacao");

    // Elemento onde as recomendações serão exibidas.
    const listaRecomendacoes =
        document.getElementById("listaRecomendacoes");


    // =====================================
    // GET - BUSCAR RECOMENDAÇÕES
    // =====================================

    // Função assíncrona responsável por buscar os vídeos no servidor.
    async function carregarRecomendacoes() {

        try {

            // Faz uma requisição GET para a API do servidor.
            const resposta = await fetch("/api/recomendacoes");

            // Verifica se a resposta do servidor foi bem-sucedida.
            if (!resposta.ok) {
                throw new Error("Erro ao buscar recomendações.");
            }

            // Converte a resposta recebida para o formato JSON.
            const videos = await resposta.json();

            // Limpa a lista antes de adicionar os vídeos atualizados.
            listaRecomendacoes.innerHTML = "";

            // Verifica se não existem recomendações cadastradas.
            if (videos.length === 0) {

                // Exibe uma mensagem caso a lista esteja vazia.
                listaRecomendacoes.textContent =
                    "Nenhuma recomendação cadastrada ainda.";

                return;

            }

            // Percorre cada vídeo recebido do servidor.
            videos.forEach(function(video) {

                // Cria uma div para organizar os elementos do vídeo.
                const item = document.createElement("div");


                // TÍTULO DO VÍDEO

                // Cria um título HTML.
                const titulo = document.createElement("h3");

                // Insere o nome do vídeo no título.
                titulo.textContent = video.nome;


                // MINIATURA CLICÁVEL

                // Extrai o ID do vídeo através do link do YouTube.
                const idVideo = extrairIdYoutube(video.link);

                // Cria um link que levará até o vídeo.
                const link = document.createElement("a");

                // Define o endereço de destino do link.
                link.href = video.link;

                // Faz o vídeo abrir em uma nova aba.
                link.target = "_blank";

                // Adiciona uma proteção para a nova aba.
                link.rel = "noopener noreferrer";

                // Cria uma imagem para exibir a miniatura.
                const imagem = document.createElement("img");

                // Define a classe CSS responsável pela aparência da imagem.
                imagem.className = "miniatura-video";

                // Define um texto alternativo para a imagem.
                imagem.alt = "Miniatura de " + video.nome;

                // Verifica se foi possível identificar o ID do vídeo.
                if (idVideo) {

                    // Monta o endereço da miniatura disponibilizada pelo YouTube.
                    imagem.src =
                        `https://img.youtube.com/vi/${idVideo}/hqdefault.jpg`;

                } else {

                    // Informa que a miniatura não está disponível.
                    imagem.alt = "Miniatura indisponível";

                }

                // Coloca a imagem dentro do link clicável.
                link.appendChild(imagem);


                // BOTÃO DE EXCLUSÃO

                // Cria um botão para excluir a recomendação.
                const botaoExcluir = document.createElement("button");

                // Define o texto que aparecerá no botão.
                botaoExcluir.textContent = "Excluir";


                // =====================================
                // DELETE - EXCLUIR RECOMENDAÇÃO
                // =====================================

                // Detecta quando o usuário clica no botão de exclusão.
                botaoExcluir.addEventListener("click", async function() {

                    try {

                        // Envia uma requisição DELETE para a API.
                        // O ID identifica qual recomendação deverá ser excluída.
                        const resposta = await fetch(
                            `/api/recomendacoes/${video.id}`,
                            {
                                method: "DELETE"
                            }
                        );

                        // Converte a resposta do servidor para JSON.
                        const dados = await resposta.json();

                        // Exibe a mensagem retornada pelo servidor.
                        mensagemRecomendacao.textContent = dados.mensagem;

                        // Verifica se a exclusão foi realizada corretamente.
                        if (resposta.ok) {

                            // Atualiza a lista sem precisar recarregar a página.
                            carregarRecomendacoes();

                        }

                    } catch (erro) {

                        // Mostra o erro no console do navegador.
                        console.error("Erro ao excluir:", erro);

                        // Exibe uma mensagem de erro na página.
                        mensagemRecomendacao.textContent =
                            "Erro ao excluir recomendação.";

                    }

                });


                // ADICIONAR ELEMENTOS À PÁGINA

                // Adiciona o título dentro da div do vídeo.
                item.appendChild(titulo);

                // Adiciona o link com a miniatura.
                item.appendChild(link);

                // Adiciona o botão de exclusão.
                item.appendChild(botaoExcluir);

                // Coloca a div completa dentro da lista de recomendações.
                listaRecomendacoes.appendChild(item);

            });

        } catch (erro) {

            // Exibe o erro no console caso não seja possível carregar os vídeos.
            console.error("Erro ao carregar recomendações:", erro);

            // Mostra uma mensagem de erro na página.
            listaRecomendacoes.textContent =
                "Não foi possível carregar as recomendações.";

        }

    }


    // =====================================
    // POST - CADASTRAR RECOMENDAÇÃO
    // =====================================

    // Detecta quando o formulário é enviado.
    formRecomendacao.addEventListener("submit", async function(event) {

        // Impede que a página seja recarregada automaticamente.
        event.preventDefault();

        // Obtém os valores dos campos e remove espaços desnecessários.
        const nome = nomeVideo.value.trim();
        const link = linkVideo.value.trim();

        // Verifica se os campos foram preenchidos.
        if (!nome || !link) {

            // Informa ao usuário que os campos são obrigatórios.
            mensagemRecomendacao.textContent =
                "Preencha todos os campos!";

            return;

        }

        try {

            // Envia uma requisição POST para cadastrar o vídeo no servidor.
            const resposta = await fetch("/api/recomendacoes", {

                // Define o método da requisição.
                method: "POST",

                // Informa que os dados serão enviados no formato JSON.
                headers: {
                    "Content-Type": "application/json"
                },

                // Converte os dados do vídeo para JSON.
                body: JSON.stringify({
                    nome: nome,
                    link: link
                })

            });

            // Converte a resposta do servidor para JSON.
            const dados = await resposta.json();

            // Exibe a mensagem retornada pelo servidor.
            mensagemRecomendacao.textContent = dados.mensagem;

            // Verifica se o cadastro foi realizado corretamente.
            if (resposta.ok) {

                // Limpa os campos do formulário.
                formRecomendacao.reset();

                // Atualiza a lista para mostrar o novo vídeo.
                carregarRecomendacoes();

            }

        } catch (erro) {

            // Exibe o erro no console do navegador.
            console.error("Erro ao cadastrar recomendação:", erro);

            // Informa que não foi possível conectar ao servidor.
            mensagemRecomendacao.textContent =
                "Erro ao conectar com o servidor.";

        }

    });


    // Carrega as recomendações automaticamente ao abrir a página.
    carregarRecomendacoes();

}


/* =========================================
   4. FORMULÁRIO DE CONTATO
========================================= */

// Busca o formulário de contato no HTML.
const formContato = document.getElementById("formContato");

// Executa o código somente se o formulário existir na página.
if (formContato) {

    // Busca os campos do formulário através de seus IDs.
    const nomeContato = document.getElementById("nome");
    const emailContato = document.getElementById("email");
    const idadeContato = document.getElementById("idade");

    const magoContato = document.getElementById("mago");
    const mensagemContato = document.getElementById("msg");

    // Busca os elementos que exibem os resultados das escolhas.
    const resultadoMago = document.getElementById("resultadoMago");
    const resultadoGosto = document.getElementById("resultadoGosto");

    // Elemento responsável por exibir mensagens de retorno.
    const avisoContato = document.getElementById("mensagemContato");


    // =====================================
    // MOSTRAR O NÍVEL DE MAGO ESCOLHIDO
    // =====================================

    // Detecta quando o usuário altera a opção de nível de Mago.
    magoContato.addEventListener("change", function() {

        // Obtém o texto da opção selecionada.
        const escolha =
            magoContato.options[magoContato.selectedIndex].text;

        // Mostra na página qual opção foi escolhida.
        resultadoMago.textContent =
            "Você escolheu: " + escolha;

    });


    // =====================================
    // MOSTRAR A OPINIÃO SOBRE DAVY JONES
    // =====================================

    // Busca todas as opções de opinião do formulário.
    const opcoesGosto =
        document.querySelectorAll('input[name="gosto"]');

    // Percorre todas as opções encontradas.
    opcoesGosto.forEach(function(opcao) {

        // Detecta quando uma opção é selecionada.
        opcao.addEventListener("change", function() {

            // Verifica se o valor escolhido foi "sim".
            if (opcao.value === "sim") {

                // Exibe a mensagem correspondente.
                resultadoGosto.textContent =
                    "Você gosta do DAVY JONES!";

            } else {

                // Exibe a mensagem caso a resposta seja negativa.
                resultadoGosto.textContent =
                    "Você não gosta do DAVY JONES!";

            }

        });

    });


    // =====================================
    // POST - ENVIAR MENSAGEM DE CONTATO
    // =====================================

    // Detecta quando o formulário de contato é enviado.
    formContato.addEventListener("submit", async function(event) {

        // Impede o recarregamento automático da página.
        event.preventDefault();

        // Busca a opção de opinião que foi selecionada.
        const opiniao =
            document.querySelector('input[name="gosto"]:checked');

        // Busca a opção de sexo que foi selecionada.
        const sexo =
            document.querySelector('input[name="sexo"]:checked');


        // =====================================
        // VALIDAR CAMPOS OBRIGATÓRIOS
        // =====================================

        // Verifica se algum dos campos obrigatórios está vazio.
        if (
            !nomeContato.value.trim() ||
            !emailContato.value.trim() ||
            !idadeContato.value ||
            !opiniao ||
            !mensagemContato.value.trim()
        ) {

            // Exibe uma mensagem solicitando o preenchimento.
            avisoContato.textContent =
                "Preencha todos os campos obrigatórios!";

            // Interrompe o envio do formulário.
            return;

        }


        // =====================================
        // ORGANIZAR DADOS DO CONTATO
        // =====================================

        // Cria um objeto contendo as informações preenchidas.
        const contato = {

            nome: nomeContato.value.trim(),
            email: emailContato.value.trim(),
            idade: idadeContato.value,
            nivelMago: magoContato.value,
            opiniao: opiniao.value,

            // Se o usuário não selecionar uma opção de sexo,
            // será enviado um texto vazio.
            sexo: sexo ? sexo.value : "",

            mensagem: mensagemContato.value.trim()

        };


        try {

            // Envia os dados do contato para a API do servidor.
            const resposta = await fetch("/api/contatos", {

                // Define o método POST para enviar os dados.
                method: "POST",

                // Informa que os dados serão enviados em JSON.
                headers: {
                    "Content-Type": "application/json"
                },

                // Converte o objeto de contato para JSON.
                body: JSON.stringify(contato)

            });

            // Converte a resposta do servidor para JSON.
            const dados = await resposta.json();

            // Exibe a mensagem retornada pelo servidor.
            avisoContato.textContent = dados.mensagem;


            // =====================================
            // LIMPAR FORMULÁRIO APÓS O ENVIO
            // =====================================

            // Verifica se o servidor confirmou o envio com sucesso.
            if (resposta.ok) {

                // Limpa todos os campos do formulário.
                formContato.reset();

                // Limpa também as mensagens das escolhas anteriores.
                resultadoMago.textContent = "";
                resultadoGosto.textContent = "";

            }

        } catch (erro) {

            // Exibe o erro no console do navegador.
            console.error("Erro ao enviar contato:", erro);

            // Informa ao usuário que houve um problema no envio.
            avisoContato.textContent =
                "Erro ao enviar mensagem. Verifique o servidor.";

        }

    });

}

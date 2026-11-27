# Site do Davy Jones

Projeto desenvolvido como trabalho do curso Técnico em Informática.

## Sobre o projeto

O site é dedicado ao criador de conteúdo Davy Jones, reunindo informações, conteúdos e funcionalidades interativas para os visitantes.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Node.js
- Express

## Funcionalidades

- Navegação entre diferentes páginas.
- Catálogo de recomendações de vídeos do YouTube.
- Cadastro e exclusão de recomendações.
- Exibição automática de miniaturas dos vídeos.
- Formulário de contato integrado ao servidor.
- Easter egg interativo com áudio.

## Organização do projeto

- `-FRONTEND`: contém os arquivos HTML, CSS, JavaScript, imagens, vídeos e áudios.
- `-BACKEND`: contém o servidor Node.js, as rotas da API e as dependências do projeto.

## Como executar o projeto

1. Instale o Node.js.
2. Abra o terminal na pasta `-BACKEND`.
3. Instale as dependências:

   `npm install`

4. Inicie o servidor:

   `node server.js`

5. Acesse no navegador:

   `http://localhost:3000`

## API

O projeto utiliza as seguintes rotas:

| Método | Rota | Função |
|---|---|---|
| GET | `/api/recomendacoes` | Consultar recomendações |
| POST | `/api/recomendacoes` | Cadastrar recomendação |
| DELETE | `/api/recomendacoes/:id` | Excluir recomendação |
| POST | `/api/contatos` | Cadastrar contato |

## Armazenamento

Os dados são armazenados temporariamente em arrays na memória do servidor. Portanto, são perdidos quando o servidor é reiniciado.

## Desenvolvedores

Projeto desenvolvido em grupo como atividade do curso Técnico em Informática.
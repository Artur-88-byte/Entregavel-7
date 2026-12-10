# Portfólio Pessoal — Entregável 7

Projeto de portfólio desenvolvido com React, Vite, React Router e Tailwind CSS. Esta entrega parcial demonstra organização de pastas, componentes reutilizáveis, navegação entre páginas, consumo de API e gerenciamento global de tema com Context API.

**Repositório:** https://github.com/Artur-88-byte/Entregavel-7

## Como executar

É necessário ter o Node.js instalado.

```bash
git clone https://github.com/Artur-88-byte/Entregavel-7.git
cd Entregavel-7
npm install
npm run dev
```

Para validar a versão de produção, execute npm run build e depois npm run preview.

## Estrutura de pastas

```text
src/
├── components/   # Layout, Header, Footer, Button e Card
├── contexts/     # ThemeContext para tema global
├── hooks/        # Hook personalizado usePosts
├── pages/        # Início, Sobre, Projetos, Contato e 404
├── services/     # Comunicação com API externa
├── App.jsx       # Definição das rotas
├── index.css     # Tailwind e estilos globais
└── main.jsx      # Ponto de entrada da aplicação
```

## Funcionalidades implementadas

- React Router: rotas para Início, Sobre, Projetos e Contato, dentro de um Layout compartilhado.
- Layout: Header e Footer na estrutura e Outlet para renderizar cada página.
- Tailwind CSS: estilização responsiva e suporte ao tema escuro.
- Componentes reutilizáveis: Button e Card.
- API: src/services/api.js contém getPosts(), que usa fetch para consultar JSONPlaceholder. A página inicial exibe os dados e trata carregamento e erro.
- Context API: ThemeContext disponibiliza o tema e a função para alterná-lo. A escolha é salva no localStorage e reaplicada ao abrir o projeto.
- Hook personalizado: usePosts separa a lógica de carregamento da interface.

## Reflexão: por que separar pages, components e services?

Separar as páginas, os componentes reutilizáveis e a lógica de API é importante porque cada parte do projeto passa a ter uma responsabilidade bem definida. A pasta pages organiza as telas e o conteúdo relacionado a cada rota. A pasta components guarda elementos que podem ser reutilizados em diferentes telas, como botões, cartões, cabeçalho e rodapé, evitando repetição de código. Já a pasta services concentra a comunicação com APIs e deixa a lógica de busca de dados separada da apresentação.

Essa organização facilita encontrar e corrigir erros, testar funcionalidades, reaproveitar código e trabalhar em equipe. Conforme o projeto cresce, essa separação também ajuda a adicionar novas páginas e recursos sem deixar os arquivos principais confusos ou difíceis de manter.

## Planejamento do escopo

O objetivo desta etapa é criar a base funcional do portfólio. Foram priorizados o fluxo de navegação, a estrutura de componentes, a integração inicial com uma API pública e a alternância de tema. Em etapas futuras, podem ser adicionados dados reais de projetos, links profissionais, imagens, formulário integrado a um serviço de envio e publicação do site.

## Personalização antes da entrega

- Revise o texto da página Sobre e substitua por suas informações pessoais.
- Atualize os projetos de exemplo com seus trabalhos reais.
- Na página Contato, substitua o endereço seuemail@exemplo.com pelo seu e-mail.
- Adicione links para GitHub e outras redes profissionais, se desejar.

# Portfólio de projetos

Seleção de cinco projetos pessoais e contribuições colaborativas que demonstram desenvolvimento full-stack, autenticação, integração de APIs, persistência, automação e entrega de software.

## Projetos

### Guild Fortress Portal (destaque)
**Tecnologias:** React, TypeScript, Python, APIs REST, MySQL, SQLite (testes), Discord OAuth2, Git e testes automatizados.

Contribuição full-stack para uma plataforma de gestão de comunidades. Desenvolvimento do portal do jogador e da staff, integração com o fluxo de autenticação Discord e gerenciamento de sessão. No backend existente, contribuições em fluxos de recrutamento, avaliação PvP, estágio probatório, cargos, mensagens de onboarding, serviços, rotas e migrações de banco de dados.

**Resultados:** duas pull requests integradas à branch principal após revisão. As validações registram 210 e 214 testes de backend, respectivamente, e 134 testes de frontend em cada contribuição.

### Backend Cognitive Lab
**Tecnologias:** Python, FastAPI, Next.js, TypeScript, SQLAlchemy, SQLite, JWT, RAG, MCP, Tauri e Rust.

Aplicativo desktop de aprendizado ativo de engenharia backend com autenticação por e-mail e senha, persistência SQLite, tutor RAG e MCP, prática em Python e SQL e distribuição do instalador Windows com atualização assinada.

**Repositório público:** [backend-cognitive-lab](https://github.com/ppalvesp/backend-cognitive-lab).

### Nubank → Notion Sync
**Tecnologias:** Python, Notion API, CSV e testes de regressão.

Automação que normaliza e importa CSVs de transações, categoriza dados, trata duplicidades e falhas parciais e permite reexecução segura. Sete testes de regressão aprovados com dados fictícios e respostas de API simuladas.

**Status:** automação pessoal.

### Calculadora de HP efetivo para Black Desert Online
**Tecnologias:** React 18, TypeScript, Vite, Node.js, Go, Web Workers, Tesseract.js (OCR), jsPDF, Supabase (protótipo A+), Docker e Nginx.

Projeto pessoal para analisar builds de dano e sobrevivência em guerras de larga escala. Compara estilos de jogo contra composições médias de adversários e ajuda a montar builds, avaliar curvas de dano e sobrevivência e planejar melhorias de equipamento considerando status e custo.

**Status:** em desenvolvimento.

### Aim Log
**Tecnologias:** JavaScript, React, Electron, GitHub Actions.

Aplicativo desktop para Windows que organiza treinos de mira, benchmarks guiados e histórico de resultados do KovaaK's. Disponível para Windows por meio do instalador publicado. Inclui testes automatizados de persistência e atualização e distribuição por GitHub Releases.

**Repositório de distribuição:** [aim-progress-app](https://github.com/ppalvesp/aim-progress-app)

## Tecnologias e temas

Python · JavaScript · TypeScript · React · Electron · Vite · Go · Node.js · Web Workers · HTML · CSS · SQLite · Docker · Nginx · Tesseract.js · jsPDF · Supabase · FastAPI · Next.js · MySQL · SQLAlchemy · JWT · Discord OAuth2 · Tauri · Rust · GitHub Actions · RAG · MCP · automação e integração de dados · testes automatizados

## Perfil

**Identificação:** P⁴ — Programador Pedro Paulo Pessoa

[GitHub: ppalvesp](https://github.com/ppalvesp)

## Site de apresentação

O site deste portfólio usa React e Vite. A interface combina uma direção visual editorial em tema escuro, layouts responsivos e componentes acessíveis. Para executá-lo localmente, instale as dependências com `npm ci` e inicie o servidor com `npm run dev`. Para gerar os arquivos de publicação, use `npm run build`.

Na seção Sobre, é possível acessar o e-mail profissional, o perfil do LinkedIn e baixar o currículo em PDF ou DOCX. O currículo segue uma estrutura de leitura por ATS (texto selecionável, uma coluna e seções convencionais).

Use “Conhecer projeto” para abrir recursos, tecnologias e desafios. A janela pode ser fechada pelo botão “Fechar” ou pela tecla Esc. A seleção apresenta o Guild Fortress em destaque e quatro projetos complementares. O menu indica a seção atual durante a rolagem.

A seção Estudos de caso descreve problema, arquitetura, contribuição, decisões e validação de Guild Fortress, Backend Cognitive Lab e Nubank → Notion Sync. Os detalhes incluem capturas reais do Guild Fortress (sessão anônima simulada, sem dados de membros) e do Backend Cognitive Lab (perfil de estudo demonstrativo), e da calculadora. As legendas identificam as demonstrações e os estados iniciais. Projetos sem imagens não exibem galeria.

Para atualizar as capturas automaticamente no Windows, use `npm run capture:previews`, com Chrome instalado, a calculadora local em `http://127.0.0.1:8180` e as pastas `agent-ide` e `otimizador-windows` ao lado deste repositório. A captura da calculadora usa um navegador novo no modo visitante; a IDE usa um arquivo temporário vazio e não lê conversas; o otimizador serve apenas a tela de acesso, sem iniciar seu backend nem alterar o PC. Revise as imagens antes de publicar.

`npm run lint` verifica as regras de JavaScript, React Hooks e o limite de 350 linhas por módulo de código. `npm test` verifica as interações no desktop e no celular usando Playwright com Google Chrome instalado. O servidor temporário dos testes usa a porta 4174, sem alterar o site no Docker.

## GitHub Pages

O site é publicado em `https://ppalvesp.github.io/portfolio-projetos/`. Pushes para `main` acionam lint, testes de navegador, build e o workflow de publicação em `.github/workflows/deploy-pages.yml`.

Para reproduzir o build de produção localmente no Windows, execute:

```powershell
$env:GITHUB_PAGES="1"
npm ci
npm run build
Remove-Item Env:GITHUB_PAGES
npm run preview
```

### Docker no Ubuntu (WSL)

A cópia para execução fica em `~/projetos/portfolio-projetos`. Nessa pasta, rode `docker compose up -d --build` e abra http://localhost:8085. O acesso fica restrito ao computador local.

Para parar apenas este site, rode `docker compose down` nessa mesma pasta. Os arquivos servidos são gerados no build da imagem; após atualizar o código, repita `docker compose up -d --build`.
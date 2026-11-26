# pedroferreira.dev

Portfólio em Next.js (React) com TypeScript.

## Rodar no computador

Dê dois cliques em `iniciar.bat` ou rode:

```powershell
npm run dev
```

O site abre em `http://localhost:3002` e atualiza sozinho a cada arquivo salvo.

## Publicar

```powershell
npm run build
```

O site pronto fica na pasta `out/`. Envie o **conteúdo** dela para a Hostinger, ou conecte o repositório à Vercel.
Pare o `npm run dev` antes de compilar.

## Idiomas

O inglês é o principal e fica na raiz (`/`, `/projects/`). O português fica em `/pt/` (`/pt/`, `/pt/projects/`). A lista de idiomas, ao lado do menu, leva à mesma página no outro idioma, sem recarregar.

| O que mudar | Onde |
| --- | --- |
| Botões, títulos e avisos | `src/lib/textos.ts` |
| Apresentação, experiência, formação, prêmios e currículo | `content/perfil.ts` (blocos `en` e `pt`) |
| Disciplinas concluídas (aba Academics) | `content/academico.ts` |
| Vídeos | `content/videos.json` |
| Projetos | `content/projetos/` (blocos `en` e `pt` em cada arquivo) |
| Blog | `content/blog/en/` e `content/blog/pt/`, com o mesmo nome de arquivo |
| Filmes | `content/filmes.json` |

## Estrutura

```
pedroferreira.dev/
├── content/                 Tudo o que você escreve
│   ├── perfil.ts            Apresentação, ferramentas, experiência e formação
│   ├── projetos/            Um arquivo por projeto (a ordem fica em index.ts)
│   ├── blog/                Um arquivo .md por texto, em en/ e pt/
│   ├── academico.ts         Disciplinas concluídas
│   ├── videos.json          Lista de vídeos
│   └── filmes.json          Catálogo de filmes
├── public/                  Imagens
└── src/
    ├── app/                 Rotas: (en) na raiz e (pt) em /pt/
    ├── components/
    │   ├── layout/          Menu, rodapé, faixas e cabeçalho
    │   ├── projetos/        Cards e lista
    │   ├── modal/           Janela de detalhes
    │   ├── filmes/          Catálogo com busca e filtros
    │   ├── fundo/           Animação de partículas, moléculas e gráficos
    │   └── ui/              Foto, ícones, copiar e-mail
    ├── telas/               O desenho de cada página, usado pelos dois idiomas
    ├── lib/                 Idiomas, textos, tipos e leitura do conteúdo
    └── styles/              CSS (cores em base/tokens.css)
```

## Tarefas comuns

### Escrever um texto no blog

Crie `content/blog/en/my-post.md` e `content/blog/pt/my-post.md`. O nome do arquivo vira o endereço `/blog/my-post/` (em português, `/pt/blog/my-post/`). Se existir só uma das versões, ela aparece nos dois idiomas.

```markdown
---
titulo: Meu texto
data: 2026-11-25
resumo: Uma frase que aparece na lista.
tags: [dados]
rascunho: false
---

Escreva aqui.
```

### Adicionar um filme

Inclua um item em `content/filmes.json`. `titulo`, `generos` e `comentario` aceitam um valor único ou um por idioma:

```json
{ "titulo": { "en": "Title", "pt": "Título" }, "ano": 2024, "direcao": "Quem dirigiu", "generos": { "en": ["Drama"], "pt": ["Drama"] }, "nota": 4, "comentario": { "en": "My take.", "pt": "O que achei." } }
```

### Adicionar um projeto

A aba **Desafios** da janela vem do campo `desafios` (`{ "desafio": "...", "solucao": "..." }`); sem ele, a aba não aparece.

Copie um arquivo de `content/projetos/`, troque o `id` e inclua-o na lista em `content/projetos/index.ts`.

Para mostrar uma captura de tela na janela do projeto, salve a imagem em `public/img/projetos/` (proporção 16:9, por exemplo 1280×720) e informe nos blocos `en` e `pt`: `"imagem": "/img/projetos/nome.png"`. Sem ela aparece o quadro ilustrativo.

### Criar uma página no menu

Crie a tela em `src/telas/`, as rotas `src/app/(en)/<name>/page.tsx` e `src/app/(pt)/pt/<name>/page.tsx`, e acrescente o item em `src/components/layout/Menu.tsx` com o nome em `src/lib/textos.ts`.

## Rascunhos

Textos e filmes com `rascunho: true` aparecem no `npm run dev` e **não** entram no site publicado.
Os exemplos que vieram no projeto estão marcados assim; apague quando não precisar mais.

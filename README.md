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

## PDF do currículo

O botão **Baixar PDF** entrega um arquivo pronto, no idioma da página (os nomes ficam em `content/curriculo-pdf.json`). Os PDFs são impressos a partir das próprias páginas pelo Edge ou pelo Chrome:

- `npm run build` gera os dois em `out/cv/`. Sem navegador no servidor (na Vercel, por exemplo), o build avisa e usa os que estão em `public/cv/`.
- Depois de mudar o currículo, com o `npm run dev` aberto, atualize `public/cv/` e inclua os arquivos no commit:

```powershell
npm.cmd run curriculo:pdf
```

## Animações

Ao trocar de página, uma linha laranja aparece sob o menu e o conteúdo surge em sequência (`src/styles/layout/transicoes.css`). Os totais da aba Cinema contam a partir de zero. Quem pede menos movimento no sistema não vê as animações.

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
| Filmes e séries | `content/filmes.json` |
| Opiniões sobre filmes e séries | `content/opinioes/`, um arquivo por título |

## Estrutura

```
pedroferreira.dev/
├── content/                 Tudo o que você escreve
│   ├── perfil.ts            Apresentação, skills (anos em DESDE), experiência e formação
│   ├── projetos/            Um arquivo por projeto (a ordem fica em index.ts)
│   ├── blog/                Um arquivo .md por texto, em en/ e pt/
│   ├── academico.ts         Disciplinas concluídas
│   ├── videos.json          Lista de vídeos
│   ├── curriculo-pdf.json   Nomes dos PDFs do currículo
│   ├── filmes.json          Catálogo de filmes e séries
│   └── opinioes/            Um arquivo .md por título, com os dois idiomas
├── public/                  Imagens e PDFs do currículo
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
capa: /img/blog/meu-texto.png
rascunho: false
---

Escreva aqui.
```

Na página do texto, cada título `##` entra no índice "Neste texto". A `capa` é opcional: salve a imagem em `public/img/blog/` (proporção 2:1, por exemplo 1200×600).

### Adicionar um filme ou uma série

**Pelo TMDB (traz título, pôster e dados nos dois idiomas).** Uma única vez, crie uma conta no [TMDB](https://www.themoviedb.org/), peça a chave em [Configurações → API](https://www.themoviedb.org/settings/api) e grave no arquivo `.env.local`, na raiz do projeto (o Git ignora esse arquivo):

```
TMDB_TOKEN=sua_chave
```

Depois, para cada título, use o código do IMDb, o trecho `tt…` do endereço (no PowerShell, `npm.cmd` no lugar de `npm`):

```powershell
npm.cmd run titulo -- tt22084616 --nota 4
```

- Clicar no pôster abre um painel com a sinopse, os dados e o que você registrou. O que é seu pode ir no mesmo comando, tudo opcional: `--nota 4` (0 a 5), `--assistido 23/11/2026` (ou só `11/2026`), `--onde "Cinema"`, `--opiniao "O que achei."` e `--rascunho`.
- **Opinião longa:** cada título tem um arquivo, `content/opinioes/tt22084616.md` (a importação já o cria). Escreva o português abaixo da linha `[pt]` e o inglês abaixo de `[en]`, em Markdown: parágrafos, `**negrito**`, listas, `##` subtítulos. Ela aparece na aba "Minha opinião" do painel e tem prioridade sobre `--opiniao`. Se só um idioma estiver escrito, ele aparece nos dois. Depois de salvar, recarregue a página.
- Os campos `assistido` (`"2026-11-23"`), `onde` e `comentario` (opinião curta) também podem ser editados em `content/filmes.json`.
- Em séries, a duração soma todos os episódios exibidos; se você não viu tudo, informe `--minutos 600`.
- Rodar de novo o mesmo código atualiza o item sem apagar o que é seu.
- Os termos do TMDB não permitem guardar os dados por mais de 6 meses: rode `npm.cmd run titulo -- --atualizar` e publique de novo. O `npm run build` avisa quando estiver na hora.
- Com algum título importado, a página mostra o crédito ao TMDB, exigido pelos termos. O uso gratuito vale para sites sem fins comerciais.

**À mão.** Inclua um item em `content/filmes.json`. Use `"tipo": "filme"` ou `"tipo": "serie"` (na série, `duracao` é o total de minutos assistidos) e, se quiser, guarde o código do IMDb em `imdb`. `titulo`, `generos` e `comentario` aceitam um valor único ou um por idioma:

```json
{ "titulo": { "en": "Title", "pt": "Título" }, "ano": 2024, "direcao": "Quem dirigiu", "generos": { "en": ["Drama"], "pt": ["Drama"] }, "nota": 4, "comentario": { "en": "My take.", "pt": "O que achei." } }
```

### Adicionar um vídeo

Inclua um item no começo de `content/videos.json`. `youtube` é o código que vem depois de `watch?v=`; `titulo`, `categoria` e `descricao` aceitam um valor único ou um por idioma:

```json
{ "youtube": "GPM5MgFEkpk", "titulo": "Video title", "canal": "Channel name", "categoria": { "en": "Engineering", "pt": "Engenharia" }, "descricao": { "en": "Why watch it.", "pt": "Por que assistir." } }
```

Cada categoria nova vira uma aba com endereço próprio (`/videos/engineering/`, a partir do nome em inglês). A primeira aba, **All Videos**, mostra tudo.

### Adicionar um projeto

A aba **Desafios** da janela vem do campo `desafios` (`{ "desafio": "...", "solucao": "..." }`); sem ele, a aba não aparece.

Copie um arquivo de `content/projetos/`, troque o `id` e inclua-o na lista em `content/projetos/index.ts`.

Para mostrar uma captura de tela na janela do projeto, salve a imagem em `public/img/projetos/` (proporção 16:9, por exemplo 1280×720) e informe nos blocos `en` e `pt`: `"imagem": "/img/projetos/nome.png"`. Sem ela aparece o quadro ilustrativo.

### Criar uma página no menu

Crie a tela em `src/telas/`, as rotas `src/app/(en)/<name>/page.tsx` e `src/app/(pt)/pt/<name>/page.tsx`, e acrescente o item em `src/components/layout/Menu.tsx` com o nome em `src/lib/textos.ts`.

## Rascunhos

Textos e filmes com `rascunho: true` aparecem no `npm run dev` e **não** entram no site publicado.
Os exemplos que vieram no projeto estão marcados assim; apague quando não precisar mais.

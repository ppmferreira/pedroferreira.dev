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

## Estrutura

```
pedroferreira.dev/
├── content/                 Tudo o que você escreve
│   ├── perfil.ts            Ferramentas, experiência e formação
│   ├── projetos/            Um arquivo por projeto (a ordem fica em index.ts)
│   ├── blog/                Um arquivo .md por texto
│   └── filmes.json          Catálogo de filmes
├── public/                  Imagens
└── src/
    ├── app/                 Uma pasta por página
    ├── components/
    │   ├── layout/          Menu, rodapé, faixas e cabeçalho
    │   ├── projetos/        Cards e lista
    │   ├── modal/           Janela de detalhes
    │   ├── filmes/          Catálogo com busca e filtros
    │   ├── fundo/           Animação de partículas, moléculas e gráficos
    │   └── ui/              Foto, ícones, copiar e-mail
    ├── lib/                 Tipos e leitura do conteúdo
    └── styles/              CSS (cores em base/tokens.css)
```

## Tarefas comuns

### Escrever um texto no blog

Crie `content/blog/meu-texto.md`. O nome do arquivo vira o endereço `/blog/meu-texto/`.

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

Inclua um item em `content/filmes.json`:

```json
{ "titulo": "Nome", "ano": 2024, "direcao": "Quem dirigiu", "generos": ["Drama"], "nota": 4, "comentario": "O que achei." }
```

### Adicionar um projeto

Copie um arquivo de `content/projetos/`, troque o `id` e inclua-o na lista em `content/projetos/index.ts`.

### Criar uma página no menu

Crie `src/app/<nome>/page.tsx` e acrescente o item em `src/components/layout/Menu.tsx`.

## Rascunhos

Textos e filmes com `rascunho: true` aparecem no `npm run dev` e **não** entram no site publicado.
Os exemplos que vieram no projeto estão marcados assim; apague quando não precisar mais.

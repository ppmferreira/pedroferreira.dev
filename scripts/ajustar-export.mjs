// Ajuste pós-build: no Windows, a exportação estática do Next grava os arquivos de pré-carregamento
// em subpastas (__next.blog/__PAGE__.txt), mas o navegador pede com pontos (__next.blog.__PAGE__.txt).
// Em Linux os nomes já saem certos e este script não faz nada.
import { copyFileSync, existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const saida = path.resolve('out');
let copiados = 0;

function achatar(pasta, destino, prefixo) {
  for (const item of readdirSync(pasta, { withFileTypes: true })) {
    const origem = path.join(pasta, item.name);
    const nome = `${prefixo}.${item.name}`;
    if (item.isDirectory()) achatar(origem, destino, nome);
    else {
      copyFileSync(origem, path.join(destino, nome));
      copiados++;
    }
  }
}

function percorrer(pasta) {
  for (const item of readdirSync(pasta, { withFileTypes: true })) {
    if (!item.isDirectory()) continue;
    const caminho = path.join(pasta, item.name);
    if (item.name.startsWith('__next.')) achatar(caminho, pasta, item.name);
    else percorrer(caminho);
  }
}

if (existsSync(saida)) percorrer(saida);
console.log(`ajustar-export: ${copiados} arquivo(s) ajustado(s)`);

// os termos do TMDB não permitem guardar os dados por mais de 6 meses
const limite = new Date();
limite.setMonth(limite.getMonth() - 5);
const antigos = JSON.parse(readFileSync('content/filmes.json', 'utf8').replace(/^\uFEFF/, ''))
  .filter((f) => f.tmdb && new Date(f.tmdb.atualizado) < limite);
if (antigos.length) console.warn(`ATENÇÃO: ${antigos.length} título(s) com dados do TMDB há mais de 5 meses. Rode: npm.cmd run titulo -- --atualizar`);

// Importa filmes e séries do TMDB para content/filmes.json, a partir do código ou link do IMDb.
//
//   npm run titulo -- tt22084616
//   npm run titulo -- tt22084616 --nota 4
//   npm run titulo -- --atualizar        (busca de novo tudo o que veio do TMDB)
//
// A chave fica em .env.local (fora do Git): TMDB_TOKEN=...
// Este produto usa o TMDB e as APIs do TMDB, mas não é endossado nem certificado por ele.
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CATALOGO = path.join(RAIZ, 'content', 'filmes.json');
const API = 'https://api.themoviedb.org/3';
const IMAGENS = 'https://image.tmdb.org/t/p';
/** idioma do site → idioma pedido ao TMDB */
const IDIOMAS = { en: 'en-US', pt: 'pt-BR' };

const AJUDA = `Como usar:
  npm.cmd run titulo -- tt22084616                 adiciona (ou atualiza) um filme ou série
  npm.cmd run titulo -- tt22084616 --nota 4        com a sua nota, de 0 a 5
  npm.cmd run titulo -- tt0903747 --minutos 600    série: total que você assistiu, em minutos
  npm.cmd run titulo -- tt22084616 --assistido 23/11/2026 --onde "Cinema"
  npm.cmd run titulo -- tt22084616 --opiniao "O que achei."
  npm.cmd run titulo -- tt22084616 --rascunho      só aparece no seu computador
  npm.cmd run titulo -- --atualizar                busca de novo tudo o que está no catálogo`;

/** Erro esperado: mostra só a mensagem. */
class Aviso extends Error {}

/** Nomes aceitos antes da chave, em ordem de preferência (inclui os rótulos do site do TMDB). */
const NOMES = ['TMDB_TOKEN', 'Token de Leitura da API', 'API Read Access Token', 'Chave da API', 'API Key'];

/** Acha a chave em linhas como `TMDB_TOKEN=abc` ou `Chave da API = abc`. */
function chaveNoTexto(texto) {
  for (const nome of NOMES) {
    const linha = texto.match(new RegExp(`^[ \\t]*${nome}[ \\t]*[=:][ \\t]*["']?([^\\s"']+)`, 'im'));
    if (linha) return linha[1];
  }
  return '';
}

function lerChave() {
  const arquivo = path.join(RAIZ, '.env.local');
  // o Bloco de Notas pode gravar uma marca invisível no começo do arquivo
  const texto = existsSync(arquivo) ? readFileSync(arquivo, 'utf8').replace(/^﻿/, '') : '';
  const chave = (process.env.TMDB_TOKEN || chaveNoTexto(texto)).trim();
  if (!chave) {
    throw new Aviso(`Falta a chave do TMDB. Escreva em ${arquivo} a linha:\n  TMDB_TOKEN=sua_chave\nA chave está em https://www.themoviedb.org/settings/api`);
  }
  return chave;
}

function criarCliente(chave) {
  // o TMDB aceita a "Chave da API" (32 caracteres) na consulta ou o "Token de leitura" no cabeçalho
  const curta = /^[0-9a-f]{32}$/i.test(chave);
  return async function consultar(rota, parametros = {}) {
    const url = new URL(API + rota);
    for (const [nome, valor] of Object.entries(parametros)) url.searchParams.set(nome, valor);
    if (curta) url.searchParams.set('api_key', chave);
    let resposta;
    try {
      resposta = await fetch(url, {
        headers: { accept: 'application/json', ...(!curta && { authorization: `Bearer ${chave}` }) },
        signal: AbortSignal.timeout(20_000),
      });
    } catch {
      // a mensagem original pode trazer o endereço com a chave, por isso não é repassada
      throw new Aviso('Não consegui falar com o TMDB. Confira a internet e tente de novo.');
    }
    if (resposta.status === 401) throw new Aviso('O TMDB recusou a chave. Confira o TMDB_TOKEN em .env.local.');
    if (!resposta.ok) throw new Aviso(`O TMDB respondeu com erro ${resposta.status} em ${rota}.`);
    return resposta.json();
  };
}

const unicos = (lista) => [...new Set(lista.filter(Boolean))];
const porIdioma = (dados, ler) => Object.fromEntries(Object.keys(IDIOMAS).map((i) => [i, ler(dados[i])]));
/** um valor só quando os dois idiomas são iguais */
const encurtar = (v) => (JSON.stringify(v.en) === JSON.stringify(v.pt) ? v.en : v);

/** Soma os minutos dos episódios já exibidos (sem os especiais). */
async function duracaoDaSerie(consultar, serie) {
  const hoje = new Date().toISOString().slice(0, 10);
  let minutos = 0;
  for (const t of (serie.seasons ?? []).filter((s) => s.season_number > 0)) {
    const temporada = await consultar(`/tv/${serie.id}/season/${t.season_number}`, { language: IDIOMAS.en });
    for (const e of temporada.episodes ?? []) {
      if (e.air_date && e.air_date <= hoje) minutos += e.runtime || serie.episode_run_time?.[0] || 0;
    }
  }
  return minutos;
}

/** Os dados de um título, no formato do filmes.json. */
export async function buscar(consultar, imdb, { semDuracao = false } = {}) {
  const achados = await consultar(`/find/${imdb}`, { external_source: 'imdb_id' });
  const filme = achados.movie_results?.[0];
  const serie = achados.tv_results?.[0];
  if (!filme && !serie) throw new Aviso(`O TMDB não tem filme nem série com o código ${imdb}.`);
  const rota = filme ? `/movie/${filme.id}` : `/tv/${serie.id}`;

  const dados = {};
  for (const [idioma, language] of Object.entries(IDIOMAS)) {
    dados[idioma] = await consultar(rota, { language, ...(filme && idioma === 'en' && { append_to_response: 'credits' }) });
  }
  const base = dados.en;
  const ano = Number((base.release_date || base.first_air_date || '').slice(0, 4));
  if (!ano) throw new Aviso(`${base.title ?? base.name}: o TMDB ainda não informa o ano de lançamento.`);

  const direcao = unicos(filme
    ? (base.credits?.crew ?? []).filter((p) => p.job === 'Director').map((p) => p.name)
    : (base.created_by ?? []).map((p) => p.name)).join(', ');
  const capa = porIdioma(dados, (d) => d.poster_path || base.poster_path);
  const duracao = filme ? base.runtime : semDuracao ? 0 : await duracaoDaSerie(consultar, base);

  return {
    titulo: encurtar(porIdioma(dados, (d) => d.title || d.name)),
    imdb,
    ano,
    tipo: filme ? 'filme' : 'serie',
    duracao: duracao || undefined,
    capa: capa.en ? encurtar({ en: `${IMAGENS}/w500${capa.en}`, pt: `${IMAGENS}/w500${capa.pt}` }) : undefined,
    fundo: base.backdrop_path ? `${IMAGENS}/w1280${base.backdrop_path}` : undefined,
    direcao: direcao || undefined,
    generos: encurtar(porIdioma(dados, (d) => (d.genres ?? []).map((g) => g.name))),
    sinopse: base.overview ? encurtar(porIdioma(dados, (d) => d.overview || base.overview)) : undefined,
    tmdb: { id: base.id, atualizado: new Date().toISOString().slice(0, 10) },
  };
}

/** Junta o que veio do TMDB ao item existente, sem mexer no que é seu (quando, onde, nota, comentário, rascunho). */
export function juntar(antigo, novo) {
  const item = { ...antigo };
  for (const [campo, valor] of Object.entries(novo)) if (valor !== undefined) item[campo] = valor;
  if (antigo?.duracaoManual) item.duracao = antigo.duracao;
  const ordem = [
    'titulo', 'imdb', 'ano', 'tipo', 'duracao', 'duracaoManual', 'capa', 'fundo', 'direcao', 'generos', 'sinopse',
    'assistido', 'onde', 'nota', 'comentario', 'rascunho', 'tmdb',
  ];
  const posicao = (c) => (ordem.includes(c) ? ordem.indexOf(c) : ordem.length);
  return Object.fromEntries(Object.entries(item).sort(([a], [b]) => posicao(a) - posicao(b)));
}

/** JSON com um campo por linha, como o arquivo é escrito à mão. */
export function formatar(itens) {
  const emLinha = (v) => {
    if (Array.isArray(v)) return `[${v.map(emLinha).join(', ')}]`;
    if (v && typeof v === 'object') return `{ ${Object.entries(v).map(([c, x]) => `${JSON.stringify(c)}: ${emLinha(x)}`).join(', ')} }`;
    return JSON.stringify(v);
  };
  const blocos = itens.map((item) => {
    const linhas = Object.entries(item).filter(([, v]) => v !== undefined).map(([c, v]) => `    ${JSON.stringify(c)}: ${emLinha(v)}`);
    return `  {\n${linhas.join(',\n')}\n  }`;
  });
  return `[\n${blocos.join(',\n')}\n]\n`;
}

function lerCatalogo() {
  const texto = readFileSync(CATALOGO, 'utf8');
  try {
    return { itens: JSON.parse(texto.replace(/^﻿/, '')), crlf: texto.includes('\r\n') };
  } catch (erro) {
    throw new Aviso(`content/filmes.json está com um erro de escrita: ${erro.message}`);
  }
}

function gravarCatalogo(itens, crlf) {
  const texto = formatar(itens);
  // grava ao lado e troca, para uma interrupção não deixar o arquivo pela metade
  writeFileSync(`${CATALOGO}.tmp`, crlf ? texto.replace(/\n/g, '\r\n') : texto);
  renameSync(`${CATALOGO}.tmp`, CATALOGO);
}

/** Aceita 23/11/2026 ou 11/2026 (também 2026-11-23 e 2026-11) e guarda como ano-mês-dia. */
function dataAssistido(texto) {
  const t = texto.trim();
  const br = t.match(/^(?:(\d{1,2})\/)?(\d{1,2})\/(\d{4})$/);
  const iso = t.match(/^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?$/);
  const [ano, mes, dia] = br ? [br[3], br[2], br[1]] : iso ? [iso[1], iso[2], iso[3]] : [];
  const data = new Date(Date.UTC(Number(ano), Number(mes) - 1, Number(dia ?? 1)));
  // datas como 31/02 "viram" o mês seguinte, por isso a conferência
  if (!ano || data.getUTCMonth() !== Number(mes) - 1) {
    throw new Aviso('--assistido: use uma data, por exemplo 23/11/2026 ou 11/2026.');
  }
  return data.toISOString().slice(0, dia ? 10 : 7);
}

function lerPedido(argumentos) {
  let lido;
  try {
    lido = parseArgs({
      args: argumentos,
      allowPositionals: true,
      options: {
        nota: { type: 'string' }, minutos: { type: 'string' }, assistido: { type: 'string' }, onde: { type: 'string' },
        opiniao: { type: 'string' }, rascunho: { type: 'boolean' }, atualizar: { type: 'boolean' },
      },
    });
  } catch {
    throw new Aviso(AJUDA);
  }
  const { values: opcoes, positionals } = lido;
  if (opcoes.atualizar) {
    if (positionals.length || Object.keys(opcoes).length > 1) throw new Aviso('Use --atualizar sozinho.');
    return { atualizar: true };
  }
  const imdb = positionals.length === 1 ? positionals[0].match(/tt\d{7,9}/)?.[0] : undefined;
  if (!imdb) throw new Aviso(AJUDA);

  const numero = (nome, aceita, explicacao) => {
    if (opcoes[nome] === undefined) return undefined;
    const n = Number(opcoes[nome].replace(',', '.'));
    if (!opcoes[nome].trim() || !aceita(n)) throw new Aviso(`--${nome}: ${explicacao}`);
    return n;
  };
  const texto = (nome) => {
    if (opcoes[nome] === undefined) return undefined;
    if (!opcoes[nome].trim()) throw new Aviso(`--${nome}: escreva um texto entre aspas.`);
    return opcoes[nome].trim();
  };
  return {
    imdb,
    assistido: opcoes.assistido === undefined ? undefined : dataAssistido(opcoes.assistido),
    onde: texto('onde'),
    comentario: texto('opiniao'),
    nota: numero('nota', (n) => n >= 0 && n <= 5, 'use um número de 0 a 5.'),
    minutos: numero('minutos', (n) => Number.isInteger(n) && n > 0, 'use um número inteiro de minutos.'),
    rascunho: opcoes.rascunho,
  };
}

async function principal(argumentos) {
  const pedido = lerPedido(argumentos);
  const consultar = criarCliente(lerChave());
  const { itens, crlf } = lerCatalogo();

  if (pedido.atualizar) {
    let feitos = 0;
    const falhas = [];
    for (const [i, item] of itens.entries()) {
      if (!item.imdb) continue;
      try {
        itens[i] = juntar(item, await buscar(consultar, item.imdb, { semDuracao: item.duracaoManual }));
        feitos++;
      } catch (erro) {
        if (!(erro instanceof Aviso)) throw erro;
        falhas.push(`${item.imdb}: ${erro.message}`);
      }
    }
    if (feitos) gravarCatalogo(itens, crlf);
    console.log(`${feitos} título(s) atualizado(s).`);
    if (falhas.length) throw new Aviso(`Não atualizados:\n  ${falhas.join('\n  ')}`);
    return;
  }

  const posicao = itens.findIndex((f) => f.imdb === pedido.imdb);
  const antigo = itens[posicao];
  const manual = pedido.minutos !== undefined;
  const novo = await buscar(consultar, pedido.imdb, { semDuracao: manual || antigo?.duracaoManual });
  const item = juntar(antigo, novo);
  for (const campo of ['assistido', 'onde', 'nota', 'comentario']) {
    if (pedido[campo] !== undefined) item[campo] = pedido[campo];
  }
  if (pedido.rascunho) item.rascunho = true;
  if (manual) Object.assign(item, { duracao: pedido.minutos, duracaoManual: true });

  // reordena os campos acrescentados acima; um título novo entra no começo da lista
  const pronto = juntar(item, {});
  if (posicao < 0) itens.unshift(pronto);
  else itens[posicao] = pronto;
  gravarCatalogo(itens, crlf);

  const nome = typeof pronto.titulo === 'string' ? pronto.titulo : pronto.titulo.pt;
  console.log(`${posicao < 0 ? 'Adicionado' : 'Atualizado'}: ${nome} (${pronto.ano}, ${pronto.tipo === 'serie' ? 'série' : 'filme'})`);
  if (!pronto.capa) console.log('O TMDB não tem pôster para este título.');
  const opiniao = `content/opinioes/${pedido.imdb}.md`;
  const arquivo = path.join(RAIZ, opiniao);
  if (!existsSync(arquivo)) {
    // já deixa o arquivo pronto para escrever; enquanto estiver vazio, nada muda no site
    mkdirSync(path.dirname(arquivo), { recursive: true });
    writeFileSync(arquivo, '[pt]\n\n\n[en]\n\n');
    console.log(`Para escrever uma opinião longa, abra ${opiniao}`);
  } else if (pedido.comentario !== undefined && readFileSync(arquivo, 'utf8').replace(/^[ \t]*\[(pt|en)\][ \t]*$/gim, '').trim()) {
    console.log(`Atenção: o que está escrito em ${opiniao} tem prioridade sobre --opiniao.`);
  }
  if (pronto.tipo === 'serie' && !pronto.duracaoManual) console.log('A duração soma todos os episódios exibidos. Se você não viu tudo, use --minutos.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  principal(process.argv.slice(2)).catch((erro) => {
    console.error(erro instanceof Aviso ? erro.message : erro);
    process.exitCode = 1;
  });
}

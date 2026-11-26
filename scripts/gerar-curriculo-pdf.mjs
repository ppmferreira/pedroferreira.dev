// Gera o PDF do currículo, um por idioma, imprimindo as próprias páginas com o Edge ou o Chrome.
//
//   node scripts/gerar-curriculo-pdf.mjs                         no fim do build: lê out/ e grava em out/cv/
//   node scripts/gerar-curriculo-pdf.mjs http://localhost:3002   com o npm run dev aberto: grava em public/cv/
//
// Os nomes dos arquivos ficam em content/curriculo-pdf.json. Para usar outro navegador, defina CHROME_PATH.
import { execFile } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

const executar = promisify(execFile);
const idiomas = Object.values(JSON.parse(readFileSync('content/curriculo-pdf.json', 'utf8')));
const endereco = process.argv[2]?.replace(/\/$/, '');
const destino = path.resolve(endereco ? 'public' : 'out');

const navegador = [
  process.env.CHROME_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].find((c) => c && existsSync(c));

/** Falha quando o pedido foi feito à mão; no build, só avisa e mantém os PDFs que vieram de public/. */
function desistir(motivo) {
  if (endereco) {
    console.error(`curriculo-pdf: ${motivo}`);
    process.exit(1);
  }
  console.warn(`ATENÇÃO: ${motivo} Os PDFs de public/cv/ foram mantidos; confira se estão atualizados.`);
  process.exit(0);
}

const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2',
};

/** Servidor temporário para a pasta out/, só neste computador. */
async function servirSaida() {
  const servidor = createServer((pedido, resposta) => {
    let arquivo = path.join(destino, decodeURIComponent(new URL(pedido.url, 'http://x').pathname));
    if (!arquivo.startsWith(destino)) return resposta.writeHead(403).end();
    if (existsSync(arquivo) && statSync(arquivo).isDirectory()) arquivo = path.join(arquivo, 'index.html');
    if (!existsSync(arquivo)) return resposta.writeHead(404).end();
    resposta.writeHead(200, { 'Content-Type': TIPOS[path.extname(arquivo)] ?? 'application/octet-stream' });
    resposta.end(readFileSync(arquivo));
  });
  await new Promise((ok) => servidor.listen(0, '127.0.0.1', ok));
  return { base: `http://127.0.0.1:${servidor.address().port}`, fechar: () => servidor.close() };
}

if (!navegador) desistir('não encontrei o Edge nem o Chrome para gerar o PDF do currículo.');
if (!endereco && !existsSync(destino)) desistir('a pasta out/ não existe; rode npm run build.');

const servidor = endereco ? { base: endereco, fechar: () => {} } : await servirSaida();
const perfil = mkdtempSync(path.join(tmpdir(), 'curriculo-pdf-'));
let falha;

try {
  for (const { pagina, arquivo } of idiomas) {
    const url = servidor.base + pagina;
    const resposta = await fetch(url).catch(() => null);
    if (!resposta?.ok) throw new Error(`a página ${url} não respondeu.`);

    // imprime numa pasta temporária: uma falha não deixa um PDF pela metade
    const temporario = path.join(perfil, path.basename(arquivo));
    await executar(navegador, [
      '--headless=new', '--disable-gpu', '--no-first-run', `--user-data-dir=${path.join(perfil, 'navegador')}`,
      '--no-pdf-header-footer', '--virtual-time-budget=10000', `--print-to-pdf=${temporario}`, url,
    ], { timeout: 90_000 });
    if (!existsSync(temporario)) throw new Error(`o navegador não gerou o PDF de ${url}.`);

    const final = path.join(destino, arquivo);
    mkdirSync(path.dirname(final), { recursive: true });
    copyFileSync(temporario, final);
    console.log(`curriculo-pdf: ${path.relative(process.cwd(), final)}`);
  }
} catch (erro) {
  falha = erro.message;
} finally {
  servidor.fechar();
  // no Windows o navegador pode demorar a soltar a pasta; se sobrar, o sistema limpa depois
  try {
    rmSync(perfil, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  } catch {}
}

if (falha) desistir(falha);

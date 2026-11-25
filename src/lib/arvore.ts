export type No = { nome: string; nota: string; filhos: No[] };

/**
 * Lê uma árvore de pastas escrita em texto, com os traços "├── " e "└── ".
 * O que vier depois de " # " vira comentário.
 */
export function lerArvore(linhas: string[]): No[] {
  const raiz: No = { nome: '', nota: '', filhos: [] };
  const pilha: No[] = [raiz];
  for (const linha of linhas) {
    const [texto, nota = ''] = linha.split(' # ');
    const m = texto.match(/^((?:│   |    )*)(├── |└── )?(.*?)\s*$/);
    if (!m || !m[3]) continue;
    const nivel = m[2] ? m[1].length / 4 + 1 : 0;
    const no: No = { nome: m[3], nota: nota.trim(), filhos: [] };
    pilha[nivel].filhos.push(no);
    pilha[nivel + 1] = no;
    pilha.length = nivel + 2;
  }
  return raiz.filhos;
}

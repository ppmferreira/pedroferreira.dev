import type { Projeto } from '@/lib/tipos';

const inspecoes: Projeto = {
  "id": "inspecoes",
  "titulo": "Análise de inspeções sanitárias",
  "categoria": "Regulatório · Dados",
  "janela": {
    "arquivo": "inspecoes-sanitarias",
    "destaque": "Python + IA",
    "legenda": "conforme · pendente · melhorar"
  },
  "tags": [
    "Python",
    "Pandas",
    "IA"
  ],
  "resumo": "Python e IA que estruturam relatórios de inspeção da vigilância sanitária e apontam o que está conforme, o que está pendente e onde dá para melhorar.",
  "sobre": "Python e IA que estruturam relatórios de inspeção da vigilância sanitária e apontam o que está conforme, o que está pendente e onde dá para melhorar.",
  "arquitetura": {
    "trilhas": [
      {
        "etapas": [
          [
            [
              "Relatório de inspeção",
              "vigilância sanitária",
              "O documento de entrada da análise."
            ]
          ],
          [
            [
              "Python + IA",
              "organizam as informações",
              "Estruturam o conteúdo do relatório."
            ]
          ],
          [
            [
              "Conforme",
              "o que atende",
              "Itens do relatório que estão de acordo."
            ],
            [
              "Pendente",
              "o que falta",
              "Itens que ainda precisam ser resolvidos."
            ],
            [
              "Melhorar",
              "oportunidades",
              "Pontos em que dá para melhorar."
            ]
          ]
        ]
      }
    ]
  }
};

export default inspecoes;

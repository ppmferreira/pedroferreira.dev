import type { Traduzido } from '@/lib/i18n';
import type { Projeto } from '@/lib/tipos';

const en: Projeto = {
  "id": "inspecoes",
  "titulo": "Health inspection analysis",
  "categoria": "Regulatory · Data",
  "janela": {
    "arquivo": "inspecoes-sanitarias",
    "destaque": "Python + AI",
    "legenda": "compliant · pending · improve"
  },
  "tags": [
    "Python",
    "Pandas",
    "AI"
  ],
  "resumo": "Python and AI that structure health surveillance inspection reports and point out what is compliant, what is pending and where there is room to improve.",
  "sobre": "Python and AI that structure health surveillance inspection reports and point out what is compliant, what is pending and where there is room to improve.",
  "arquitetura": {
    "trilhas": [
      {
        "etapas": [
          [
            [
              "Inspection report",
              "health surveillance",
              "The input document for the analysis."
            ]
          ],
          [
            [
              "Python + AI",
              "organize the information",
              "They structure the content of the report."
            ]
          ],
          [
            [
              "Compliant",
              "what meets the rules",
              "Report items that are in order."
            ],
            [
              "Pending",
              "what is missing",
              "Items that still need to be resolved."
            ],
            [
              "Improve",
              "opportunities",
              "Points where there is room to improve."
            ]
          ]
        ]
      }
    ]
  }
};

const pt: Projeto = {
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

const inspecoes: Traduzido<Projeto> = { en, pt };

export default inspecoes;

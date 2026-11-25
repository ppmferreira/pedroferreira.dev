import type { Projeto } from '@/lib/tipos';

const egfr: Projeto = {
  "id": "egfr",
  "titulo": "EGFR Docking Validation",
  "categoria": "Bioinformática",
  "janela": {
    "arquivo": "egfr-docking-validation",
    "destaque": "EGFR",
    "legenda": "docking molecular"
  },
  "tags": [
    "Python",
    "Docking molecular"
  ],
  "resumo": "Validação de docking molecular para o receptor EGFR, juntando farmácia computacional e programação.",
  "github": "https://github.com/ppmferreira/egfr-docking-validation",
  "numeros": [
    [
      "10/11",
      "poses corretas com AutoDock Vina"
    ],
    [
      "8/11",
      "poses corretas com DiffDock"
    ],
    [
      "2,0 Å",
      "RMSD máximo aceito"
    ]
  ],
  "sobre": "Triagem virtual retrospectiva de inibidores de EGFR com dados públicos. A pergunta: um fluxo transparente de filtragem e docking consegue priorizar inibidores já caracterizados em laboratório, e quais são os limites dele?",
  "destaques": [
    [
      "Redocking",
      "11 complexos de 2022 em diante. AutoDock Vina, com o sítio informado: 10 acertos. DiffDock, às cegas: 8 acertos."
    ],
    [
      "Critério",
      "Pose correta quando o RMSD até o ligante do cristal é de no máximo 2,0 Å."
    ],
    [
      "Limites",
      "Não é descoberta de fármaco, e a etapa de ranqueamento ainda não foi concluída."
    ]
  ],
  "arquitetura": {
    "trilhas": [
      {
        "etapas": [
          [
            [
              "RCSB PDB 1M17",
              "estrutura do alvo",
              "Domínio quinase do EGFR cristalizado com erlotinibe, a 2,60 Å."
            ],
            [
              "ChEMBL",
              "atividades medidas",
              "Medidas de IC50 em nM para o alvo CHEMBL203."
            ]
          ],
          [
            [
              "Curadoria",
              "descritores com RDKit",
              "Calcula descritores e resume medidas repetidas pela mediana."
            ]
          ],
          [
            [
              "Conformações 3D",
              "preparo dos ligantes",
              "Gera as conformações dos ligantes para o docking."
            ]
          ],
          [
            [
              "AutoDock Vina",
              "docking com sítio",
              "Com o sítio informado, acertou 10 de 11 poses."
            ],
            [
              "DiffDock",
              "docking às cegas",
              "Sem o sítio informado, acertou 8 de 11 poses."
            ]
          ],
          [
            [
              "Resultados",
              "tabelas e figuras",
              "Tabelas de redocking e figuras do estudo."
            ]
          ],
          [
            [
              "Painel web",
              "FastAPI e React",
              "Interface para explorar os resultados."
            ]
          ]
        ]
      }
    ]
  },
  "pastas": {
    "arvore": [
      "egfr-docking-validation/",
      "├── scripts/ # pipeline numerado",
      "│   ├── 01_target.py",
      "│   ├── 02_chembl.py",
      "│   ├── 03_ligands.py",
      "│   └── 04_docking.py",
      "├── data/ # compostos curados",
      "├── results/ # redocking e escores",
      "├── figures/ # gráficos",
      "├── dashboard/",
      "│   ├── backend/app/ # API FastAPI",
      "│   └── frontend/src/ # React",
      "│       ├── domain/",
      "│       ├── application/",
      "│       ├── infrastructure/",
      "│       └── presentation/",
      "├── docs/ # método e limitações",
      "├── tests/",
      "├── REPORT.md",
      "└── environment.yml"
    ]
  }
};

export default egfr;

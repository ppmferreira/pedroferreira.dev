import type { Traduzido } from '@/lib/i18n';
import type { Projeto } from '@/lib/tipos';

const en: Projeto = {
  "id": "egfr",
  "titulo": "EGFR Docking Validation",
  "categoria": "Bioinformatics",
  "janela": {
    "arquivo": "egfr-docking-validation",
    "destaque": "EGFR",
    "legenda": "molecular docking"
  },
  "tags": [
    "Python",
    "Molecular docking"
  ],
  "resumo": "Molecular docking validation for the EGFR receptor, combining computational pharmacy and programming.",
  "github": "https://github.com/ppmferreira/egfr-docking-validation",
  "numeros": [
    [
      "10/11",
      "correct poses with AutoDock Vina"
    ],
    [
      "8/11",
      "correct poses with DiffDock"
    ],
    [
      "2.0 Å",
      "maximum accepted RMSD"
    ]
  ],
  "sobre": "Retrospective virtual screening of EGFR inhibitors using public data. The question: can a transparent filtering and docking workflow prioritize inhibitors already characterized in the lab, and what are its limits?",
  "destaques": [
    [
      "Redocking",
      "11 complexes from 2022 onwards. AutoDock Vina, given the binding site: 10 correct. DiffDock, blind: 8 correct."
    ],
    [
      "Criterion",
      "A pose counts as correct when its RMSD to the crystal ligand is at most 2.0 Å."
    ],
    [
      "Limits",
      "This is not drug discovery, and the ranking stage is not finished yet."
    ]
  ],
  "arquitetura": {
    "trilhas": [
      {
        "etapas": [
          [
            [
              "RCSB PDB 1M17",
              "target structure",
              "EGFR kinase domain crystallized with erlotinib, at 2.60 Å."
            ],
            [
              "ChEMBL",
              "measured activities",
              "IC50 measurements in nM for target CHEMBL203."
            ]
          ],
          [
            [
              "Curation",
              "descriptors with RDKit",
              "Computes descriptors and summarizes repeated measurements by their median."
            ]
          ],
          [
            [
              "3D conformers",
              "ligand preparation",
              "Generates ligand conformers for docking."
            ]
          ],
          [
            [
              "AutoDock Vina",
              "site-directed docking",
              "Given the binding site, it got 10 of 11 poses right."
            ],
            [
              "DiffDock",
              "blind docking",
              "Without the binding site, it got 8 of 11 poses right."
            ]
          ],
          [
            [
              "Results",
              "tables and figures",
              "Redocking tables and figures from the study."
            ]
          ],
          [
            [
              "Web dashboard",
              "FastAPI and React",
              "Interface to explore the results."
            ]
          ]
        ]
      }
    ]
  },
  "pastas": {
    "arvore": [
      "egfr-docking-validation/",
      "├── scripts/ # numbered pipeline",
      "│   ├── 01_target.py",
      "│   ├── 02_chembl.py",
      "│   ├── 03_ligands.py",
      "│   └── 04_docking.py",
      "├── data/ # curated compounds",
      "├── results/ # redocking and scores",
      "├── figures/ # charts",
      "├── dashboard/",
      "│   ├── backend/app/ # FastAPI service",
      "│   └── frontend/src/ # React",
      "│       ├── domain/",
      "│       ├── application/",
      "│       ├── infrastructure/",
      "│       └── presentation/",
      "├── docs/ # method and limitations",
      "├── tests/",
      "├── REPORT.md",
      "└── environment.yml"
    ]
  }
};

const pt: Projeto = {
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

const egfr: Traduzido<Projeto> = { en, pt };

export default egfr;

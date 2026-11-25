import type { Traduzido } from '@/lib/i18n';
import type { Projeto } from '@/lib/tipos';

const en: Projeto = {
  "id": "vitalar",
  "titulo": "VitalAr",
  "categoria": "Digital health · Case study",
  "janela": {
    "arquivo": "vitalar",
    "destaque": "Startup NE",
    "legenda": "case study"
  },
  "tags": [
    "Python",
    "FastAPI",
    "MongoDB",
    "JWT",
    "Digital health"
  ],
  "resumo": "Case study of a platform to monitor patients’ respiratory health. I built a web prototype that was never completed, and the project took part in Startup NE.",
  "sobre": "Case study of a platform to monitor patients’ respiratory health. It was never completed and did not move forward as a product.",
  "destaques": [
    [
      "Milestone",
      "Took part in Startup NE."
    ],
    [
      "Prototype",
      "Landing page, login and sign-up screens, a dashboard and routes for patients and users."
    ],
    [
      "Status",
      "Incomplete study prototype."
    ]
  ],
  "arquitetura": {
    "trilhas": [
      {
        "etapas": [
          [
            [
              "Web pages",
              "HTML, JavaScript and Jinja2",
              "Landing page, login, sign-up and dashboard."
            ]
          ],
          [
            [
              "API",
              "FastAPI, JWT authentication",
              "Patient and user routes, with authentication."
            ]
          ],
          [
            [
              "MongoDB",
              "database",
              "The database designed for the application."
            ],
            [
              "Local JSON",
              "development fallback",
              "Simulates the database with files during development."
            ]
          ]
        ]
      }
    ]
  },
  "pastas": {
    "arvore": [
      "vital-air/",
      "├── app/",
      "│   ├── core/ # security and database",
      "│   ├── models/ # patient, doctor, user",
      "│   ├── routes/ # API routes",
      "│   ├── schemas/",
      "│   ├── services/",
      "│   ├── repositories/",
      "│   ├── use_cases/",
      "│   ├── templates/ # HTML pages",
      "│   ├── static/",
      "│   └── main.py # FastAPI application",
      "├── data/mongodb/ # local test data",
      "├── tests/",
      "├── docs/",
      "└── requirements.txt"
    ]
  }
};

const pt: Projeto = {
  "id": "vitalar",
  "titulo": "VitalAr",
  "categoria": "Saúde digital · Estudo de caso",
  "janela": {
    "arquivo": "vitalar",
    "destaque": "Startup NE",
    "legenda": "estudo de caso"
  },
  "tags": [
    "Python",
    "FastAPI",
    "MongoDB",
    "JWT",
    "Saúde digital"
  ],
  "resumo": "Estudo de caso de uma plataforma para acompanhar a saúde respiratória de pacientes. Desenvolvi um protótipo web que não chegou a ficar completo, e o projeto participou do Startup NE.",
  "sobre": "Estudo de caso de uma plataforma para acompanhar a saúde respiratória de pacientes. Não chegou a ficar completo nem a seguir adiante como produto.",
  "destaques": [
    [
      "Marco",
      "Participação no Startup NE."
    ],
    [
      "Protótipo",
      "Página de apresentação, telas de login e cadastro, painel e rotas para pacientes e usuários."
    ],
    [
      "Estágio",
      "Protótipo de estudo, incompleto."
    ]
  ],
  "arquitetura": {
    "trilhas": [
      {
        "etapas": [
          [
            [
              "Páginas web",
              "HTML, JavaScript e Jinja2",
              "Apresentação, login, cadastro e painel."
            ]
          ],
          [
            [
              "API",
              "FastAPI, autenticação JWT",
              "Rotas de pacientes e usuários, com autenticação."
            ]
          ],
          [
            [
              "MongoDB",
              "banco de dados",
              "Banco de dados pensado para a aplicação."
            ],
            [
              "JSON local",
              "alternativa para desenvolvimento",
              "Simula o banco em arquivos durante o desenvolvimento."
            ]
          ]
        ]
      }
    ]
  },
  "pastas": {
    "arvore": [
      "vital-air/",
      "├── app/",
      "│   ├── core/ # segurança e banco",
      "│   ├── models/ # paciente, médico, usuário",
      "│   ├── routes/ # rotas da API",
      "│   ├── schemas/",
      "│   ├── services/",
      "│   ├── repositories/",
      "│   ├── use_cases/",
      "│   ├── templates/ # páginas HTML",
      "│   ├── static/",
      "│   └── main.py # aplicação FastAPI",
      "├── data/mongodb/ # dados locais de teste",
      "├── tests/",
      "├── docs/",
      "└── requirements.txt"
    ]
  }
};

const vitalar: Traduzido<Projeto> = { en, pt };

export default vitalar;

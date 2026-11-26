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
  "desafios": [
    {
      "desafio": "Developing without depending on the database",
      "solucao": "A local JSON alternative simulates the database with files during development."
    },
    {
      "desafio": "Restricting access to the system",
      "solucao": "The patient and user routes of the FastAPI service use JWT authentication."
    }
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
  "desafios": [
    {
      "desafio": "Desenvolver sem depender do banco",
      "solucao": "Uma alternativa em JSON local simula o banco em arquivos durante o desenvolvimento."
    },
    {
      "desafio": "Restringir o acesso ao sistema",
      "solucao": "As rotas de pacientes e usuários da API em FastAPI usam autenticação JWT."
    }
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
  }
};

const vitalar: Traduzido<Projeto> = { en, pt };

export default vitalar;

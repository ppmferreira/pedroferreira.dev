import type { Projeto } from '@/lib/tipos';

const vitalar: Projeto = {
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

export default vitalar;

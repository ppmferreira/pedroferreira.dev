import type { Traduzido } from '@/lib/i18n';
import type { Projeto } from '@/lib/tipos';

const en: Projeto = {
  "id": "mmorpg",
  "titulo": "Online MMORPG",
  "categoria": "Online store · Launcher · Infrastructure",
  "periodo": "Jan 2026 – Jul 2026",
  "janela": {
    "arquivo": "mmorpg-online",
    "destaque": "~R$150K",
    "legenda": "processed in payments"
  },
  "tags": [
    "React",
    "TypeScript",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "Stripe",
    "Mercado Pago",
    "C#",
    "Linux"
  ],
  "resumo": "Online store, admin panel, a launcher for players and tools for the team. The system processed about R$150K (Brazilian reais) in payments and is where I learned the most about the architecture of online systems.",
  "numeros": [
    [
      "R$150K",
      "processed in payments"
    ],
    [
      "100+",
      "API endpoints"
    ],
    [
      "2",
      "payment providers integrated"
    ]
  ],
  "destaques": [
    [
      "Security",
      "JWT, bcrypt password hashing, rate limiting, CSRF protection, captcha and headers such as CSP and HSTS."
    ],
    [
      "Backend",
      "FastAPI service with more than 100 endpoints and asynchronous PostgreSQL access."
    ],
    [
      "Infrastructure",
      "KVM 8 VPS with 32 GB of RAM at Hostinger; I handle package updates, deployment and maintenance."
    ]
  ],
  "desafios": [
    {
      "desafio": "Delivering each purchase only once",
      "solucao": "Stripe and Mercado Pago webhook signatures are verified, and crediting is idempotent, so nothing is delivered twice."
    },
    {
      "desafio": "Handling chargebacks",
      "solucao": "The system blocks automatically when a chargeback happens."
    },
    {
      "desafio": "Updating the game without downloading everything again",
      "solucao": "The C# launcher compares SHA256 hashes with the server, downloads what changed in parallel and resumes interrupted downloads."
    },
    {
      "desafio": "Keeping tampered files out",
      "solucao": "The launcher checks the files before opening the game and blocks altered ones."
    },
    {
      "desafio": "Changing game data safely",
      "solucao": "A visual editor in Python (PySide6) backs up on every save, and a C# publisher uploads updates over SSH and keeps an audit log."
    }
  ],
  "arquitetura": {
    "trilhas": [
      {
        "nome": "Store and payments",
        "etapas": [
          [
            [
              "Website",
              "React and TypeScript",
              "Online store, player portal and admin panel."
            ]
          ],
          [
            [
              "API",
              "FastAPI",
              "More than 100 endpoints, organized into routes, business rules and repositories, with JWT authentication and rate limiting."
            ]
          ],
          [
            [
              "PostgreSQL",
              "data",
              "The system database, accessed asynchronously."
            ],
            [
              "Stripe and Mercado Pago",
              "checkout and webhooks",
              "Signature-verified webhooks, idempotent crediting and blocking on chargebacks."
            ]
          ]
        ]
      },
      {
        "nome": "Game updates",
        "etapas": [
          [
            [
              "Data editor",
              "Python and PySide6",
              "Edits the game data files and makes a backup on every save."
            ]
          ],
          [
            [
              "Publisher",
              "C#, upload over SSH",
              "Sends updates to the server and records an audit log."
            ]
          ],
          [
            [
              "Update server",
              "SHA256 manifest",
              "Hosts the files and a manifest with the SHA256 of each one."
            ]
          ],
          [
            [
              "Launcher",
              "C# and WPF",
              "Downloads what changed in parallel, resumes interrupted downloads and verifies the files before launching the game."
            ]
          ]
        ]
      }
    ],
    "notas": [
      [
        "Hosting",
        "VPS at Hostinger, maintained by me."
      ]
    ]
  }
};

const pt: Projeto = {
  "id": "mmorpg",
  "titulo": "MMORPG Online",
  "categoria": "Loja virtual · Launcher · Infraestrutura",
  "periodo": "Jan 2026 – Jul 2026",
  "janela": {
    "arquivo": "mmorpg-online",
    "destaque": "~R$ 150 mil",
    "legenda": "transacionados em pagamentos"
  },
  "tags": [
    "React",
    "TypeScript",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "Stripe",
    "Mercado Pago",
    "C#",
    "Linux"
  ],
  "resumo": "Loja virtual, painel administrativo, launcher para os jogadores e ferramentas para a equipe. O sistema transacionou cerca de R$ 150 mil em pagamentos e foi onde mais aprendi sobre arquitetura de sistemas online.",
  "numeros": [
    [
      "R$ 150 mil",
      "transacionados em pagamentos"
    ],
    [
      "100+",
      "endpoints na API"
    ],
    [
      "2",
      "meios de pagamento integrados"
    ]
  ],
  "destaques": [
    [
      "Segurança",
      "JWT, senhas com bcrypt, limite de requisições, proteção CSRF, captcha e cabeçalhos como CSP e HSTS."
    ],
    [
      "Backend",
      "API em FastAPI com mais de 100 endpoints e PostgreSQL acessado de forma assíncrona."
    ],
    [
      "Infraestrutura",
      "VPS KVM 8 com 32 GB de RAM na Hostinger, com atualização de pacotes, deploy e manutenção por minha conta."
    ]
  ],
  "desafios": [
    {
      "desafio": "Entregar cada compra uma única vez",
      "solucao": "A assinatura dos webhooks do Stripe e do Mercado Pago é verificada e o crédito é idempotente, para não entregar duas vezes."
    },
    {
      "desafio": "Lidar com chargebacks",
      "solucao": "O sistema bloqueia automaticamente quando há um chargeback."
    },
    {
      "desafio": "Atualizar o jogo sem baixar tudo de novo",
      "solucao": "O launcher em C# compara o SHA256 com o servidor, baixa em paralelo o que mudou e retoma downloads interrompidos."
    },
    {
      "desafio": "Barrar arquivos adulterados",
      "solucao": "O launcher confere os arquivos antes de abrir o jogo e barra os que foram alterados."
    },
    {
      "desafio": "Alterar dados do jogo com segurança",
      "solucao": "Um editor visual em Python (PySide6) faz backup a cada gravação, e um publicador em C# envia as atualizações por SSH com registro de auditoria."
    }
  ],
  "arquitetura": {
    "trilhas": [
      {
        "nome": "Loja e pagamentos",
        "etapas": [
          [
            [
              "Site",
              "React e TypeScript",
              "Loja virtual, portal do jogador e painel administrativo."
            ]
          ],
          [
            [
              "API",
              "FastAPI",
              "Mais de 100 endpoints, organizados em rotas, regras de negócio e repositórios, com autenticação JWT e limite de requisições."
            ]
          ],
          [
            [
              "PostgreSQL",
              "dados",
              "Banco de dados do sistema, acessado de forma assíncrona."
            ],
            [
              "Stripe e Mercado Pago",
              "checkout e webhooks",
              "Webhooks com assinatura verificada, crédito idempotente e bloqueio em caso de chargeback."
            ]
          ]
        ]
      },
      {
        "nome": "Atualização do jogo",
        "etapas": [
          [
            [
              "Editor de dados",
              "Python e PySide6",
              "Edita os arquivos de dados do jogo e faz backup a cada gravação."
            ]
          ],
          [
            [
              "Publicador",
              "C#, envio por SSH",
              "Envia as atualizações ao servidor e registra auditoria."
            ]
          ],
          [
            [
              "Servidor de atualização",
              "manifesto SHA256",
              "Hospeda os arquivos e o manifesto com o SHA256 de cada um."
            ]
          ],
          [
            [
              "Launcher",
              "C# e WPF",
              "Baixa em paralelo o que mudou, retoma downloads interrompidos e confere os arquivos antes de abrir o jogo."
            ]
          ]
        ]
      }
    ],
    "notas": [
      [
        "Hospedagem",
        "VPS na Hostinger, mantida por mim."
      ]
    ]
  }
};

const mmorpg: Traduzido<Projeto> = { en, pt };

export default mmorpg;

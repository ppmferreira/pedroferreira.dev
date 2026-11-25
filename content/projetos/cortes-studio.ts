import type { Projeto } from '@/lib/tipos';

const cortesStudio: Projeto = {
  "id": "cortes",
  "titulo": "Cortes Studio",
  "categoria": "IA · Automação",
  "janela": {
    "arquivo": "cortes-studio",
    "destaque": "Cortes Studio",
    "legenda": "vídeos longos em cortes"
  },
  "tags": [
    "IA",
    "Automação"
  ],
  "resumo": "Ferramenta que usa IA para cortar vídeos longos automaticamente.",
  "github": "https://github.com/ppmferreira/cortes-studio",
  "numeros": [
    [
      "13",
      "templates prontos"
    ],
    [
      "6",
      "critérios de viralização"
    ],
    [
      "2",
      "formatos: 9:16 e 16:9"
    ]
  ],
  "sobre": "Painel local que transforma episódios de podcast em cortes verticais, vídeos longos e thumbnails prontos para postar.",
  "destaques": [
    [
      "Transcrição",
      "Whisper na GPU, com o tempo de cada palavra."
    ],
    [
      "Escolha dos cortes",
      "O Claude propõe os trechos e explica o motivo."
    ],
    [
      "Nota de viralização",
      "De 0 a 10, em seis critérios."
    ],
    [
      "Edição e saída",
      "Editor visual e vídeos com legenda e logo."
    ],
    [
      "Aprendizado",
      "Os resultados reais orientam as próximas escolhas."
    ]
  ],
  "arquitetura": {
    "trilhas": [
      {
        "etapas": [
          [
            [
              "Painel React",
              "roda no navegador",
              "Interface para enviar episódios, revisar e editar os cortes."
            ]
          ],
          [
            [
              "servidor.py",
              "FastAPI, só na máquina local",
              "API local que executa um trabalho por vez."
            ]
          ],
          [
            [
              "cortes.py",
              "pipeline independente",
              "Faz o processamento e também roda sem o servidor."
            ]
          ],
          [
            [
              "faster-whisper",
              "transcrição",
              "Transcreve na GPU com o tempo de cada palavra."
            ],
            [
              "Claude",
              "cortes e análise",
              "Escolhe os cortes e dá a nota de viralização."
            ]
          ],
          [
            [
              "ffmpeg",
              "vídeo e legenda",
              "Corta, ajusta a velocidade e aplica legenda e logo."
            ],
            [
              "yt-dlp",
              "importa por link",
              "Baixa episódios a partir de um link."
            ]
          ]
        ]
      }
    ],
    "notas": [
      [
        "Um trabalho por vez",
        "A GPU e a conta de IA são recursos únicos."
      ],
      [
        "Estado em arquivos",
        "Sem banco de dados; reiniciar não apaga o que já foi salvo."
      ]
    ]
  },
  "pastas": {
    "arvore": [
      "cortes-studio/",
      "├── servidor.py # API e fila",
      "├── cortes.py # pipeline",
      "├── frontend/src/",
      "│   ├── pages/ # painel e editor",
      "│   ├── components/",
      "│   ├── ui/",
      "│   ├── lib/",
      "│   └── styles/",
      "├── docs/ # arquitetura e API",
      "├── instalar.bat",
      "├── iniciar.bat",
      "└── requirements.txt"
    ]
  }
};

export default cortesStudio;

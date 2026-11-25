import type { Traduzido } from '@/lib/i18n';
import type { Projeto } from '@/lib/tipos';

const en: Projeto = {
  "id": "cortes",
  "titulo": "Cortes Studio",
  "categoria": "AI · Automation",
  "janela": {
    "arquivo": "cortes-studio",
    "destaque": "Cortes Studio",
    "legenda": "long videos into clips"
  },
  "tags": [
    "AI",
    "Automation"
  ],
  "resumo": "A tool that uses AI to cut long videos into clips automatically.",
  "github": "https://github.com/ppmferreira/cortes-studio",
  "numeros": [
    [
      "13",
      "ready-made templates"
    ],
    [
      "6",
      "virality criteria"
    ],
    [
      "2",
      "formats: 9:16 and 16:9"
    ]
  ],
  "sobre": "A local dashboard that turns podcast episodes into vertical clips, long videos and thumbnails ready to post.",
  "destaques": [
    [
      "Transcription",
      "Whisper on the GPU, with a timestamp for every word."
    ],
    [
      "Clip selection",
      "Claude suggests the segments and explains why."
    ],
    [
      "Virality score",
      "From 0 to 10, across six criteria."
    ],
    [
      "Editing and output",
      "Visual editor and videos with captions and logo."
    ],
    [
      "Learning",
      "Real results guide the next choices."
    ]
  ],
  "arquitetura": {
    "trilhas": [
      {
        "etapas": [
          [
            [
              "React dashboard",
              "runs in the browser",
              "Interface to upload episodes, review and edit the clips."
            ]
          ],
          [
            [
              "servidor.py",
              "FastAPI, local machine only",
              "Local API that runs one job at a time."
            ]
          ],
          [
            [
              "cortes.py",
              "standalone pipeline",
              "Does the processing and also runs without the server."
            ]
          ],
          [
            [
              "faster-whisper",
              "transcription",
              "Transcribes on the GPU with a timestamp for every word."
            ],
            [
              "Claude",
              "clips and analysis",
              "Picks the clips and gives the virality score."
            ]
          ],
          [
            [
              "ffmpeg",
              "video and captions",
              "Cuts, adjusts speed and applies captions and logo."
            ],
            [
              "yt-dlp",
              "imports from a link",
              "Downloads episodes from a link."
            ]
          ]
        ]
      }
    ],
    "notas": [
      [
        "One job at a time",
        "The GPU and the AI account are single resources."
      ],
      [
        "State in files",
        "No database; restarting does not erase what was saved."
      ]
    ]
  },
  "pastas": {
    "arvore": [
      "cortes-studio/",
      "├── servidor.py # API and queue",
      "├── cortes.py # pipeline",
      "├── frontend/src/",
      "│   ├── pages/ # dashboard and editor",
      "│   ├── components/",
      "│   ├── ui/",
      "│   ├── lib/",
      "│   └── styles/",
      "├── docs/ # architecture and API",
      "├── instalar.bat",
      "├── iniciar.bat",
      "└── requirements.txt"
    ]
  }
};

const pt: Projeto = {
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

const cortesStudio: Traduzido<Projeto> = { en, pt };

export default cortesStudio;

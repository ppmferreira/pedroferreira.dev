import type { Metadata } from 'next';
import CabecalhoPagina from '@/components/layout/CabecalhoPagina';
import Faixa from '@/components/layout/Faixa';
import CopiarEmail from '@/components/ui/CopiarEmail';
import { Email, GitHub, LinkedIn } from '@/components/ui/Icones';

export const metadata: Metadata = {
  title: 'Contato',
  description: 'Fale com Pedro Ferreira sobre dados, mercado e IA no setor farmacêutico.',
};

const EMAIL = 'contato@pedroferreira.dev';
const CANAIS = [
  { nome: 'E-mail', valor: EMAIL, href: `mailto:${EMAIL}`, Icone: Email, acao: 'Enviar e-mail', externo: false },
  { nome: 'LinkedIn', valor: 'linkedin.com/in/ppmferreira', href: 'https://www.linkedin.com/in/ppmferreira/', Icone: LinkedIn, acao: 'Abrir', externo: true },
  { nome: 'GitHub', valor: 'github.com/ppmferreira', href: 'https://github.com/ppmferreira', Icone: GitHub, acao: 'Abrir', externo: true },
];

export default function Contato() {
  return (
    <>
      <CabecalhoPagina rotulo="Contato" titulo="Bora construir algo juntos?">
        Trabalha com dados, mercado ou IA no setor farmacêutico? Me chama.
      </CabecalhoPagina>
      <Faixa tema="light" indice={1}>
        <div className="wrap">
          <ul className="contacts">
            {CANAIS.map(({ nome, valor, href, Icone, acao, externo }) => (
              <li key={nome}>
                <a className="crow" href={href} {...(externo ? { target: '_blank', rel: 'noopener' } : {})}>
                  <span className="ic"><Icone /></span>
                  <span><small>{nome}</small><strong>{valor}</strong></span>
                  <span className="go">{acao}{externo && <span className="sr"> (nova aba)</span>}</span>
                </a>
              </li>
            ))}
          </ul>
          <CopiarEmail email={EMAIL} />
        </div>
      </Faixa>
    </>
  );
}

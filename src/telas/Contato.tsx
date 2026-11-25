import CabecalhoPagina from '@/components/layout/CabecalhoPagina';
import Faixa from '@/components/layout/Faixa';
import CopiarEmail from '@/components/ui/CopiarEmail';
import { Email, GitHub, LinkedIn } from '@/components/ui/Icones';
import type { Idioma } from '@/lib/i18n';
import { textos } from '@/lib/textos';

const EMAIL = 'contato@pedroferreira.dev';

export default function Contato({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma].contato;
  const canais = [
    { nome: t.email, valor: EMAIL, href: `mailto:${EMAIL}`, Icone: Email, acao: t.enviar, externo: false },
    { nome: 'LinkedIn', valor: 'linkedin.com/in/ppmferreira', href: 'https://www.linkedin.com/in/ppmferreira/', Icone: LinkedIn, acao: t.abrir, externo: true },
    { nome: 'GitHub', valor: 'github.com/ppmferreira', href: 'https://github.com/ppmferreira', Icone: GitHub, acao: t.abrir, externo: true },
  ];

  return (
    <>
      <CabecalhoPagina rotulo={t.rotulo} titulo={t.titulo}>
        {t.chamada}
      </CabecalhoPagina>
      <Faixa tema="light" indice={1}>
        <div className="wrap">
          <ul className="contacts">
            {canais.map(({ nome, valor, href, Icone, acao, externo }) => (
              <li key={nome}>
                <a className="crow" href={href} {...(externo ? { target: '_blank', rel: 'noopener' } : {})}>
                  <span className="ic"><Icone /></span>
                  <span><small>{nome}</small><strong>{valor}</strong></span>
                  <span className="go">{acao}{externo && <span className="sr">{t.novaAba}</span>}</span>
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

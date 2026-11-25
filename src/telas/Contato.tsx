import CabecalhoPagina from '@/components/layout/CabecalhoPagina';
import Faixa from '@/components/layout/Faixa';
import CopiarEmail from '@/components/ui/CopiarEmail';
import FormularioContato from '@/components/ui/FormularioContato';
import { Email, GitHub, LinkedIn, Local } from '@/components/ui/Icones';
import type { Idioma } from '@/lib/i18n';
import { textos } from '@/lib/textos';
import { perfil } from '@content/perfil';

const EMAIL = 'contato@pedroferreira.dev';
const REDES = [
  { nome: 'LinkedIn', href: 'https://www.linkedin.com/in/ppmferreira/', Icone: LinkedIn },
  { nome: 'GitHub', href: 'https://github.com/ppmferreira', Icone: GitHub },
];

export default function Contato({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma].contato;
  return (
    <>
      <CabecalhoPagina rotulo={t.rotulo} titulo={t.titulo}>
        {t.chamada}
      </CabecalhoPagina>
      <Faixa tema="light" indice={1}>
        <div className="wrap">
          <div className="contato">
            <div className="canais">
              <p className="selo"><i />{textos[idioma].inicio.selo}</p>
              <a className="cartao" href={`mailto:${EMAIL}`}>
                <span className="ic"><Email /></span>
                <span><small>{t.email}</small><strong>{EMAIL}</strong></span>
              </a>
              <div className="cartao">
                <span className="ic"><Local /></span>
                <span><small>{t.local}</small><strong>{perfil[idioma].local}</strong></span>
              </div>
              <ul className="redes">
                {REDES.map(({ nome, href, Icone }) => (
                  <li key={nome}>
                    <a href={href} target="_blank" rel="noopener" aria-label={nome + textos[idioma].projetos.novaAba}><Icone /></a>
                  </li>
                ))}
              </ul>
              <p className="recado">{t.nota}</p>
              <CopiarEmail email={EMAIL} />
            </div>
            <FormularioContato email={EMAIL} />
          </div>
        </div>
      </Faixa>
    </>
  );
}

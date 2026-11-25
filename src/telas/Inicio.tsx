import Link from 'next/link';
import Faixa from '@/components/layout/Faixa';
import FotoPerfil from '@/components/ui/FotoPerfil';
import { Email, GitHub, LinkedIn, Pasta } from '@/components/ui/Icones';
import { caminho, Idioma } from '@/lib/i18n';
import { textos } from '@/lib/textos';
import { perfil } from '@content/perfil';

function Lateral({ numero, titulo, legenda }: { numero: string; titulo: string; legenda: string }) {
  return (
    <div className="side">
      <p className="num">{numero}</p>
      <h2>{titulo}</h2>
      <p>{legenda}</p>
    </div>
  );
}

export default function Inicio({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma].inicio;
  const { local, sobre, ferramentas, experiencia, formacao } = perfil[idioma];

  return (
    <>
      <Faixa tema="dark" indice={0} destaque>
        <div className="wrap">
          <section className="intro">
            <div>
              <FotoPerfil />
              <ul className="index">
                <li><a href="#tools"><span className="n">01</span><i />{t.ferramentas}</a></li>
                <li><a href="#experience"><span className="n">02</span><i />{t.experiencia}</a></li>
                <li><a href="#education"><span className="n">03</span><i />{t.formacao}</a></li>
              </ul>
            </div>

            <div>
              <Link className="badge" href={caminho(idioma, '/contact/')}><i />{t.selo}</Link>
              <h1>Pedro Ferreira</h1>
              <p className="role"><b>{t.cargo}</b><i>/</i>{local}</p>

              <div className="about">
                {/* o HTML vem do seu próprio arquivo content/perfil.ts */}
                {sobre.map((paragrafo) => <p key={paragrafo} dangerouslySetInnerHTML={{ __html: paragrafo }} />)}
              </div>

              <div className="actions">
                <Link className="btn primary" href={caminho(idioma, '/projects/')}><Pasta />{t.verProjetos}</Link>
                <Link className="btn" href={caminho(idioma, '/contact/')}><Email />{t.falar}</Link>
                <a className="icon" href="https://www.linkedin.com/in/ppmferreira/" target="_blank" rel="noopener" aria-label="LinkedIn"><LinkedIn /></a>
                <a className="icon" href="https://github.com/ppmferreira" target="_blank" rel="noopener" aria-label="GitHub"><GitHub /></a>
              </div>
            </div>
          </section>
        </div>
      </Faixa>

      <Faixa tema="light" indice={1}>
        <div className="wrap">
          <section className="sec" id="tools">
            <Lateral numero="01" titulo={t.ferramentas} legenda={t.ferramentasLegenda} />
            <dl className="skills">
              {ferramentas.map((g) => (
                <div className="row" key={g.grupo}>
                  <dt>{g.grupo}</dt>
                  <dd>{g.itens.map((i) => <span className="chip" key={i}>{i}</span>)}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </Faixa>

      <Faixa tema="dark" indice={2}>
        <div className="wrap">
          <section className="sec" id="experience">
            <Lateral numero="02" titulo={t.experiencia} legenda={t.experienciaLegenda(experiencia.length)} />
            <ol className="tl">
              {experiencia.map((e, i) => (
                <li className={i === 0 ? 'now' : undefined} key={e.cargo + e.periodo}>
                  <h3>{e.cargo}</h3>
                  <p className="org"><b>{e.empresa}</b></p>
                  <time>{e.periodo}</time>
                  <p>{e.descricao}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </Faixa>

      <Faixa tema="light" indice={3}>
        <div className="wrap">
          <section className="sec" id="education">
            <Lateral numero="03" titulo={t.formacao} legenda={t.formacaoLegenda} />
            <ol className="tl">
              {formacao.map((f) => (
                <li key={f.curso}>
                  <h3>{f.curso}</h3>
                  <p className="org"><b>{f.sigla}</b> · {f.instituicao}</p>
                  <time>{f.periodo}</time>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </Faixa>
    </>
  );
}

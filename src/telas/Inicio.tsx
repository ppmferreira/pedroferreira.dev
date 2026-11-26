import Link from 'next/link';
import Faixa from '@/components/layout/Faixa';
import Experiencia from '@/components/inicio/Experiencia';
import TempoDeUso from '@/components/inicio/TempoDeUso';
import FotoPerfil from '@/components/ui/FotoPerfil';
import { Arquivo, Calendario, Email, GitHub, LinkedIn, Local } from '@/components/ui/Icones';
import { lerAcademico } from '@/lib/conteudo';
import { caminho, Idioma } from '@/lib/i18n';
import { textos } from '@/lib/textos';
import { perfil } from '@content/perfil';

function Lateral({ titulo, legenda }: { titulo: string; legenda: string }) {
  return (
    <div className="side">
      <h2>{titulo}</h2>
      <p>{legenda}</p>
    </div>
  );
}

export default function Inicio({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma].inicio;
  const { local, sobre, ferramentas, experiencia, formacao, premios } = perfil[idioma];
  const temNotas = lerAcademico() !== null;
  const anoGerado = new Date().getFullYear();
  const temTempo = ferramentas.some((g) => g.itens.some((i) => typeof i !== 'string'));
  const indice = [
    ['skills', t.ferramentas],
    ['experience', t.experiencia],
    ['education', t.formacao],
    ...(premios.length ? [['awards', t.premios]] : []),
  ];
  const totalPremios = premios.reduce((soma, p) => soma + (p.vezes ?? 1), 0);

  return (
    <>
      <Faixa tema="dark" indice={0} destaque>
        <div className="wrap">
          <section className="intro">
            <div>
              <FotoPerfil />
              <ul className="index">
                {indice.map(([id, nome]) => (
                  <li key={id}><a href={`#${id}`}><i />{nome}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <Link className="badge" href={caminho(idioma, '/contact/')}><i />{t.selo}</Link>
              <h1>Pedro Ferreira</h1>
              <p className="role"><b>{t.cargo}</b><span><Local />{local}</span></p>
              <ul className="areas" aria-label={t.areasRotulo}>
                {t.areas.map((a) => <li key={a}>{a}</li>)}
              </ul>

              <div className="about">
                {/* o HTML vem do seu próprio arquivo content/perfil.ts */}
                {sobre.map((paragrafo) => <p key={paragrafo} dangerouslySetInnerHTML={{ __html: paragrafo }} />)}
              </div>

              <div className="actions">
                <Link className="btn primary" href={caminho(idioma, '/resume/')}><Arquivo />{t.verCurriculo}</Link>
                <Link className="btn" href={caminho(idioma, '/contact/')}><Email />{t.falar}</Link>
                <a className="icon" href="https://www.linkedin.com/in/ppmferreira/" target="_blank" rel="noopener" aria-label="LinkedIn"><LinkedIn /></a>
                <a className="icon" href="https://github.com/ppmferreira" target="_blank" rel="noopener" aria-label="GitHub"><GitHub /></a>
              </div>
            </div>
          </section>
        </div>
      </Faixa>

      <Faixa tema="gray" indice={1}>
        <div className="wrap">
          <section className="sec" id="skills">
            <Lateral titulo={t.ferramentas} legenda={temTempo ? t.ferramentasTempo : t.ferramentasLegenda} />
            <dl className="skills">
              {ferramentas.map((g) => (
                <div className="row" key={g.grupo}>
                  <dt>{g.grupo}</dt>
                  <dd>
                    {g.itens.map((i) =>
                      typeof i === 'string' ? (
                        <span className="chip" key={i}>{i}</span>
                      ) : (
                        <span className="chip tempo" key={i.nome}><b>{i.nome}</b><TempoDeUso desde={i.desde} anoGerado={anoGerado} /></span>
                      ),
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </Faixa>

      <Faixa tema="dark" indice={2}>
        <div className="wrap">
          <section className="sec" id="experience">
            <Lateral titulo={t.experiencia} legenda={t.experienciaLegenda(experiencia.length)} />
            <Experiencia itens={experiencia} mostrarMais={t.mostrarMais} projetos={{ href: caminho(idioma, '/projects/'), texto: t.verProjetos }} />
          </section>
        </div>
      </Faixa>

      <Faixa tema="gray" indice={3}>
        <div className="wrap">
          <section className="sec" id="education">
            <Lateral titulo={t.formacao} legenda={t.formacaoLegenda} />
            <ol className="tl">
              {formacao.map((f, i) => (
                <li key={f.curso}>
                  <h3>{f.curso}</h3>
                  <p className="org"><b>{f.instituicao}</b> · {f.sigla}</p>
                  <p className="quando"><span><Calendario /><time>{f.periodo}</time></span></p>
                  {f.tags && <ul className="marcas">{f.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
                  {i === 0 && temNotas && <Link className="btn" href={caminho(idioma, '/academics/')}>{t.verNotas} →</Link>}
                </li>
              ))}
            </ol>
          </section>
        </div>
      </Faixa>

      {premios.length > 0 && (
        <Faixa tema="dark" indice={4}>
          <div className="wrap">
            <section className="sec" id="awards">
              <Lateral titulo={t.premios} legenda={t.premiosLegenda(totalPremios)} />
              <ul className="premios">
                {premios.map((p) => (
                  <li key={p.titulo}>
                    <span className="vezes">{p.vezes ?? 1}×</span>
                    <div>
                      <h3>{p.link ? <a href={p.link} target="_blank" rel="noopener">{p.titulo} ↗</a> : p.titulo}</h3>
                      <p className="org">{p.instituicao}</p>
                      {p.descricao && <p>{p.descricao}</p>}
                      {p.itens && <ul className="topicos">{p.itens.map((x) => <li key={x}>{x}</li>)}</ul>}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </Faixa>
      )}
    </>
  );
}

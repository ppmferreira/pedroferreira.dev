import BotaoPdf from '@/components/curriculo/BotaoPdf';
import Faixa from '@/components/layout/Faixa';
import { caminho, Idioma } from '@/lib/i18n';
import { textos } from '@/lib/textos';
import { perfil } from '@content/perfil';

const EMAIL = 'contato@pedroferreira.dev';

function Secao({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section>
      <h2>{titulo}</h2>
      {children}
    </section>
  );
}

/** Currículo montado a partir de content/perfil.ts, pronto para virar PDF. */
export default function Curriculo({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma].curriculo;
  const p = perfil[idioma];

  return (
    <Faixa tema="dark" indice={0} className="cv">
      <div className="cv-area">
        <div className="cv-barra"><BotaoPdf idioma={idioma} texto={t.baixar} /></div>
        <article className="folha">
          <header>
            <h1>{p.nomeCompleto}</h1>
            <p><b>{textos[idioma].inicio.cargoCompleto}</b> | {p.local}</p>
            <p className="contatos">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a> | <a href="https://www.linkedin.com/in/ppmferreira/">LinkedIn</a> |{' '}
              <a href="https://github.com/ppmferreira">GitHub</a> | <a href="https://pedroferreira.dev">{t.portfolio}</a>
            </p>
          </header>

          <Secao titulo={t.resumo}>
            {/* o HTML vem do seu próprio arquivo content/perfil.ts */}
            {(p.resumoCurriculo ? [p.resumoCurriculo] : p.sobre).map((x) => <p key={x} dangerouslySetInnerHTML={{ __html: x }} />)}
          </Secao>

          <Secao titulo={t.experiencia}>
            {p.experiencia.map((e) => (
              <div className="cargo" key={e.cargo + e.periodo}>
                <div className="linha">
                  <h3>{e.cargo} | {e.empresa}{e.regime && <span> · {e.regime}</span>}</h3>
                  <time>{e.periodo}</time>
                </div>
                {e.sobreEmpresa && <p className="empresa">{e.sobreEmpresa}</p>}
                <p>{e.descricao}</p>
                {e.itens && <ul>{e.itens.map((x) => <li key={x}>{x}</li>)}</ul>}
                {e.verProjetos && (
                  <p>{t.projetos}: <a href={`https://pedroferreira.dev${caminho(idioma, '/projects/')}`}>pedroferreira.dev{caminho(idioma, '/projects/')}</a></p>
                )}
              </div>
            ))}
          </Secao>

          <Secao titulo={t.formacao}>
            {p.formacao.map((f) => (
              <div className="cargo" key={f.curso}>
                <div className="linha">
                  <h3>{f.curso}</h3>
                  <time>{f.periodo}</time>
                </div>
                <p>{f.instituicao} ({f.sigla})</p>
              </div>
            ))}
          </Secao>

          {p.premios.length > 0 && (
            <Secao titulo={t.premios}>
              <ul>
                {p.premios.map((x) => (
                  <li key={x.titulo}><b>{x.vezes ?? 1}× {x.titulo}</b>{x.descricao && <> – {x.descricao}</>}</li>
                ))}
              </ul>
            </Secao>
          )}

          <Secao titulo={t.habilidades}>
            {p.ferramentas.map((g) => (
              <p key={g.grupo}><b>{g.grupo}:</b> {g.itens.map((i) => (typeof i === 'string' ? i : i.nome)).join(', ')}</p>
            ))}
          </Secao>

          {p.certificacoes.length > 0 && (
            <Secao titulo={t.certificacoes}>
              <ul>{p.certificacoes.map((x) => <li key={x}>{x}</li>)}</ul>
            </Secao>
          )}

          {p.idiomas.length > 0 && (
            <Secao titulo={t.idiomas}>
              {p.idiomas.map((x) => <p key={x.idioma}><b>{x.idioma}:</b> {x.nivel}</p>)}
            </Secao>
          )}
        </article>
      </div>
    </Faixa>
  );
}

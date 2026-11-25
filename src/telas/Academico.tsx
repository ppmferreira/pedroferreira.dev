import Progresso from '@/components/academico/Progresso';
import CabecalhoPagina from '@/components/layout/CabecalhoPagina';
import Faixa from '@/components/layout/Faixa';
import { Info } from '@/components/ui/Icones';
import { lerAcademico } from '@/lib/conteudo';
import { Idioma, LOCALE, traduzir } from '@/lib/i18n';
import { textos } from '@/lib/textos';
import type { Disciplina } from '@/lib/tipos';

function Semestre({ idioma, numero, disciplinas }: { idioma: Idioma; numero: number; disciplinas: Disciplina[] }) {
  const t = textos[idioma].academico;
  const feitas = disciplinas.filter((d) => d.nota !== undefined);
  const horas = (lista: Disciplina[]) => lista.reduce((soma, d) => soma + d.horas, 0);
  const formatar = (n: number) => n.toLocaleString(LOCALE[idioma], { maximumFractionDigits: 1 });
  // média simples das disciplinas concluídas
  const media = feitas.length ? formatar(feitas.reduce((soma, d) => soma + (d.nota ?? 0), 0) / feitas.length) : '-';

  return (
    <section className="semestre">
      <h2>{t.semestre(numero)}</h2>
      <div className="tabela">
        <table>
          <thead>
            <tr><th scope="col">{t.nome}</th><th scope="col">{t.horas}</th><th scope="col">{t.modalidade}</th><th scope="col">{t.nota}</th></tr>
          </thead>
          <tbody>
            {disciplinas.map((d, i) => {
              const nome = traduzir(d.nome, idioma);
              const id = `ementa-${numero}-${i}`;
              return (
                <tr key={nome} className={d.nota === undefined ? 'pendente' : undefined}>
                  <th scope="row">
                    {nome}
                    {d.ementa && (
                      <span className="ementa">
                        <button type="button" aria-label={t.ementa(nome)} aria-describedby={id}><Info /></button>
                        <span role="tooltip" id={id}>{traduzir(d.ementa, idioma)}</span>
                      </span>
                    )}
                  </th>
                  <td>{d.horas}</td>
                  <td>{t[d.modalidade]}</td>
                  <td>{d.nota === undefined ? '-' : formatar(d.nota)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <dl>
        <div><dt>{t.horas}</dt><dd>{horas(feitas)}/{horas(disciplinas)}</dd></div>
        <div><dt>{t.media}</dt><dd>{media}{feitas.length > 0 && '/10'}</dd></div>
      </dl>
    </section>
  );
}

export default function Academico({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma].academico;
  const dados = lerAcademico();
  return (
    <>
      <CabecalhoPagina rotulo={t.rotulo} titulo={t.titulo}>
        {t.chamada}
      </CabecalhoPagina>
      <Faixa tema="light" indice={1}>
        <div className="wrap largo">
          {!dados ? (
            <p className="vazio">{t.vazio}</p>
          ) : (
            <div className="academico">
              {dados.rascunho && <p className="aviso"><span className="rascunho">{t.rascunho}</span></p>}
              <Progresso inicio={dados.inicio} fim={dados.fim} compilado={new Date().toISOString()} />
              <div className="semestres">
                {dados.semestres.map((s, i) => <Semestre key={i} idioma={idioma} numero={i + 1} disciplinas={s} />)}
              </div>
            </div>
          )}
        </div>
      </Faixa>
    </>
  );
}

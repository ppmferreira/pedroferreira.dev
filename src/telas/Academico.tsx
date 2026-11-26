import Progresso from '@/components/academico/Progresso';
import CabecalhoPagina from '@/components/layout/CabecalhoPagina';
import Faixa from '@/components/layout/Faixa';
import { Info } from '@/components/ui/Icones';
import { lerAcademico } from '@/lib/conteudo';
import { Idioma, LOCALE, traduzir } from '@/lib/i18n';
import { textos } from '@/lib/textos';
import type { Disciplina } from '@/lib/tipos';

type PropsSemestre = { idioma: Idioma; indice: number; titulo: string; periodo?: string; disciplinas: Disciplina[] };

function Semestre({ idioma, indice, titulo, periodo, disciplinas }: PropsSemestre) {
  const t = textos[idioma].academico;
  const horas = disciplinas.reduce((soma, d) => soma + d.horas, 0);

  return (
    <section className="semestre">
      <h2>{titulo}{periodo && <small>{periodo}</small>}</h2>
      <div className="tabela">
        <table>
          <thead>
            <tr><th scope="col">{t.nome}</th><th scope="col">{t.horas}</th><th scope="col">{t.situacao}</th></tr>
          </thead>
          <tbody>
            {disciplinas.map((d, i) => {
              const nome = traduzir(d.nome, idioma);
              const id = `ementa-${indice}-${i}`;
              const situacao = d.situacao ?? 'aprovado';
              return (
                <tr key={nome}>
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
                  <td><span className={`situacao ${situacao}`}>{t[situacao]}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <dl>
        <div><dt>{t.horas}</dt><dd>{horas.toLocaleString(LOCALE[idioma])}</dd></div>
        <div><dt>{t.disciplinas}</dt><dd>{disciplinas.length}</dd></div>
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
      <Faixa tema="gray" indice={1}>
        <div className="wrap largo">
          {!dados ? (
            <p className="vazio">{t.vazio}</p>
          ) : (
            <div className="academico">
              {dados.rascunho && <p className="aviso"><span className="rascunho">{t.rascunho}</span></p>}
              <Progresso inicio={dados.inicio} fim={dados.fim} compilado={new Date().toISOString()} />
              <div className="semestres">
                {dados.semestres.map((s, i) => (
                  <Semestre key={i} idioma={idioma} indice={i} titulo={s.periodo ? t.semestre(i + 1) : t.aproveitamentos} {...s} />
                ))}
              </div>
            </div>
          )}
        </div>
      </Faixa>
    </>
  );
}

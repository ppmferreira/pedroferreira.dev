import type { Metadata } from 'next';
import Link from 'next/link';
import Faixa from '@/components/layout/Faixa';
import FotoPerfil from '@/components/ui/FotoPerfil';
import { Email, GitHub, LinkedIn, Pasta } from '@/components/ui/Icones';
import { experiencia, ferramentas, formacao } from '@content/perfil';

export const metadata: Metadata = { title: { absolute: 'Início | Pedro Ferreira' } };

function Lateral({ numero, titulo, legenda }: { numero: string; titulo: string; legenda: string }) {
  return (
    <div className="side">
      <p className="num">{numero}</p>
      <h2>{titulo}</h2>
      <p>{legenda}</p>
    </div>
  );
}

export default function Inicio() {
  return (
    <>
      <Faixa tema="dark" indice={0} destaque>
        <div className="wrap">
          <section className="intro">
            <div>
              <FotoPerfil />
              <ul className="index">
                <li><a href="#ferramentas"><span className="n">01</span><i />Ferramentas</a></li>
                <li><a href="#experiencia"><span className="n">02</span><i />Experiência</a></li>
                <li><a href="#formacao"><span className="n">03</span><i />Formação</a></li>
              </ul>
            </div>

            <div>
              <p className="badge"><i />Aberto a novas oportunidades</p>
              <h1>Pedro Ferreira</h1>
              <p className="role"><b>Farmacêutico</b><i>/</i>Recife, PE</p>

              <div className="about">
                <p>Sou farmacêutico formado pela <strong>UFRN</strong> e trabalho com <strong>dados, BI e IA aplicada</strong>. Uso análise de dados e inteligência de mercado para ajudar a indústria farmacêutica e a saúde a decidir melhor.</p>
                <p>Hoje atuo em <strong>Assuntos Regulatórios e Garantia da Qualidade</strong> na Plantus, indústria de óleos, extratos e saneantes. Uso Python e IA para organizar informação sanitária e mostrar o que está pendente, o que está conforme e o que dá para melhorar.</p>
                <p>Antes, liderei a área comercial da <strong>Cápsula Júnior</strong> e da <strong>RN Júnior</strong>: criei o processo comercial do zero, com projetos fechados triplicados, e passei de <strong>15 parcerias</strong> com cerca de <strong>20% de crescimento</strong> no faturamento anual. Em paralelo, sempre construí software, de um estudo de caso em <strong>saúde digital</strong> a ferramentas de automação com IA.</p>
              </div>

              <div className="actions">
                <Link className="btn primary" href="/projetos/"><Pasta />Ver projetos</Link>
                <Link className="btn" href="/contato/"><Email />Entrar em contato</Link>
                <a className="icon" href="https://www.linkedin.com/in/ppmferreira/" target="_blank" rel="noopener" aria-label="LinkedIn"><LinkedIn /></a>
                <a className="icon" href="https://github.com/ppmferreira" target="_blank" rel="noopener" aria-label="GitHub"><GitHub /></a>
              </div>
            </div>
          </section>
        </div>
      </Faixa>

      <Faixa tema="light" indice={1}>
        <div className="wrap">
          <section className="sec" id="ferramentas">
            <Lateral numero="01" titulo="Ferramentas" legenda="O que uso no dia a dia" />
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
          <section className="sec" id="experiencia">
            <Lateral numero="02" titulo="Experiência" legenda={`${experiencia.length} funções desde 2022`} />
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
          <section className="sec" id="formacao">
            <Lateral numero="03" titulo="Formação" legenda="Ensino superior" />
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

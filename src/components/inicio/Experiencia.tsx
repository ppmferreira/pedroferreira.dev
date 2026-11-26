import Link from 'next/link';
import { Calendario, Local } from '../ui/Icones';
import type { Perfil } from '@/lib/tipos';

const VISIVEIS = 3;

const Topicos = ({ itens }: { itens: string[] }) => (
  <ul className="topicos">{itens.map((x) => <li key={x}>{x}</li>)}</ul>
);

type Props = { itens: Perfil['experiencia']; mostrarMais: string; projetos: { href: string; texto: string } };

export default function Experiencia({ itens, mostrarMais, projetos }: Props) {
  return (
    <ol className="tl">
      {itens.map((e, i) => (
        <li className={i === 0 ? 'now' : undefined} key={e.cargo + e.periodo}>
          <h3>{e.cargo}</h3>
          <p className="org">
            {e.link ? <a href={e.link} target="_blank" rel="noopener"><b>{e.empresa}</b> ↗</a> : <b>{e.empresa}</b>}
            {e.regime && <> · {e.regime}</>}
          </p>
          {e.sobreEmpresa && <p className="sobre-empresa">{e.sobreEmpresa}</p>}
          <p className="quando">
            <span><Calendario /><time>{e.periodo}</time></span>
            {e.local && <span><Local />{e.local}</span>}
          </p>
          <p>{e.descricao}</p>
          {e.itens && <Topicos itens={e.itens.slice(0, VISIVEIS)} />}
          {e.itens && e.itens.length > VISIVEIS && (
            <details className="mais">
              <summary>{mostrarMais}</summary>
              <Topicos itens={e.itens.slice(VISIVEIS)} />
            </details>
          )}
          {e.tags && <ul className="marcas">{e.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
          {e.verProjetos && <Link className="btn" href={projetos.href}>{projetos.texto} →</Link>}
        </li>
      ))}
    </ol>
  );
}

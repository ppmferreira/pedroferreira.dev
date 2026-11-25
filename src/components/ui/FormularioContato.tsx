'use client';

import { useIdioma } from '../layout/ProvedorIdioma';

/** O site é estático: em vez de um servidor, o formulário abre o e-mail de quem visita já preenchido. */
export default function FormularioContato({ email }: { email: string }) {
  const { t } = useIdioma();
  const c = t.contato;

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const dados = new FormData(e.currentTarget);
    const campo = (nome: string) => String(dados.get(nome) ?? '').trim();
    const corpo = `${campo('mensagem')}\n\n${c.assinatura}: ${campo('nome')} <${campo('email')}>`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(campo('assunto'))}&body=${encodeURIComponent(corpo)}`;
  }

  return (
    <form className="formulario" aria-label={c.formulario} onSubmit={enviar}>
      <label><span>{c.nome}</span><input name="nome" required autoComplete="name" placeholder={c.exemploNome} /></label>
      <label><span>{c.email}</span><input name="email" type="email" required autoComplete="email" placeholder={c.exemploEmail} /></label>
      <label className="inteiro"><span>{c.assunto}</span><input name="assunto" required placeholder={c.exemploAssunto} /></label>
      <label className="inteiro"><span>{c.mensagem}</span><textarea name="mensagem" required rows={6} placeholder={c.exemploMensagem} /></label>
      <button className="btn primary inteiro" type="submit">{c.mandar}</button>
      <p className="inteiro">{c.avisoEnvio}</p>
    </form>
  );
}

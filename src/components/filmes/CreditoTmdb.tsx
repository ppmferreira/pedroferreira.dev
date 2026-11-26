/** Crédito exigido pelos termos da API do TMDB; o texto em inglês é o dos termos. */
export default function CreditoTmdb({ texto }: { texto: string }) {
  return (
    <aside className="credito-tmdb">
      <a href="https://www.themoviedb.org/" target="_blank" rel="noopener">
        <img src="https://www.themoviedb.org/assets/v4/logos/v2/blue_short-8e7b30f73a4020692ccca9c88bafe5dcb6f8a62a4c6bc55cd9ba82bb2cd95f6c.svg" alt="TMDB" loading="lazy" />
      </a>
      <p>
        {texto} <span lang="en">This website uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise approved by TMDB.</span>
      </p>
    </aside>
  );
}

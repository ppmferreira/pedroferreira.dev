const traco = {
  viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2,
  strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true,
};
const cheio = { viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true };

export const GitHub = () => (
  <svg {...cheio}><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
);
export const LinkedIn = () => (
  <svg {...cheio}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" /></svg>
);
export const Email = () => (
  <svg {...traco}><rect x="3" y="5" width="18" height="14" rx="1" /><path d="m3 7 9 6 9-6" /></svg>
);
export const Pasta = () => (
  <svg {...traco}><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>
);
export const Arquivo = () => (
  <svg {...traco}><path d="M6 3h8l5 5v13H6z" /><path d="M14 3v5h5" /></svg>
);
export const Fechar = () => (
  <svg {...traco}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const Calendario = () => (
  <svg {...traco}><rect x="3" y="5" width="18" height="16" rx="1" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
);
export const Local = () => (
  <svg {...traco}><path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
);
export const Baixar = () => (
  <svg {...traco}><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></svg>
);
export const Info = () => (
  <svg {...traco}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg>
);
export const Play = () => (
  <svg {...cheio}><path d="M8 5.5v13l11-6.5z" /></svg>
);
export const YouTube = () => (
  <svg {...traco}><rect x="2.5" y="5" width="19" height="14" rx="4" /><path d="m10 9 5 3-5 3z" /></svg>
);
export const Limpar = () => (
  <svg {...traco}><path d="M20 12a8 8 0 1 1-2.4-5.7" /><path d="M20 4v4h-4" /></svg>
);
export const Voltar = () => (
  <svg {...traco}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
);
export const Seta = () => (
  <svg {...traco}><path d="m6 9 6 6 6-6" /></svg>
);
export const Marca = () => (
  <svg {...traco} className="marca"><path d="M5 12.5 10 17l9-10" /></svg>
);
// bandeiras simplificadas, para aparecerem recortadas em círculo (o Windows não desenha as em emoji)
export const BandeiraEUA = () => (
  <svg className="bandeira" viewBox="0 0 20 20" aria-hidden="true"><path fill="#fff" d="M0 0h20v20H0z" /><path stroke="#b22234" strokeWidth="2.3" d="M0 1.5h20M0 6h20M0 10.5h20M0 15h20M0 19.5h20" /><path fill="#3c3b6e" d="M0 0h11v10H0z" /></svg>
);
export const BandeiraBrasil = () => (
  <svg className="bandeira" viewBox="0 0 20 20" aria-hidden="true"><path fill="#009c3b" d="M0 0h20v20H0z" /><path fill="#ffdf00" d="m10 3 8 7-8 7-8-7z" /><circle fill="#002776" cx="10" cy="10" r="3.6" /></svg>
);

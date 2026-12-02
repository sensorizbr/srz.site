// Consentimento de cookies (LGPD). A escolha fica só no navegador da pessoa (localStorage).
// Sem aceite, o Google Analytics não grava cookies (Consent Mode v2) e o Clarity não carrega.
import { SITE } from '@/lib/site';

export const CHAVE_COOKIES = 'srz-cookies';
export const EVENTO_PREFERENCIAS = 'srz:preferencias-cookies';
export type Escolha = 'aceito' | 'recusado';

export function lerEscolha(): Escolha | null {
  try {
    const v = localStorage.getItem(CHAVE_COOKIES);
    return v === 'aceito' || v === 'recusado' ? v : null;
  } catch {
    return null;
  }
}

function carregarClarity(id: string) {
  const w = window as unknown as Record<string, unknown>;
  if (typeof w.clarity === 'function') return;
  const fila: unknown[][] = [];
  const clarity = (...args: unknown[]) => { fila.push(args); };
  (clarity as unknown as { q: unknown[][] }).q = fila;
  w.clarity = clarity;
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = `https://www.clarity.ms/tag/${encodeURIComponent(id)}`;
  document.head.appendChild(tag);
}

export function aplicarEscolha(escolha: Escolha) {
  const aceito = escolha === 'aceito';
  window.gtag?.('consent', 'update', { analytics_storage: aceito ? 'granted' : 'denied' });
  if (SITE.clarityId) {
    if (aceito) carregarClarity(SITE.clarityId);
    (window as unknown as { clarity?: (...a: unknown[]) => void }).clarity?.('consent', aceito);
  }
}

export function gravarEscolha(escolha: Escolha) {
  try { localStorage.setItem(CHAVE_COOKIES, escolha); } catch { /* sem armazenamento: vale só nesta página */ }
  aplicarEscolha(escolha);
}

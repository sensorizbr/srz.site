// Eventos do Google Analytics 4. Nunca enviar nome, e-mail, telefone ou empresa nos parâmetros.
type Params = Record<string, string | number | boolean>;

declare global {
  interface Window { gtag?: (...args: unknown[]) => void }
}

export function registrarEvento(nome: string, params: Params = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', nome, params);
}

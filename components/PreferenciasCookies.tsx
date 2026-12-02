'use client';
// Link do rodapé que reabre o aviso de cookies, para a pessoa mudar a escolha quando quiser.
import { EVENTO_PREFERENCIAS } from '@/lib/consentimento';

export default function PreferenciasCookies() {
  return (
    <button type="button" className="rodape__link" onClick={() => window.dispatchEvent(new Event(EVENTO_PREFERENCIAS))}>
      Preferências de cookies
    </button>
  );
}

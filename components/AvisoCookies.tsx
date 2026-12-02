'use client';
// Aviso de cookies. Aceitar e Recusar têm o mesmo peso visual. Não bloqueia a navegação.
// Reabre pelo link "Preferências de cookies" do rodapé (evento EVENTO_PREFERENCIAS).
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { EVENTO_PREFERENCIAS, aplicarEscolha, gravarEscolha, lerEscolha } from '@/lib/consentimento';

export default function AvisoCookies() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const salva = lerEscolha();
    if (salva) aplicarEscolha(salva); else setVisivel(true);
    const reabrir = () => setVisivel(true);
    window.addEventListener(EVENTO_PREFERENCIAS, reabrir);
    return () => window.removeEventListener(EVENTO_PREFERENCIAS, reabrir);
  }, []);

  if (!visivel) return null;
  const escolher = (e: 'aceito' | 'recusado') => { gravarEscolha(e); setVisivel(false); };

  return (
    <section className="cookies" role="region" aria-label="Aviso de cookies" data-local="cookies">
      <p className="cookies__texto">
        Usamos cookies para medir como o site é usado e melhorar o conteúdo. Você pode recusar. Saiba mais na{' '}
        <Link href="/politicas/privacidade">política de privacidade</Link>.
      </p>
      <div className="cookies__acoes">
        <button type="button" className="botao botao--secundario" onClick={() => escolher('recusado')}>Recusar</button>
        <button type="button" className="botao botao--secundario" onClick={() => escolher('aceito')}>Aceitar</button>
      </div>
    </section>
  );
}

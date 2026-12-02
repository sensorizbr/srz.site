'use client';
// Medição de navegação para o Google Analytics: cliques em links e botões (com o local da página)
// e marcos de rolagem (25, 50, 75 e 100%) em cada página. Um só ouvinte para o site inteiro.
// Nunca envia texto digitado, e-mail, telefone ou parâmetros de URL.
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { registrarEvento } from '@/lib/analytics';

const MARCOS = [25, 50, 75, 100];

function localDoClique(el: Element): string {
  const marcado = el.closest('[data-local]')?.getAttribute('data-local');
  if (marcado) return marcado;
  if (el.closest('.zap')) return 'whatsapp';
  if (el.closest('.topo')) return 'cabecalho';
  if (el.closest('.rodape')) return 'rodape';
  if (el.closest('.cookies')) return 'cookies';
  return 'conteudo';
}

function destinoDoLink(a: HTMLAnchorElement): string {
  if (a.protocol === 'mailto:') return 'mailto';
  if (a.protocol === 'tel:') return 'tel';
  if (a.hostname === 'wa.me') return 'whatsapp';
  if (a.hostname !== window.location.hostname) return a.hostname;
  return a.pathname + a.hash;
}

export default function Medicao() {
  const caminho = usePathname();

  // Cliques em links e botões.
  useEffect(() => {
    const aoClicar = (e: MouseEvent) => {
      const alvo = (e.target as Element | null)?.closest('a[href], button');
      if (!alvo) return;
      const texto = (alvo.getAttribute('aria-label') || alvo.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80);
      const eLink = alvo instanceof HTMLAnchorElement;
      registrarEvento('clique_site', {
        texto,
        tipo: eLink ? 'link' : 'botao',
        destino: eLink ? destinoDoLink(alvo) : '',
        local: localDoClique(alvo),
        pagina: window.location.pathname,
      });
    };
    document.addEventListener('click', aoClicar, { capture: true });
    return () => document.removeEventListener('click', aoClicar, { capture: true });
  }, []);

  // Marcos de rolagem, uma vez por página aberta.
  useEffect(() => {
    const enviados = new Set<number>();
    let pendente = false;
    const medir = () => {
      pendente = false;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) return;
      const pct = Math.min(100, Math.round((window.scrollY / total) * 100));
      for (const m of MARCOS) {
        if (pct >= m && !enviados.has(m)) {
          enviados.add(m);
          registrarEvento('marco_rolagem', { percentual: m, pagina: window.location.pathname });
        }
      }
    };
    const aoRolar = () => { if (!pendente) { pendente = true; requestAnimationFrame(medir); } };
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, [caminho]);

  return null;
}

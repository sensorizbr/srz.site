'use client';
// Registra a leitura de um artigo com tema e setores, para ver quais conteúdos são mais lidos.
import { useEffect } from 'react';
import { registrarEvento } from '@/lib/analytics';

type Props = { slug: string; titulo: string; tema: string; setores: string[] };

export default function ArtigoMedicao({ slug, titulo, tema, setores }: Props) {
  useEffect(() => {
    registrarEvento('ver_artigo', { slug, titulo: titulo.slice(0, 100), tema, setores: setores.join(',') });
  }, [slug, titulo, tema, setores]);
  return null;
}

import { notFound } from 'next/navigation';
import PaginaProduto from '@/components/paginas/PaginaProduto';
import { PRODUTOS, produtoPorSlug } from '@/lib/produtos';
import { metadados } from '@/lib/seo';
import { SEO_PAGINAS } from '@/lib/seo-paginas';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PRODUTOS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props) {
  const p = produtoPorSlug((await params).slug)!;
  const seo = SEO_PAGINAS[p.slug];
  const dados = metadados({ ...(seo ?? { titulo: p.nome, descricao: p.resumo }), caminho: `/produtos/${p.slug}` });
  // O título com "Sensoriz CORE" já traz a marca: não repete o "| Sensoriz".
  return seo ? { ...dados, title: { absolute: seo.titulo } } : dados;
}

export default async function Pagina({ params }: Props) {
  const p = produtoPorSlug((await params).slug);
  if (!p) notFound();
  return <PaginaProduto s={p} />;
}

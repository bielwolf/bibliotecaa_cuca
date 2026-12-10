import { createFileRoute, Link } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { ChevronRight } from 'lucide-react';
import { z } from 'zod';
import { LibraryShell, SearchBar } from '@/components/library/shell';
import { CatalogBrowser } from '@/components/library/catalog-browser';
import { catalogTitle } from '@/components/library/catalog-filters';
import { Button } from '@/components/ui/button';
import { livrosQuery } from '@/services/api';

export const Route = createFileRoute('/acervo')({
  validateSearch: z.object({ titulo: z.string().optional(), autor: z.string().optional(), categoria: z.string().optional() }),
  head: () => ({ meta: [
    { title: 'Acervo — Biblioteca Cuca' }, { name: 'description', content: 'Pesquise o acervo da Biblioteca Cuca por título, autor e categoria.' },
    { property: 'og:title', content: 'Acervo — Biblioteca Cuca' }, { property: 'og:description', content: 'Encontre sua próxima leitura no acervo da Biblioteca Cuca.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }), component: Acervo,
});

function Acervo() {
  const search = Route.useSearch();
  const filters = { ...(search.titulo ? { titulo: search.titulo } : {}), ...(search.autor ? { autor: search.autor } : {}), ...(search.categoria ? { categoria: search.categoria } : {}) };
  const query = useQuery(livrosQuery(filters));
  return <LibraryShell>
    <SearchBar key={search.titulo ?? ''} initialTitle={search.titulo ?? ''} />
    <div className="catalog-page">
      <div className="detail-actions"><Button variant="bookBack" asChild><Link to="/">Voltar <ChevronRight /></Link></Button></div>
      <CatalogBrowser key={JSON.stringify(filters)} title={catalogTitle(filters)} books={query.data ?? []} pending={query.isPending} error={query.isError} onRetry={() => { void query.refetch(); }} />
    </div>
  </LibraryShell>;
}

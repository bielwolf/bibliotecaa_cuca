import { createFileRoute, Link } from '@tanstack/react-router';
import { ChevronRight } from 'lucide-react';
import { LibraryShell, SearchBar } from '@/components/library/shell';
import { FavoritesBrowser } from '@/components/library/favorites-browser';
import { Button } from '@/components/ui/button';

export const Route = createFileRoute('/favoritos')({
  head: () => ({ meta: [
    { title: 'Meus favoritos — Biblioteca Cuca' },
    { name: 'description', content: 'Consulte e organize seus livros favoritos da Biblioteca Cuca, salvos neste navegador.' },
    { property: 'og:title', content: 'Meus favoritos — Biblioteca Cuca' },
    { property: 'og:description', content: 'Suas leituras favoritas do acervo da Biblioteca Cuca em um só lugar.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Favoritos,
});

function Favoritos() {
  return <LibraryShell><SearchBar /><div className="favorites-page"><div className="detail-actions"><Button variant="bookBack" asChild><Link to="/acervo">Voltar <ChevronRight /></Link></Button></div><FavoritesBrowser /></div></LibraryShell>;
}
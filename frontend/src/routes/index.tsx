import { createFileRoute } from '@tanstack/react-router';
import { LibraryShell, SearchBar } from '@/components/library/shell';
import { BookSection, Events } from '@/components/library/catalog';
import heroAsset from '@/assets/biblioteca-cuca.asset.json';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Biblioteca Cuca — Acervo e eventos' },
    { name: 'description', content: 'Explore os livros e os eventos da Biblioteca Cuca de Fortaleza.' },
    { property: 'og:title', content: 'Biblioteca Cuca — Acervo e eventos' },
    { property: 'og:description', content: 'Livros novos, leituras recomendadas e encontros na Biblioteca Cuca.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});
function Index() {
  return <LibraryShell><SearchBar /><h1 className="sr-only">Biblioteca Cuca 2026</h1><div className="library-hero"><img src={heroAsset.url} alt="Biblioteca Cuca 2026 — livros para descobrir" /></div><Events /><BookSection title="Livros novos" /><BookSection title="Livros recomendados" /></LibraryShell>;
}

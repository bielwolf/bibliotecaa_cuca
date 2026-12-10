import { createFileRoute, Link } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { ChevronRight } from 'lucide-react';
import { LibraryShell, SearchBar } from '@/components/library/shell';
import { BookDetail, BookDetailState } from '@/components/library/book-detail';
import { ApiError, livroQuery } from '@/services/api';
import { Button } from '@/components/ui/button';
export const Route = createFileRoute('/livros/$id')({
  head: () => ({ meta: [
    { title: 'Detalhes do livro — Biblioteca Cuca' }, { name: 'description', content: 'Consulte os dados e a disponibilidade de um livro na Biblioteca Cuca.' },
    { property: 'og:title', content: 'Detalhes do livro — Biblioteca Cuca' }, { property: 'og:description', content: 'Informações, autor e disponibilidade no acervo da Biblioteca Cuca.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }), component: Livro,
});
function Livro() {
  const { id } = Route.useParams();
  const query = useQuery(livroQuery(id));
  const book = query.data;
  return <LibraryShell><SearchBar /><div className="detail-page"><div className="detail-actions"><Button variant="bookBack" asChild><Link to="/acervo">Voltar <ChevronRight /></Link></Button></div>
    {!book ? <BookDetailState pending={query.isPending} notFound={query.error instanceof ApiError && query.error.status === 404} onRetry={() => { void query.refetch(); }} /> : <BookDetail key={book.id} book={book} />}
  </div></LibraryShell>;
}

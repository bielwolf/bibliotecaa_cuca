import { useQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import { BookOpen, ChevronLeft, ChevronRight, RefreshCw, Unplug } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { BookCover } from '@/components/library/book-cover';
import { livrosQuery, type LivroFilters, type LivroResponse } from '@/services/api';
import eventAsset from '@/assets/clube-do-livro.asset.json';

export function BookCard({ book }: { book: LivroResponse }) {
  return <Link to="/livros/$id" params={{ id: String(book.id) }} className="book-card" aria-label={`Ver ${book.titulo}`}>
    <BookCover className="book-cover" title={book.titulo} author={book.autor} isbn={book.isbn} />
    <span className="book-title">{book.titulo}</span><span className="book-author">{book.autor}</span>
  </Link>;
}
function Dots({ page, count, onChange }: { page: number; count: number; onChange: (page: number) => void }) {
  return <div className="carousel-dots">{Array.from({ length: count }, (_, i) => <Button key={i} variant="ghost" className={`carousel-dot ${i === page ? 'is-active' : ''}`} aria-label={`Página ${i + 1}`} aria-pressed={i === page} onClick={() => onChange(i)} />)}</div>;
}
export function Events() {
  const [page, setPage] = useState(0);
  const [all, setAll] = useState(false);
  return <section className="library-section events-section" aria-labelledby="events-title">
    <div className="section-heading"><h2 id="events-title">Eventos recentes</h2><Button variant="libraryLink" onClick={() => setAll(!all)}>{all ? '− Ver menos' : '+ Ver todos'}</Button></div>
    <div className={`carousel-frame ${all ? 'show-all' : ''}`}>
      {!all && <Button variant="carousel" size="icon" className="carousel-prev" aria-label="Eventos anteriores" onClick={() => setPage((page + 2) % 3)}><ChevronLeft /></Button>}
      <div className="events-grid">{Array.from({ length: all ? 6 : 3 }, (_, i) => <img className="event-card" key={`${page}-${i}`} src={eventAsset.url} alt="Clube do Livro — evento especial" />)}</div>
      {!all && <Button variant="carousel" size="icon" className="carousel-next" aria-label="Próximos eventos" onClick={() => setPage((page + 1) % 3)}><ChevronRight /></Button>}
    </div>
    {!all && <Dots page={page} count={3} onChange={setPage} />}
  </section>;
}
export function CatalogState({ pending, error, onRetry }: { pending: boolean; error: boolean; onRetry: () => void }) {
  return <div className="catalog-state" role={error ? 'alert' : 'status'}>
    {pending ? <><div className="loading-books"><span /><span /><span /></div><p>Carregando livros…</p></> : error ? <><Unplug /><p>Não foi possível conectar ao acervo.</p><small>Verifique se a API está disponível e tente novamente.</small><Button variant="libraryLink" onClick={onRetry}><RefreshCw /> Tentar novamente</Button></> : <><BookOpen /><p>Nenhum livro encontrado.</p><small>Tente buscar por outro título, autor ou categoria.</small></>}
  </div>;
}
export function BookSection({ title, filters = {}, full = false }: { title: string; filters?: LivroFilters; full?: boolean }) {
  const query = useQuery(livrosQuery(filters));
  const [page, setPage] = useState(0);
  const [perPage, setPerPage] = useState(6);
  const [direction, setDirection] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const swipeResetTimeout = useRef<number | null>(null);
  const lastSwipeAt = useRef(0);
  useEffect(() => {
    const media = window.matchMedia('(max-width: 700px)');
    const update = () => {
      setPerPage(media.matches ? 2 : 6);
      setPage(0);
    };
    update();
    media.addEventListener('change', update);
    return () => {
      media.removeEventListener('change', update);
      if (swipeResetTimeout.current !== null) window.clearTimeout(swipeResetTimeout.current);
    };
  }, []);
  const books = query.data ?? [];
  const pageCount = Math.max(1, Math.ceil(books.length / perPage));
  const current = Math.min(page, pageCount - 1);
  const goToPage = (nextPage: number) => {
    const next = Math.max(0, Math.min(nextPage, pageCount - 1));
    setDirection(next >= current ? 1 : -1);
    setPage(next);
  };
  return <section className="library-section book-section">
    <div className="section-heading"><h2>{title}</h2>{!full && <Button variant="libraryLink" asChild><Link to="/acervo">+ Ver todos</Link></Button>}{full && query.isSuccess && <span className="result-count">{books.length} {books.length === 1 ? 'livro' : 'livros'}</span>}</div>
    {!books.length ? <CatalogState pending={query.isPending} error={query.isError} onRetry={() => { void query.refetch(); }} /> : <>
      <div className={`carousel-frame ${full ? 'show-all' : ''}`}>
        {!full && <Button variant="carousel" size="icon" className="carousel-prev" aria-label={`${title}: anteriores`} disabled={current === 0} onClick={() => goToPage(current - 1)}><ChevronLeft /></Button>}
        {full ? <div className="catalog-grid">{books.map(book => <BookCard key={book.id} book={book} />)}</div> : <div
          className="books-carousel"
          role="region"
          aria-roledescription="carrossel"
          aria-label={title}
          aria-live="polite"
          onTouchStart={event => {
            touchStartX.current = event.changedTouches[0]?.clientX ?? null;
          }}
          onTouchEnd={event => {
            const start = touchStartX.current;
            const end = event.changedTouches[0]?.clientX;
            touchStartX.current = null;
            if (start !== null && end !== undefined && Math.abs(end - start) > 40) {
              lastSwipeAt.current = Date.now();
              if (swipeResetTimeout.current !== null) window.clearTimeout(swipeResetTimeout.current);
              swipeResetTimeout.current = window.setTimeout(() => { lastSwipeAt.current = 0; }, 500);
              goToPage(current + (end < start ? 1 : -1));
            }
          }}
          onClickCapture={event => {
            if (Date.now() - lastSwipeAt.current < 500) {
              event.preventDefault();
              event.stopPropagation();
              lastSwipeAt.current = 0;
              if (swipeResetTimeout.current !== null) window.clearTimeout(swipeResetTimeout.current);
            }
          }}
        >
          <div className="books-carousel-page" key={current} data-direction={direction}>
            <div className="books-grid">{books.slice(current * perPage, (current + 1) * perPage).map(book => <BookCard key={book.id} book={book} />)}</div>
          </div>
        </div>}
        {!full && <Button variant="carousel" size="icon" className="carousel-next" aria-label={`${title}: próximos`} disabled={current === pageCount - 1} onClick={() => goToPage(current + 1)}><ChevronRight /></Button>}
      </div>
      {!full && <Dots page={current} count={pageCount} onChange={goToPage} />}
    </>}
  </section>;
}

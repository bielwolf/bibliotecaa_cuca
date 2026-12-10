import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import { ChevronRight, Heart, LayoutGrid, List, Printer, RefreshCw, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { BookCover } from '@/components/library/book-cover';
import { livrosQuery } from '@/services/api';
import { useFavorites } from '@/services/favorites';

export function FavoritesBrowser() {
  const favorites = useFavorites();
  const query = useQuery({ ...livrosQuery(), enabled: favorites.ready && favorites.ids.length > 0 });
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [shareText, setShareText] = useState('');
  const [notice, setNotice] = useState('');
  const booksById = new Map(query.data?.map(book => [book.id, book]));
  const missingCount = query.isSuccess ? favorites.ids.filter(id => !booksById.has(id)).length : 0;

  async function share() {
    const text = ['Meus favoritos — Biblioteca Cuca', ...favorites.ids.map((id, index) => {
      const book = booksById.get(id);
      return `${index + 1}. ${book ? `${book.titulo} — ${book.autor || 'Autor não informado'}` : `Livro de registro ${id}`}\n${new URL(`/livros/${id}`, window.location.origin).href}`;
    })].join('\n\n');
    try {
      if (navigator.share) { await navigator.share({ title: 'Meus favoritos — Biblioteca Cuca', text }); return; }
      if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); setNotice('Lista de favoritos copiada.'); return; }
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return;
    }
    setShareText(text);
  }

  return <section aria-labelledby="favorites-title">
    <div className="favorites-heading">
      <h1 id="favorites-title">Meus favoritos</h1>
      <div className="favorites-toolbar">
        <p className="favorites-count" aria-live="polite">{favorites.ready ? `${favorites.ids.length} ${favorites.ids.length === 1 ? 'registro' : 'registros'}` : 'Carregando favoritos…'}</p>
        <div className="favorites-tools">
          <Button variant="libraryTool" disabled={!favorites.ids.length} onClick={() => { void share(); }}>Compartilhar <Share2 /></Button>
          <Button variant="libraryTool" disabled={!favorites.ids.length} onClick={() => window.print()}>Imprimir <Printer /></Button>
          <div className="favorites-view" role="group" aria-label="Visualização dos favoritos">
            <Button variant="libraryView" size="icon" title="Grade" aria-label="Visualizar em grade" aria-pressed={view === 'grid'} onClick={() => setView('grid')}><LayoutGrid /></Button>
            <Button variant="libraryView" size="icon" title="Lista" aria-label="Visualizar em lista" aria-pressed={view === 'list'} onClick={() => setView('list')}><List /></Button>
          </div>
        </div>
      </div>
    </div>
    {favorites.error && <p className="favorite-error" role="alert">{favorites.error}</p>}
    {notice && <p className="favorites-notice" role="status">{notice}</p>}
    {!favorites.ready ? <div className="catalog-state" role="status"><div className="loading-books"><span /><span /><span /></div><p>Carregando favoritos…</p></div> : !favorites.ids.length ? <div className="catalog-state favorites-empty"><Heart /><h2>Sua próxima leitura pode começar aqui.</h2><p>Você ainda não tem livros favoritos.</p><Button variant="libraryLink" asChild><Link to="/acervo">Explorar o Acervo <ChevronRight /></Link></Button></div> : <>
      {query.isPending && <p className="favorites-notice" role="status">Atualizando os dados dos livros…</p>}
      {query.isError && <div className="favorites-notice" role="alert"><span>Não foi possível conectar ao acervo. Seus favoritos continuam salvos neste navegador.</span><Button variant="libraryLink" onClick={() => { void query.refetch(); }}><RefreshCw /> Tentar novamente</Button></div>}
      {missingCount > 0 && <p className="favorites-notice" role="status">{missingCount === 1 ? 'Um livro salvo não está disponível' : `${missingCount} livros salvos não estão disponíveis`} no acervo atual.</p>}
      <div className={view === 'grid' ? 'favorites-grid' : 'favorites-list'}>
        {favorites.ids.map((id, index) => {
          const book = booksById.get(id);
          const title = book?.titulo ?? `Livro de registro ${id}`;
          return <article className="favorite-card" key={id}>
            <Link to="/livros/$id" params={{ id: String(id) }} className="favorite-card-link" aria-label={`Ver ${title}`}>
              <span className="favorite-number">{index + 1}.</span>
              <BookCover className="favorite-cover" title={title} author={book?.autor || 'Autor não informado'} isbn={book?.isbn} />
              <div className="favorite-info"><strong>{title}</strong><span>{book ? book.autor || 'Autor não informado' : query.isPending ? 'Carregando dados…' : query.isError ? 'Dados indisponíveis' : 'Não disponível no acervo'}</span></div>
            </Link>
            <Button variant="favoriteRemove" size="icon" className="favorite-remove" title={`Remover ${title} dos favoritos`} aria-label={`Remover ${title} dos favoritos`} aria-pressed={true} onClick={() => favorites.toggle(id)}><Heart fill="currentColor" /></Button>
          </article>;
        })}
      </div>
    </>}
    <Dialog open={!!shareText} onOpenChange={open => { if (!open) setShareText(''); }}><DialogContent><DialogTitle>Compartilhar favoritos</DialogTitle><DialogDescription>Copie a lista para compartilhar suas leituras.</DialogDescription><textarea className="share-text" aria-label="Lista de favoritos para compartilhar" readOnly value={shareText} onFocus={event => event.target.select()} /></DialogContent></Dialog>
  </section>;
}
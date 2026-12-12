import { Link } from '@tanstack/react-router';
import { BookOpen, ChevronRight, Heart, RefreshCw, Unplug } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BookCover } from '@/components/library/book-cover';
import type { ExemplarSituacao, LivroDetalheResponse } from '@/services/api';
import { useFavorites } from '@/services/favorites';

const situacaoExemplar: Record<ExemplarSituacao, string> = {
  DISPONIVEL: 'Disponível',
  EMPRESTADO: 'Emprestado',
  INDISPONIVEL: 'Indisponível',
};

export function BookDetailState({ pending, notFound, onRetry }: { pending: boolean; notFound: boolean; onRetry: () => void }) {
  return <div className="catalog-state detail-state" role={pending ? 'status' : 'alert'}>
    {pending ? <><div className="loading-books"><span /><span /><span /></div><p>Carregando livro…</p></> : notFound ? <><BookOpen /><h1>Livro não encontrado.</h1><p>Este livro não está disponível no acervo.</p><Button variant="libraryLink" asChild><Link to="/acervo">Consultar acervo <ChevronRight /></Link></Button></> : <><Unplug /><h1>Não foi possível conectar ao acervo.</h1><p>Verifique se a API local está disponível e tente novamente.</p><Button variant="libraryLink" onClick={onRetry}><RefreshCw /> Tentar novamente</Button></>}
  </div>;
}

export function BookDetail({ book }: { book: LivroDetalheResponse }) {
  const favorites = useFavorites();
  const isFavorite = favorites.ids.includes(book.id);
  const category = book.categoria?.trim();
  return <>
    <article className="book-record" aria-labelledby="book-title">
      <div className="book-jacket-column">
        <BookCover className="book-jacket" title={book.titulo} author={book.autor || 'Autor não informado'} isbn={book.isbn} />
        <Button variant="favorite" className="favorite-book" aria-pressed={isFavorite} disabled={!favorites.ready} onClick={() => favorites.toggle(book.id)}><span className="favorite-icon"><Heart aria-hidden="true" fill={isFavorite ? 'currentColor' : 'none'} /></span>{isFavorite ? 'Desfavoritar' : 'Favoritar'}</Button>
        {favorites.error && <p className="favorite-error" role="alert">{favorites.error}</p>}
      </div>
      <div className="book-record-content">
        <h1 id="book-title">{book.titulo}</h1>
        <p className="book-byline">Autoria de {book.autor || 'autor não informado'}</p>
        <dl className="book-metadata">
          <div><dt>Idioma</dt><dd>{book.idioma || 'Não informado'}</dd></div>
          <div><dt>Número de chamada</dt><dd>{book.numero_chamada || 'Não informado'}</dd></div>
          <div><dt>Descrição física</dt><dd>{book.descricao_fisica || 'Não informada'}</dd></div>
        </dl>
        <p className="book-isbn"><strong>ISBN</strong> {book.isbn || 'Não informado'}</p>
        <section className="book-summary" aria-labelledby="summary-title"><h2 id="summary-title">Resumo</h2><p className={book.resumo ? undefined : 'missing-book-data'}>{book.resumo || 'Resumo não informado.'}</p></section>
        <section className="book-subjects" aria-labelledby="subjects-title"><h2 id="subjects-title">Assuntos</h2>{category ? <div className="subject-list"><Button variant="subject" asChild><Link to="/acervo" search={{ categoria: category }}>{category}<ChevronRight aria-hidden="true" /></Link></Button></div> : <p className="missing-book-data">Assuntos não informados.</p>}</section>
      </div>
    </article>
    <section className="book-copies" aria-labelledby="copies-title">
      <h2 id="copies-title">Exemplares</h2>
      <div className="copies-table-wrap" role="region" aria-label="Exemplares do livro" tabIndex={0}>
        <table className="copies-table">
          <caption>Exemplares cadastrados e localização por unidade</caption>
          <thead><tr><th scope="col">Código / tombo</th><th scope="col">Situação</th><th scope="col">Localização</th></tr></thead>
          <tbody>
            {book.exemplares.length ? book.exemplares.map(exemplar => <tr key={exemplar.id}>
              <td><strong>{exemplar.numero_tombo}</strong><span>{exemplar.ano ? `Ano: ${exemplar.ano}` : 'Exemplar do acervo'}</span></td>
              <td>{situacaoExemplar[exemplar.situacao]}</td>
              <td>{exemplar.localizacao.nome}</td>
            </tr>) : <tr><td colSpan={3}>Nenhum exemplar cadastrado para este livro.</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  </>;
}
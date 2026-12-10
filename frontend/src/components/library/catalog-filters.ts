import type { LivroFilters, LivroResponse } from '@/services/api';

export interface CatalogSelections {
  autores: string[];
  assuntos: string[];
}

export function filterCatalogBooks(books: LivroResponse[], selections: CatalogSelections) {
  const authors = new Set(selections.autores);
  const subjects = new Set(selections.assuntos);
  return books.filter(book =>
    (!authors.size || authors.has(book.autor)) &&
    (!subjects.size || subjects.has(book.categoria))
  );
}

export function uniqueBookValues(books: LivroResponse[], field: 'autor' | 'categoria') {
  return [...new Set(books.map(book => book[field].trim()).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, 'pt-BR'));
}

export function catalogTitle(filters: LivroFilters) {
  if (filters.categoria) return `Livros de ${filters.categoria}`;
  if (filters.titulo) return `Resultados para “${filters.titulo}”`;
  if (filters.autor) return `Livros de ${filters.autor}`;
  return 'Acervo';
}

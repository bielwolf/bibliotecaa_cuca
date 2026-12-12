import { describe, expect, it } from 'vitest';
import type { LivroResponse } from '@/services/api';
import { catalogTitle, filterCatalogBooks, uniqueBookValues } from './catalog-filters';

const books: LivroResponse[] = [
  { id: 1, titulo: 'Livro A', autor: 'Maria', isbn: '1', categoria: 'História', idioma: 'Português', numero_chamada: '823.1 AUT', descricao_fisica: '1 volume ; 21 cm.', resumo: 'Resumo de teste.', quantidade_total: 2, quantidade_disponivel: 1 },
  { id: 2, titulo: 'Livro B', autor: 'Maria', isbn: '2', categoria: 'Ficção', idioma: 'Português', numero_chamada: '823.1 AUT', descricao_fisica: '1 volume ; 21 cm.', resumo: 'Resumo de teste.', quantidade_total: 1, quantidade_disponivel: 1 },
  { id: 3, titulo: 'Livro C', autor: 'José', isbn: '3', categoria: 'História', idioma: 'Português', numero_chamada: '823.1 AUT', descricao_fisica: '1 volume ; 21 cm.', resumo: 'Resumo de teste.', quantidade_total: 3, quantidade_disponivel: 2 },
];

describe('Filtros locais do acervo', () => {
  it('combina múltiplos autores e assuntos sem alterar a consulta da API', () => {
    expect(filterCatalogBooks(books, { autores: ['Maria', 'José'], assuntos: ['História'] }).map(book => book.id)).toEqual([1, 3]);
  });
  it('mantém todos os livros quando nenhum filtro lateral está selecionado', () => {
    expect(filterCatalogBooks(books, { autores: [], assuntos: [] })).toEqual(books);
  });
  it('cria opções somente com autores e categorias realmente retornados', () => {
    expect(uniqueBookValues(books, 'autor')).toEqual(['José', 'Maria']);
    expect(uniqueBookValues(books, 'categoria')).toEqual(['Ficção', 'História']);
  });
  it('usa a categoria no título dinâmico da listagem', () => {
    expect(catalogTitle({ categoria: 'distopia' })).toBe('Livros de distopia');
  });
});

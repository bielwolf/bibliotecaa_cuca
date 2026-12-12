import { afterEach, describe, expect, it, vi } from 'vitest';
import { ApiError, api, livrosUrl, normalizeApiUrl } from './api';
import type { LivroDetalheResponse, LivroResponse } from './api';

afterEach(() => vi.unstubAllGlobals());
describe('FastAPI contract', () => {
  it('defaults to the requested local FastAPI address', () => {
    expect(normalizeApiUrl()).toBe('http://127.0.0.1:8000');
  });
  it('removes trailing slashes from the configured address', () => {
    expect(normalizeApiUrl('https://biblioteca.example///')).toBe('https://biblioteca.example');
  });
  it('uses only titulo, autor and categoria as optional query parameters', () => {
    expect(livrosUrl('http://127.0.0.1:8000/', { titulo: ' Cuca ', autor: 'Maria', categoria: 'Ficção' })).toBe('http://127.0.0.1:8000/livros?titulo=Cuca&autor=Maria&categoria=Fic%C3%A7%C3%A3o');
  });
  it('omits empty filter values', () => {
    expect(livrosUrl('http://127.0.0.1:8000', { titulo: ' ' })).toBe('http://127.0.0.1:8000/livros');
  });
  it('requests the filtered list with complete catalog metadata', async () => {
    const book: LivroResponse = { id: 12, titulo: 'Cuca', autor: 'Maria', isbn: null, categoria: 'Ficção', idioma: 'Português', numero_chamada: '869.9 CUC', descricao_fisica: '1 volume ; 21 cm.', resumo: 'Resumo catalográfico.', quantidade_total: 4, quantidade_disponivel: 2 };
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => [book] });
    vi.stubGlobal('fetch', fetchMock);
    expect(await api.livros({ titulo: 'Cuca', autor: 'Maria', categoria: 'Ficção' })).toEqual([book]);
    expect(fetchMock).toHaveBeenCalledWith(
      'http://127.0.0.1:8000/livros?titulo=Cuca&autor=Maria&categoria=Fic%C3%A7%C3%A3o',
      {},
    );
  });
  it('requests the exact detail endpoint and preserves response fields', async () => {
    const book: LivroDetalheResponse = {
      id: 12,
      titulo: 'Cuca',
      autor: 'Maria',
      isbn: '123',
      categoria: 'Ficção',
      idioma: 'Português',
      numero_chamada: '869.9 CUC',
      descricao_fisica: '1 volume ; 21 cm.',
      resumo: 'Resumo catalográfico.',
      quantidade_total: 4,
      quantidade_disponivel: 2,
      exemplares: [{
        id: 1,
        livro_id: 12,
        localizacao_id: 2,
        numero_tombo: 'CUCA-CUC-01',
        ano: 2024,
        situacao: 'DISPONIVEL',
        localizacao: { id: 2, nome: 'CUCA Barra — Estante BRA-01' },
      }],
    };
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => book });
    vi.stubGlobal('fetch', fetchMock);
    expect(await api.livro('12')).toEqual(book);
    expect(fetchMock).toHaveBeenCalledWith('http://127.0.0.1:8000/livros/12', {});
  });
  it('reports failed requests rather than substituting mock books', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 503 }));
    await expect(api.livros()).rejects.toThrow('Não foi possível consultar o acervo.');
  });
  it('distinguishes a missing book from connection failures using the HTTP status', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }));
    await expect(api.livro('12')).rejects.toMatchObject({ status: 404 });
    await expect(api.livro('12')).rejects.toBeInstanceOf(ApiError);
  });
  it('keeps a service failure distinct from a missing book', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 503 }));
    await expect(api.livro('12')).rejects.toMatchObject({ status: 503 });
  });
});
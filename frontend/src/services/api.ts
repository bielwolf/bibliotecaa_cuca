import { queryOptions } from '@tanstack/react-query';

export interface LivroResponse {
  id: number;
  titulo: string;
  autor: string;
  isbn: string | null;
  categoria: string;
  idioma: string;
  numero_chamada: string;
  descricao_fisica: string;
  resumo: string;
  quantidade_total: number;
  quantidade_disponivel: number;
}
export type ExemplarSituacao = 'DISPONIVEL' | 'EMPRESTADO' | 'INDISPONIVEL';
export interface ExemplarResponse {
  id: number;
  livro_id: number;
  localizacao_id: number;
  numero_tombo: string;
  ano: number | null;
  situacao: ExemplarSituacao;
  localizacao: { id: number; nome: string };
}
export interface LivroDetalheResponse extends LivroResponse {
  exemplares: ExemplarResponse[];
}
export interface LivroFilters { titulo?: string; autor?: string; categoria?: string }
export function normalizeApiUrl(url?: string) {
  return (url?.trim() || 'http://127.0.0.1:8000').replace(/\/+$/, '');
}
export const API_URL = normalizeApiUrl(import.meta.env.VITE_API_URL);
export function livrosUrl(base: string, filters: LivroFilters = {}) {
  const params = new URLSearchParams();
  for (const key of ['titulo', 'autor', 'categoria'] as const) {
    const value = filters[key]?.trim();
    if (value) params.set(key, value);
  }
  return `${normalizeApiUrl(base)}/livros${params.size ? `?${params}` : ''}`;
}
export class ApiError extends Error {
  constructor(public readonly status: number) {
    super(status === 404 ? 'Livro não encontrado.' : 'Não foi possível consultar o acervo.');
    this.name = 'ApiError';
  }
}
async function request<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, signal ? { signal } : {});
  if (!response.ok) throw new ApiError(response.status);
  return response.json() as Promise<T>;
}
export const api = {
  livros: (filters: LivroFilters = {}, signal?: AbortSignal) => request<LivroResponse[]>(livrosUrl(API_URL, filters), signal),
  livro: (id: string, signal?: AbortSignal) => request<LivroDetalheResponse>(`${API_URL}/livros/${encodeURIComponent(id)}`, signal),
};
export const livrosQuery = (filters: LivroFilters = {}) => queryOptions({
  queryKey: ['livros', filters], queryFn: ({ signal }) => api.livros(filters, signal), retry: false, staleTime: 60_000,
});
export const livroQuery = (id: string) => queryOptions({
  queryKey: ['livro', id], queryFn: ({ signal }) => api.livro(id, signal), retry: false,
});

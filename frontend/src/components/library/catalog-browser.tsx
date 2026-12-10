import { useMemo, useState } from 'react';
import { Plus, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { LivroResponse } from '@/services/api';
import { BookCard, CatalogState } from '@/components/library/catalog';
import { filterCatalogBooks, uniqueBookValues, type CatalogSelections } from '@/components/library/catalog-filters';

const PAGE_SIZE = 20;
const FACET_SIZE = 5;

function FilterGroup({ title, options, selected, onToggle }: {
  title: string;
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const visibleOptions = expanded ? options : options.slice(0, FACET_SIZE);
  const remaining = Math.max(0, options.length - FACET_SIZE);
  return <section className="filter-group" aria-labelledby={`filter-${title}`}>
    <h2 id={`filter-${title}`}>{title}</h2>
    <div className="filter-options">
      {visibleOptions.map(option => <label key={option} className="filter-option">
        <input type="checkbox" checked={selected.includes(option)} onChange={() => onToggle(option)} />
        <span>{option}</span>
      </label>)}
      {remaining > 0 && <Button variant="libraryLink" className="more-facets" onClick={() => setExpanded(!expanded)}>
        {expanded ? '− ver menos' : `+ ver mais (${remaining})`}
      </Button>}
    </div>
  </section>;
}

function toggleValue(values: string[], value: string) {
  return values.includes(value) ? values.filter(item => item !== value) : [...values, value];
}

export function CatalogBrowser({ title, books, pending, error, onRetry }: {
  title: string;
  books: LivroResponse[];
  pending: boolean;
  error: boolean;
  onRetry: () => void;
}) {
  const [selections, setSelections] = useState<CatalogSelections>({ autores: [], assuntos: [] });
  const [material, setMaterial] = useState<string[]>([]);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const authors = useMemo(() => uniqueBookValues(books, 'autor'), [books]);
  const subjects = useMemo(() => uniqueBookValues(books, 'categoria'), [books]);
  const filteredBooks = useMemo(() => filterCatalogBooks(books, selections), [books, selections]);
  const visibleBooks = filteredBooks.slice(0, visibleCount);
  const hasLocalFilters = selections.autores.length > 0 || selections.assuntos.length > 0;

  function toggle(field: keyof CatalogSelections, value: string) {
    setSelections(current => ({ ...current, [field]: toggleValue(current[field], value) }));
    setVisibleCount(PAGE_SIZE);
  }

  function clearLocalFilters() {
    setSelections({ autores: [], assuntos: [] });
    setMaterial([]);
    setVisibleCount(PAGE_SIZE);
  }

  return <div className="catalog-browser">
    <div className="catalog-title-row"><h1>{title}</h1>{!pending && !error && <span className="result-count">{filteredBooks.length} {filteredBooks.length === 1 ? 'resultado' : 'resultados'}</span>}</div>
    <Button variant="search" className="filter-toggle" aria-expanded={filtersOpen} aria-controls="catalog-filters" onClick={() => setFiltersOpen(!filtersOpen)}>
      <SlidersHorizontal /> {filtersOpen ? 'Ocultar filtros' : 'Mostrar filtros'}
    </Button>
    <div className="catalog-layout">
      <aside id="catalog-filters" className={filtersOpen ? 'catalog-filters is-open' : 'catalog-filters'} aria-label="Filtros do acervo">
        <FilterGroup title="Material" options={books.length ? ['Livro'] : []} selected={material} onToggle={value => setMaterial(toggleValue(material, value))} />
        <FilterGroup title="Autor" options={authors} selected={selections.autores} onToggle={value => toggle('autores', value)} />
        <FilterGroup title="Assunto" options={subjects} selected={selections.assuntos} onToggle={value => toggle('assuntos', value)} />
        <section className="filter-group" aria-labelledby="filter-ano"><h2 id="filter-ano">Ano</h2><p className="filter-unavailable">Ano não informado.</p></section>
        {hasLocalFilters && <Button variant="libraryLink" className="clear-filters" onClick={clearLocalFilters}>Limpar filtros</Button>}
      </aside>
      <section className="catalog-results" aria-label="Livros encontrados">
        {!visibleBooks.length ? <div className="catalog-empty-wrap">
          <CatalogState pending={pending} error={error} onRetry={onRetry} />
          {!pending && !error && hasLocalFilters && <Button variant="libraryLink" onClick={clearLocalFilters}>Limpar filtros selecionados</Button>}
        </div> : <>
          <div className="catalog-grid">{visibleBooks.map(book => <BookCard key={book.id} book={book} />)}</div>
          {visibleCount < filteredBooks.length && <div className="show-more-wrap"><Button variant="showMore" onClick={() => setVisibleCount(count => count + PAGE_SIZE)}><Plus /> Mostrar mais</Button></div>}
        </>}
      </section>
    </div>
  </div>;
}

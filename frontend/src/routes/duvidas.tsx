import { createFileRoute, Link } from '@tanstack/react-router';
import { ChevronRight } from 'lucide-react';
import { LibraryShell, SearchBar } from '@/components/library/shell';
import { HelpBrowser } from '@/components/library/help-browser';
import { Button } from '@/components/ui/button';

export const Route = createFileRoute('/duvidas')({
  head: () => ({ meta: [
    { title: 'Dúvidas e unidades — Biblioteca Cuca' },
    { name: 'description', content: 'Tire dúvidas sobre cadastro, empréstimos, devoluções e consulta nas cinco bibliotecas da Rede Cuca em Fortaleza.' },
    { property: 'og:title', content: 'Dúvidas e unidades — Biblioteca Cuca' },
    { property: 'og:description', content: 'Conheça as unidades da Rede Cuca e consulte as orientações de atendimento das bibliotecas.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Duvidas,
});

function Duvidas() {
  return <LibraryShell><SearchBar /><div className="help-page"><div className="detail-actions"><Button variant="bookBack" asChild><Link to="/">Voltar <ChevronRight /></Link></Button></div><HelpBrowser /></div></LibraryShell>;
}

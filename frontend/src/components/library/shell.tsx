import { Link, useNavigate } from '@tanstack/react-router';
import { BookOpen, Menu, Search, SearchCheck, UserCircle, X } from 'lucide-react';
import { useState, type ReactNode, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Footer } from '@/components/library/footer';

export function LibraryShell({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState(false);
  const [panel, setPanel] = useState<'perfil' | null>(null);
  return <div className="library-app">
    <header className="site-header"><div className="header-inner">
      <Link to="/" className="brand" aria-label="Biblioteca Cuca — início"><span className="brand-symbol"><BookOpen /></span><span>Biblioteca<span className="brand-subtitle">CUCA</span></span></Link>
      <nav className={menu ? 'main-nav is-open' : 'main-nav'} aria-label="Navegação principal">
        <Link to="/acervo" activeProps={{ className: 'active-link' }} onClick={() => setMenu(false)}>Acervo</Link>
        <Link to="/favoritos" activeProps={{ className: 'active-link' }} onClick={() => setMenu(false)}>Favoritos</Link>
        <Link to="/duvidas" activeProps={{ className: 'active-link' }} onClick={() => setMenu(false)}>Dúvidas</Link>
        <Button variant="navigation" size="icon" className="profile-button" aria-label="Perfil" onClick={() => setPanel('perfil')}><UserCircle /></Button>
      </nav>
      <Button variant="navigation" size="icon" className="mobile-menu" aria-label={menu ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</Button>
    </div></header>
    <main className="main-content">{children}</main>
    <Footer />
    <Dialog open={panel !== null} onOpenChange={open => { if (!open) setPanel(null); }}><DialogContent>
      <DialogTitle>Meu perfil</DialogTitle>
      <DialogDescription>O acesso à conta ainda não está disponível.</DialogDescription>
    </DialogContent></Dialog>
  </div>;
}
export function SearchBar({ initialTitle = '' }: { initialTitle?: string }) {
  const [title, setTitle] = useState(initialTitle);
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('');
  const [advanced, setAdvanced] = useState(false);
  const navigate = useNavigate();
  function submit(event: FormEvent) {
    event.preventDefault();
    setAdvanced(false);
    void navigate({ to: '/acervo', search: { titulo: title.trim(), autor: author.trim(), categoria: category.trim() } });
  }
  return <>
    <form className="search-row" onSubmit={submit}><div className="search-field"><Button variant="searchIcon" size="icon" type="submit" aria-label="Pesquisar livros"><Search /></Button><input aria-label="Nome do livro" placeholder="Digite o nome de um livro..." value={title} onChange={event => setTitle(event.target.value)} /></div><Button variant="search" className="advanced-button" type="button" onClick={() => setAdvanced(true)}><SearchCheck /><span>Busca avançada</span></Button></form>
    <Dialog open={advanced} onOpenChange={setAdvanced}><DialogContent><DialogTitle>Busca avançada</DialogTitle><DialogDescription>Buscar no acervo</DialogDescription><form className="advanced-form" onSubmit={submit}>
      <label>Título<input value={title} onChange={event => setTitle(event.target.value)} placeholder="Nome do livro" /></label>
      <label>Autor<input value={author} onChange={event => setAuthor(event.target.value)} placeholder="Nome do autor" /></label>
      <label>Categoria<input value={category} onChange={event => setCategory(event.target.value)} placeholder="Categoria do livro" /></label>
      <Button variant="search" type="submit"><Search /> Buscar livros</Button>
    </form></DialogContent></Dialog>
  </>;
}

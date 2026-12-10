import { useState } from 'react';
import * as Accordion from '@radix-ui/react-accordion';
import { BookOpen, BookMarked, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, ImageOff, MapPin, UserRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { faqCategories, libraryUnits, type LibraryUnit } from './help-data';

const categoryIcons = [UserRound, BookOpen, BookMarked, MapPin, CircleHelp];

export function UnitsCarousel({ units = libraryUnits }: { units?: LibraryUnit[] }) {
  const [index, setIndex] = useState(0);
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const unit = units[index] ?? units[0];
  if (!unit) return null;
  const move = (direction: number) => setIndex(current => (current + direction + units.length) % units.length);
  return <section className="units-section" aria-labelledby="units-heading">
    <h1 id="units-heading">Onde ficam as sedes da rede cuca?</h1>
    <div className="units-carousel" role="region" aria-roledescription="carrossel" aria-label="Sedes da Rede Cuca" tabIndex={0} onKeyDown={event => {
      if (event.target !== event.currentTarget) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1); }
    }}>
      <Button variant="carousel" size="icon" className="unit-prev" aria-label="Unidade anterior" onClick={() => move(-1)}><ChevronLeft /></Button>
      <div className="unit-slide" aria-live="polite" aria-atomic="true">
        <h2>{unit.name}</h2>
        <div className="unit-photo">{unit.imageSrc && failedImage !== unit.imageSrc ? <img src={unit.imageSrc} alt={unit.imageAlt} onError={() => setFailedImage(unit.imageSrc)} /> : <div className="unit-photo-placeholder"><ImageOff aria-hidden="true" /><span>Imagem da unidade não disponível</span></div>}</div>
        <p className="unit-description">
          <span><strong>Endereço:</strong> {unit.address}</span>
          <span><strong>Referência / Descrição:</strong> {unit.description}</span>
        </p>
      </div>
      <Button variant="carousel" size="icon" className="unit-next" aria-label="Próxima unidade" onClick={() => move(1)}><ChevronRight /></Button>
      <div className="unit-dots" aria-label="Selecionar unidade">{units.map((item, position) => <Button key={item.id} variant="ghost" size="icon" className="unit-dot" aria-label={`Mostrar ${item.name}`} aria-pressed={index === position} onClick={() => setIndex(position)}><span /></Button>)}</div>
    </div>
  </section>;
}

export function HelpBrowser() {
  return <><UnitsCarousel /><section className="faq-section" aria-labelledby="faq-heading"><h2 id="faq-heading">Dúvidas ?</h2>
    <Accordion.Root type="multiple" defaultValue={['category-1']} className="faq-categories">
      {faqCategories.map((category, index) => {
        const Icon = categoryIcons[index] ?? CircleHelp;
        return <Accordion.Item key={category.id} value={category.id} className="faq-category">
          <Accordion.Header><Accordion.Trigger asChild><Button variant="faqCategory" className="faq-category-trigger"><Icon aria-hidden="true" /><span>{category.title}</span><ChevronDown className="faq-chevron" aria-hidden="true" /></Button></Accordion.Trigger></Accordion.Header>
          <Accordion.Content className="faq-category-content"><Accordion.Root type="multiple" defaultValue={index === 0 ? ['question-0'] : []} className="faq-questions">
            {category.questions.map((item, questionIndex) => <Accordion.Item key={item.question} value={`question-${questionIndex}`} className="faq-question">
              <Accordion.Header><Accordion.Trigger asChild><Button variant="faqQuestion" className="faq-question-trigger"><span>{item.question}</span><ChevronDown className="faq-chevron" aria-hidden="true" /></Button></Accordion.Trigger></Accordion.Header>
              <Accordion.Content className="faq-answer"><p>{item.answer}</p></Accordion.Content>
            </Accordion.Item>)}
          </Accordion.Root></Accordion.Content>
        </Accordion.Item>;
      })}
    </Accordion.Root>
  </section></>;
}

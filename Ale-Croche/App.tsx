import React, { useState, useEffect } from 'react';
import { SectionId, NavItem } from './types';
import { BRAND_NAME, NAV_ITEMS, REVIEWS, WHATSAPP_LINK } from './constants';
import { Section } from './components/Section';
import { Button } from './components/Button';
import { Gallery } from './components/Gallery';
import { AiAssistant } from './components/AiAssistant';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Hero } from './components/Hero';

// Icons as SVG components with proper accessibility attributes
const MenuIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
);
const CloseIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
);
const WhatsAppIcon = () => (
  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.017-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
);

const App: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20); // Reduzido threshold para resposta mais rápida
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Bloqueia o scroll do body quando o menu mobile está aberto
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMobileMenuOpen]);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-charcoal bg-cream">
      
      {/* 
        HEADER & NAVIGATION 
        Mobile-First Strategy:
        - Padding lateral reduzido no mobile (px-4)
        - Breakpoint alterado para LG (hidden lg:flex) para evitar menu espremido em tablets
      */}
      <nav 
        className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-4 md:py-6'}`}
        role="navigation"
        aria-label="Menu principal"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 flex justify-between items-center h-full">
          
          {/* Logo - Ajuste de tamanho para não brigar com o menu hamburguer em telas P (iPhone SE) */}
          <div 
            className="text-2xl lg:text-3xl font-serif italic font-medium tracking-normal text-charcoal cursor-pointer hover:opacity-80 transition-opacity z-50 relative flex-shrink-0" 
            onClick={() => scrollToSection(SectionId.HOME)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && scrollToSection(SectionId.HOME)}
          >
            {BRAND_NAME}
          </div>

          {/* 
            Desktop/Laptop Nav 
            Visível apenas em telas grandes (lg: >= 1024px) 
            Isso previne que o menu horizontal quebre em tablets.
          */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex gap-6">
              {NAV_ITEMS.map((item) => (
                <button 
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="text-sm font-medium uppercase tracking-wide text-charcoal/80 hover:text-dusty-rose transition-colors relative group focus:outline-none focus:ring-2 focus:ring-dusty-rose rounded-sm px-1 py-1"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-dusty-rose transition-all duration-300 group-hover:w-full"></span>
                </button>
              ))}
            </div>
            
            <a 
              href={WHATSAPP_LINK} 
              target="_blank" 
              rel="noopener noreferrer"
              className="focus:outline-none focus:ring-2 focus:ring-dusty-rose rounded-sm"
              aria-label="Encomendar via WhatsApp"
            >
              <Button variant="outline" className="!py-2 !px-6 !text-xs !tracking-wide hover:border-dusty-rose hover:bg-dusty-rose hover:text-white transition-colors duration-300">Encomendar</Button>
            </a>
          </div>

          {/* 
            Mobile/Tablet Toggle Button 
            Visível em telas menores que LG (< 1024px)
            Min touch target: 44px
          */}
          <button 
            className="lg:hidden p-2 -mr-2 text-charcoal z-50 focus:outline-none focus:ring-2 focus:ring-dusty-rose rounded-md min-h-[44px] min-w-[44px] flex items-center justify-center relative"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* 
          Mobile Menu Overlay (Full Screen Drawer)
          Visível apenas quando isMobileMenuOpen = true
          Cobre tablets e celulares
        */}
        <div 
          id="mobile-menu"
          className={`fixed inset-0 bg-cream z-40 flex flex-col items-center justify-center space-y-8 transition-transform duration-300 lg:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
          aria-hidden={!isMobileMenuOpen}
        >
          {/* Decoração sutil de fundo */}
          <div className="absolute top-0 left-0 w-full h-2 bg-dusty-rose/20"></div>

          <nav className="flex flex-col items-center space-y-6 w-full px-8">
            {NAV_ITEMS.map((item) => (
              <button 
                key={item.label}
                onClick={() => scrollToSection(item.href)}
                className="text-3xl md:text-4xl font-serif italic text-charcoal hover:text-dusty-rose transition-colors py-2 px-4 min-h-[56px] w-full text-center border-b border-transparent hover:border-dusty-rose/20"
              >
                {item.label}
              </button>
            ))}
            
            {/* Botão Encomendar dentro do menu Mobile */}
            <div className="pt-8 w-full max-w-xs">
              <a 
                href={WHATSAPP_LINK} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block w-full"
                onClick={() => setIsMobileMenuOpen(false)} // Fecha o menu ao clicar no CTA
              >
                <Button variant="primary" fullWidth className="!py-4 text-lg shadow-xl">
                  Falar no WhatsApp
                </Button>
              </a>
            </div>
          </nav>

          {/* Footer do Menu Mobile */}
          <div className="absolute bottom-8 text-charcoal/40 text-xs uppercase tracking-widest">
            {BRAND_NAME} &bull; Feito à mão
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <Hero id={SectionId.HOME} />

      {/* About Section */}
      <Section id={SectionId.ABOUT} bgColor="bg-white">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 md:order-1">
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-dusty-rose/30 rounded-lg"></div>
            <img 
              src="/images/ale-artista.jpg" 
              alt="Foto de Ale, a artista, sorrindo" 
              className="relative rounded-lg shadow-xl w-full h-[400px] md:h-[500px] object-cover"
              loading="lazy"
            />
          </div>
          <div className="order-1 md:order-2 space-y-6">
            <h2 className="text-4xl md:text-5xl font-serif text-charcoal">Sobre a Artista</h2>
            <div className="w-16 h-1 bg-dusty-rose"></div>
            <p className="text-lg leading-relaxed text-charcoal/80">
              Olá, sou a Ale. O crochê entrou na minha vida como um hobby e se transformou em uma paixão incontrolável.
            </p>
            <p className="text-lg leading-relaxed text-charcoal/80">
              Acredito que o feito à mão carrega uma energia única: o tempo, a dedicação e o carinho depositados em cada laçada. Minhas peças buscam unir o rústico ao sofisticado, criando itens atemporais que contam histórias.
            </p>
            <div className="pt-4">
              <img src="https://picsum.photos/id/400/100/50" alt="Assinatura da Ale" className="opacity-60 h-12" />
            </div>
          </div>
        </div>
      </Section>

      {/* Gallery Section */}
      <Section id={SectionId.GALLERY} bgColor="bg-cream">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Nossa Coleção</h2>
          <p className="text-charcoal/70">Peças disponíveis e inspirações para encomendas</p>
        </div>
        <Gallery />
      </Section>

       {/* AI Assistant Section */}
       <Section id={SectionId.AI_ASSISTANT} bgColor="bg-gradient-to-br from-white to-cream">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="inline-block px-3 py-1 bg-dusty-rose/20 text-charcoal text-xs tracking-widest uppercase rounded-full">Novidade</span>
            <h2 className="text-4xl md:text-5xl font-serif">Não sabe o que escolher?</h2>
            <p className="text-lg text-charcoal/80 leading-relaxed">
              Nossa Consultora Virtual Inteligente está aqui para ajudar. Conte para ela quem você quer presentear, qual a ocasião ou seu estilo de decoração, e receba sugestões personalizadas do nosso catálogo.
            </p>
            <ul className="space-y-2 text-charcoal/70">
              <li className="flex items-center gap-2">✓ Sugestões de presentes</li>
              <li className="flex items-center gap-2">✓ Combinações de decoração</li>
              <li className="flex items-center gap-2">✓ Atendimento instantâneo</li>
            </ul>
          </div>
          <div>
            <AiAssistant />
          </div>
        </div>
      </Section>

      {/* Reviews Section */}
      <Section id="reviews" bgColor="bg-white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif">O que dizem nossos clientes</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-cream p-8 rounded-lg relative">
              <div className="text-dusty-rose text-4xl font-serif absolute top-4 left-4">"</div>
              <p className="text-charcoal/80 mb-6 italic relative z-10">{review.text}</p>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm tracking-wide uppercase">{review.name}</span>
                <div className="flex text-gold-accent text-xs" aria-label={`Avaliação de ${review.rating} estrelas`}>
                  {[...Array(review.rating)].map((_, i) => <span key={i} aria-hidden="true">★</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Contact Section */}
      <Section id={SectionId.CONTACT} bgColor="bg-charcoal" className="text-white text-center">
        <h2 className="text-4xl md:text-6xl font-serif mb-8">Vamos criar algo único?</h2>
        <p className="text-white/70 max-w-xl mx-auto mb-10 text-lg">
          Todas as peças são feitas sob encomenda ou em pequenas coleções. Entre em contato para verificar disponibilidade ou personalizar seu pedido.
        </p>
        <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-block">
          <Button variant="secondary" className="!py-4 !px-10 text-lg w-full md:w-auto min-h-[56px]">
            <WhatsAppIcon />
            Conversar no WhatsApp
          </Button>
        </a>
      </Section>

      {/* Footer */}
      <footer className="bg-charcoal text-white/40 py-12 border-t border-white/10 text-center md:text-left px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <span className="text-2xl font-serif italic text-white/80">{BRAND_NAME}</span>
            <p className="text-sm mt-2">Feito à mão no Brasil.</p>
          </div>
          <div className="flex flex-col md:flex-row gap-6 text-sm">
            <a href="#" className="hover:text-white transition-colors p-2 md:p-0">Instagram</a>
            <a href="#" className="hover:text-white transition-colors p-2 md:p-0">Pinterest</a>
            <a href={WHATSAPP_LINK} className="hover:text-white transition-colors p-2 md:p-0">WhatsApp</a>
          </div>
          <p className="text-xs">&copy; {new Date().getFullYear()} Ale Crochê. Todos os direitos reservados.</p>
        </div>
      </footer>

      {/* Floating Action Button */}
      <WhatsAppButton />

    </div>
  );
};

export default App;
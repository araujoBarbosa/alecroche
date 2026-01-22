import React from 'react';
import { WHATSAPP_LINK, BRAND_NAME } from '../constants';
import { Button } from './Button';

interface HeroProps {
  id?: string;
}

export const Hero: React.FC<HeroProps> = ({ id }) => {
  return (
    <section 
      id={id} 
      className="relative min-h-[90vh] flex items-center justify-center bg-cream overflow-hidden px-4 md:px-0"
    >
      {/* Elementos Decorativos de Fundo (Blur Suave) */}
      <div className="absolute top-0 left-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-dusty-rose/20 rounded-full blur-[80px] md:blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none mix-blend-multiply"></div>
      <div className="absolute bottom-0 right-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-warm-taupe/10 rounded-full blur-[100px] md:blur-[120px] translate-x-1/3 translate-y-1/3 pointer-events-none mix-blend-multiply"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center flex flex-col items-center">
        
        {/* Subtítulo Superior */}
        <span className="inline-block text-warm-taupe text-xs md:text-sm tracking-[0.3em] md:tracking-[0.4em] uppercase mb-6 animate-slide-up font-sans">
          Feito à mão &bull; Com o coração
        </span>

        {/* Título Principal - Ajustado para mobile (5xl) e desktop (8-9xl) */}
        <h1 className="text-5xl md:text-8xl lg:text-9xl font-serif text-charcoal mb-8 leading-[1.1] md:leading-[0.9] tracking-tight animate-fade-in break-words">
          {BRAND_NAME}
        </h1>

        {/* Texto Emocional */}
        <div className="relative mb-10 max-w-xl w-full">
            {/* Linhas decorativas laterais - apenas desktop */}
            <span className="hidden md:block absolute top-1/2 left-0 w-12 h-[1px] bg-charcoal/20 -translate-x-[150%]"></span>
            <span className="hidden md:block absolute top-1/2 right-0 w-12 h-[1px] bg-charcoal/20 translate-x-[150%]"></span>
            
            <p className="text-base md:text-xl text-charcoal/70 font-light leading-relaxed animate-slide-up px-2 md:px-0" style={{animationDelay: '0.2s'}}>
              Peças exclusivas que unem a tradição do artesanato à elegância contemporânea. Um toque de carinho para você e seu lar.
            </p>
        </div>

        {/* Botão de Ação */}
        <div className="animate-slide-up w-full md:w-auto" style={{animationDelay: '0.4s'}}>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="block w-full md:w-auto">
              <Button 
                variant="secondary" 
                className="!rounded-full !px-8 md:!px-10 !py-4 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-500 text-sm md:text-base border border-dusty-rose/30 w-full md:w-auto min-h-[56px]"
              >
                Falar no WhatsApp
              </Button>
            </a>
        </div>

        {/* Indicador de Scroll (Sutil) */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce opacity-40 hidden md:block" aria-hidden="true">
           <svg className="w-6 h-6 text-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
        </div>
      </div>
    </section>
  );
};
import React from 'react';
import { WHATSAPP_NUMBER, DEFAULT_MSG } from '../constants';

interface WhatsAppButtonProps {
  phoneNumber?: string;
  message?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ 
  phoneNumber = WHATSAPP_NUMBER,
  message = DEFAULT_MSG
}) => {
  // Constrói o link com a mensagem codificada
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-50 group flex items-center justify-center"
    >
      {/* Efeito de Pulse/Onda suave atrás do botão */}
      <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-20 animate-ping group-hover:animate-none"></span>
      
      <div className="relative flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-[0_4px_14px_0_rgba(37,211,102,0.39)] transition-all duration-300 transform group-hover:scale-110 group-hover:shadow-[0_6px_20px_rgba(37,211,102,0.23)] group-hover:-translate-y-1">
        <svg 
          className="w-8 h-8 fill-current" 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.008-.967-.25-.099-.429-.148-.607.15-.179.297-.681.867-.839 1.04-.158.173-.317.198-.614.05-2.057-1.025-3.414-2.185-4.783-4.526-.149-.253.149-.234.428-.79.057-.114.025-.213-.013-.342-.038-.129-.336-.808-.46-1.107-.12-.29-.242-.25-.333-.254-.084-.004-.18-.005-.276-.005-.096 0-.252.036-.384.18-.132.144-.504.492-.504 1.2s.516 1.392.588 1.488c.072.096 1.016 1.55 2.46 2.126 1.444.576 1.444.384 1.708.36.264-.024.852-.348.972-.684.12-.336.12-.624.084-.684-.036-.06-.132-.096-.432-.246zM12.004 2C6.48 2 2 6.48 2 12c0 1.772.46 3.447 1.272 4.908L2 22l5.247-1.376A9.948 9.948 0 0012.004 22c5.523 0 10.003-4.48 10.003-10S17.527 2 12.004 2z"/>
        </svg>
      </div>
      
      {/* Tooltip simples que aparece no hover (opcional para elegância) */}
      <span className="absolute right-full mr-3 bg-white text-charcoal text-xs font-sans font-medium py-1.5 px-3 rounded-lg shadow-md opacity-0 -translate-x-2 pointer-events-none transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 whitespace-nowrap hidden md:block border border-dusty-rose/20">
        Fale conosco
      </span>
    </a>
  );
};
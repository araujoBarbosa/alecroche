import React, { useEffect, useRef, useState } from 'react';

interface SectionProps {
  id: string;
  className?: string;
  children: React.ReactNode;
  bgColor?: string;
}

export const Section: React.FC<SectionProps> = ({ id, className = '', children, bgColor = 'bg-cream' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Dispara apenas uma vez quando 10% do elemento estiver visível
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '50px', // Carrega um pouco antes de entrar totalmente
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section 
      id={id} 
      ref={sectionRef}
      className={`py-20 md:py-32 px-6 md:px-12 lg:px-24 ${bgColor} transition-opacity duration-1000 ease-out ${className} ${isVisible ? 'opacity-100' : 'opacity-0'}`}
    >
      <div className={`max-w-7xl mx-auto transform transition-transform duration-1000 ease-out ${isVisible ? 'translate-y-0' : 'translate-y-12'}`}>
        {children}
      </div>
    </section>
  );
};
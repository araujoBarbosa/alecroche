import React, { useState } from 'react';
import { PRODUCTS, WHATSAPP_LINK } from '../constants';
import { Product } from '../types';

const ProductCard: React.FC<{ product: Product; index: number }> = ({ product, index }) => {
  const [imageError, setImageError] = useState(false);

  // Fallback para caso a imagem local não seja encontrada
  const handleImageError = () => {
    setImageError(true);
  };

  const displayImage = imageError 
    ? `https://placehold.co/600x800/F9F7F2/A89F91?text=${encodeURIComponent(product.title)}`
    : product.image;

  return (
    <div 
      className="group relative flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_2px_15px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-all duration-700 ease-out border border-transparent hover:border-dusty-rose/20 hover:-translate-y-2 opacity-0 animate-fade-in-up"
      style={{ animationDelay: `${index * 150}ms`, animationFillMode: 'both' }}
    >
      {/* Container da Imagem */}
      <div className="aspect-[4/5] overflow-hidden bg-cream relative">
        <img 
          src={displayImage} 
          alt={product.title}
          onError={handleImageError}
          className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Badge de Categoria */}
        <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-widest text-charcoal font-medium rounded-sm shadow-sm z-10">
          {product.category}
        </span>

        {/* Botão de ação rápida (Desktop: Hover Overlay / Mobile: Hidden to avoid covering image) */}
        <div className="hidden md:flex absolute inset-0 bg-charcoal/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 items-center justify-center backdrop-blur-[1px]">
          <a 
            href={`${WHATSAPP_LINK}?text=Olá! Adorei o produto *${product.title}*. Gostaria de mais informações!`}
            target="_blank" 
            rel="noopener noreferrer"
            className="translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100 bg-white text-charcoal px-6 py-3 rounded-full text-xs uppercase tracking-widest font-bold shadow-lg hover:bg-dusty-rose hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-dusty-rose"
          >
            Encomendar
          </a>
        </div>
      </div>

      {/* Informações do Produto */}
      <div className="p-6 flex flex-col gap-3 bg-white relative z-10 flex-grow">
        <div>
          <h3 className="font-serif text-xl text-charcoal group-hover:text-gold-accent transition-colors duration-500">
            {product.title}
          </h3>
          <p className="text-charcoal/70 text-sm leading-relaxed line-clamp-2 font-light mt-1">
            {product.description}
          </p>
        </div>
        
        {/* Mobile Action Button - Always visible on mobile, hidden on desktop */}
        <div className="mt-auto md:hidden pt-2">
           <a 
            href={`${WHATSAPP_LINK}?text=Olá! Adorei o produto *${product.title}*. Gostaria de mais informações!`}
            target="_blank" 
            rel="noopener noreferrer"
            className="block w-full text-center border border-dusty-rose text-dusty-rose py-3 px-4 rounded-sm text-xs uppercase tracking-widest font-medium hover:bg-dusty-rose hover:text-white transition-colors active:bg-dusty-rose active:text-white"
          >
            Encomendar
          </a>
        </div>
      </div>
    </div>
  );
};

export const Gallery: React.FC = () => {
  const [filter, setFilter] = useState<string>('Todos');
  const categories = ['Todos', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];

  const filteredProducts = filter === 'Todos' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  return (
    <div className="space-y-12 w-full">
      {/* Filtros - Scroll horizontal em mobile */}
      <div className="flex flex-nowrap md:flex-wrap overflow-x-auto pb-4 md:pb-0 gap-4 md:gap-8 justify-start md:justify-center animate-fade-in no-scrollbar px-4 md:px-0">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`whitespace-nowrap text-sm tracking-[0.2em] uppercase pb-2 border-b transition-all duration-500 ease-out flex-shrink-0 ${
              filter === cat 
                ? 'border-charcoal text-charcoal font-medium' 
                : 'border-transparent text-warm-taupe hover:text-charcoal hover:border-dusty-rose'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid de Produtos - 1 coluna mobile, 2 tablet, 3 desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
        {filteredProducts.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>

      {/* Mensagem caso não haja produtos */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-20 text-warm-taupe animate-fade-in">
          <p>Nenhum produto encontrado nesta categoria.</p>
        </div>
      )}
    </div>
  );
};
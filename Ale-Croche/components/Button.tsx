import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  // Alterado duration-300 para duration-700 e adicionado ease-out para suavidade premium
  const baseStyles = "inline-flex items-center justify-center px-8 py-3 text-sm font-sans tracking-widest uppercase transition-all duration-700 ease-out rounded-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-dusty-rose disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-0.5";
  
  const variants = {
    primary: "bg-charcoal text-white hover:bg-warm-taupe border border-transparent shadow-md hover:shadow-lg",
    secondary: "bg-dusty-rose text-charcoal hover:bg-opacity-80 border border-transparent hover:shadow-md",
    outline: "bg-transparent text-charcoal border border-charcoal hover:bg-charcoal hover:text-white",
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};
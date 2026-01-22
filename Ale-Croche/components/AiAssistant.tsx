import React, { useState, useRef, useEffect } from 'react';
import { getProductRecommendation } from '../services/geminiService';
import { Button } from './Button';
import { ChatMessage } from '../types';

export const AiAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Olá! Sou a assistente virtual da Ale. ✨ Procura algo especial para você ou para presente? Me conte o que você imagina!' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const reply = await getProductRecommendation(userMsg);

    setMessages(prev => [...prev, { role: 'model', text: reply }]);
    setIsLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-xl overflow-hidden border border-dusty-rose/20">
      <div className="bg-dusty-rose/20 p-4 border-b border-dusty-rose/20">
        <h3 className="font-serif text-xl text-charcoal flex items-center gap-2">
          <span aria-hidden="true">✨</span> Consultoria de Estilo (IA)
        </h3>
        <p className="text-xs text-charcoal/70 mt-1">Descubra a peça perfeita com nossa IA</p>
      </div>

      <div className="h-80 overflow-y-auto p-4 space-y-4 bg-soft-white scroll-smooth">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div 
              className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-warm-taupe text-white rounded-tr-none' 
                  : 'bg-cream text-charcoal border border-dusty-rose/30 rounded-tl-none'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="bg-cream p-3 rounded-2xl rounded-tl-none border border-dusty-rose/30 flex gap-2 items-center" aria-label="Digitando...">
                <span className="w-2 h-2 bg-dusty-rose rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-dusty-rose rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-2 h-2 bg-dusty-rose rounded-full animate-bounce [animation-delay:-0.3s]"></span>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-cream border-t border-dusty-rose/20 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ex: Procuro um presente para minha avó..."
          aria-label="Mensagem para assistente virtual"
          className="flex-1 bg-white border border-gray-200 rounded-md px-4 py-3 text-base focus:outline-none focus:border-dusty-rose transition-colors font-sans min-h-[44px]"
        />
        <Button onClick={handleSend} disabled={isLoading} className="px-6 py-2 !text-xs min-h-[44px]">
          Enviar
        </Button>
      </div>
    </div>
  );
};
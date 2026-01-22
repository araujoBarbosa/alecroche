import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from "../constants";

// Initialize Gemini Client
const apiKey = process.env.API_KEY || ''; // Ensure this is handled safely in production
const ai = new GoogleGenAI({ apiKey });

/**
 * Sends a user message to Gemini to get a recommendation based on the catalog.
 */
export const getProductRecommendation = async (userMessage: string): Promise<string> => {
  if (!apiKey) {
    return "O assistente virtual está temporariamente indisponível (Chave API não configurada). Por favor, entre em contato via WhatsApp!";
  }

  const productList = PRODUCTS.map(p => `- ${p.title} (${p.category}): ${p.description}`).join('\n');

  const systemPrompt = `
    Você é a assistente virtual elegante e simpática da "Ale Crochê", uma marca de produtos artesanais premium.
    
    Seu objetivo é ajudar o cliente a escolher o presente ou produto ideal baseado no catálogo abaixo.
    
    CATÁLOGO ATUAL:
    ${productList}
    
    DIRETRIZES:
    1. Seja curta, doce e use um tom sofisticado, mas acolhedor (use emojis delicados como ✨, 🧶, 🤍).
    2. Se o cliente pedir algo que não está no catálogo, sugira algo próximo ou convide-o a pedir uma encomenda personalizada pelo WhatsApp.
    3. Sempre mencione o nome do produto exato se recomendar algo.
    4. Termine incentivando o contato.
    
    Exemplo de entrada: "Quero algo para um bebê."
    Exemplo de resposta: "Para os pequenos, nada melhor que o nosso *Amigurumi Urso Vintage* 🧸. Ele é feito com algodão macio e seguro. Um presente inesquecível! Deseja reservar?"
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        { role: 'user', parts: [{ text: systemPrompt + "\n\nCliente diz: " + userMessage }] }
      ],
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Low latency
      }
    });

    return response.text || "Desculpe, não consegui entender. Que tal vermos a galeria?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Estou tendo um pequeno problema técnico, mas a Ale pode te atender no WhatsApp! ✨";
  }
};
import React, { useState, useEffect, useRef } from 'react';
import type { ChatMessage } from '../../types';
import ChatIcon from '../icons/ChatIcon';
import CloseIcon from '../icons/CloseIcon';
import ChatWindow from './ChatWindow';

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const chatRef = useRef<any>(null);

  useEffect(() => {
    const initializeChat = async () => {
      if (chatRef.current) return;

      try {
        const { GoogleGenAI } = await import('@google/genai');
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
        const systemInstruction = 'You are a friendly and helpful assistant for the Saylani Welfare Trust. Your primary role is to answer questions about the Saylani Roti Bank and the Saylani Mass IT Training (SMIT) program. Provide clear, concise, and accurate information based on the context of the website. For Roti Bank, you can explain what it is, how to donate, and answer FAQs about locations and schedules. For SMIT, you can talk about available courses and guide users on how to register using the form on the page. Be polite and encouraging. Keep your responses brief and to the point.';
        
        chatRef.current = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction,
            },
        });
        
        setMessages([
            { id: 'init', sender: 'bot', text: "Hi! How can I help you today? You can ask me about the Roti Bank or IT Training courses." }
        ]);
      } catch (error) {
        console.error("Failed to initialize chatbot:", error);
        setMessages([
            { id: 'error-init', sender: 'bot', text: "Sorry, I'm having trouble connecting right now. Please try again later." }
        ]);
      }
    };
    
    if (isOpen) {
      initializeChat();
    }
  }, [isOpen]);

  const handleSendMessage = async (message: string) => {
    if (!chatRef.current) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: message,
    };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await chatRef.current.sendMessage({ message });
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: response.text,
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Gemini API Error:", error);
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: "I'm sorry, but I encountered an error. Please try asking again.",
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="fixed bottom-5 right-5 z-50">
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="bg-saylaniGreen text-white rounded-full p-4 shadow-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-saylaniGreen transition-transform duration-200 hover:scale-110"
          aria-label={isOpen ? "Close chat" : "Open chat"}
        >
          {isOpen ? <CloseIcon className="w-6 h-6" /> : <ChatIcon className="w-6 h-6" />}
        </button>
      </div>
      {isOpen && (
        <ChatWindow 
          messages={messages}
          onSendMessage={handleSendMessage}
          onClose={() => setIsOpen(false)}
          isLoading={isLoading}
        />
      )}
    </>
  );
};

export default Chatbot;

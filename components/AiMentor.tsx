import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, X, Loader2, Sparkles } from 'lucide-react';
import { askCryptoMentor } from '../services/geminiService';
import { ChatMessage, ChatRole } from '../types';

export const AiMentor: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: ChatRole.MODEL,
      text: "Привет! Я AI-ментор WingsNode. Вижу, ты изучаешь нашу стратегию. Спроси меня про риски, как искать пулы или что такое LTV!",
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      role: ChatRole.USER,
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const responseText = await askCryptoMentor(input);

    const modelMsg: ChatMessage = {
      role: ChatRole.MODEL,
      text: responseText,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, modelMsg]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group bg-slate-900/90 backdrop-blur-md border border-wings-500 text-white p-4 rounded-full shadow-[0_0_20px_rgba(14,165,233,0.3)] hover:shadow-[0_0_30px_rgba(14,165,233,0.6)] transition-all transform hover:scale-105 flex items-center gap-3 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-wings-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="relative flex items-center gap-2">
            <Bot size={24} className="text-wings-400" />
            <span className="font-display font-bold hidden md:inline">AI Наставник</span>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
          </div>
        </button>
      )}

      {isOpen && (
        <div className="w-[90vw] md:w-96 h-[500px] bg-slate-950/95 backdrop-blur-xl border border-wings-500/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300 ring-1 ring-white/10">
          {/* Header */}
          <div className="bg-slate-900/50 p-4 flex justify-between items-center border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="bg-wings-900/50 p-1.5 rounded-lg border border-wings-500/30">
                 <Sparkles className="text-wings-400" size={16} />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">WingsNode AI</h3>
                <div className="text-[10px] text-green-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Online
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors bg-slate-800/50 hover:bg-slate-700 p-1.5 rounded-lg">
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-slate-950/50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === ChatRole.USER ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}
              >
                <div
                  className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    msg.role === ChatRole.USER
                      ? 'bg-wings-600 text-white rounded-br-none'
                      : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 rounded-bl-none flex items-center gap-3">
                  <Loader2 className="animate-spin text-wings-500" size={16} />
                  <span className="text-xs text-slate-400 font-mono">Analysing market data...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-slate-800 bg-slate-900/80">
            <div className="flex gap-2 relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Задай вопрос ментору..."
                className="flex-1 bg-slate-950 border border-slate-700 text-white text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-wings-500 focus:ring-1 focus:ring-wings-500 transition-all placeholder-slate-600"
              />
              <button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="bg-wings-600 hover:bg-wings-500 disabled:bg-slate-800 disabled:text-slate-600 text-white p-3 rounded-xl transition-colors shadow-lg shadow-wings-900/20"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
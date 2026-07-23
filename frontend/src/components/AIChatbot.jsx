import React, { useState } from 'react';
import { MessageSquare, X, Send, Bot, Sparkles, User } from 'lucide-react';

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Namaskaram! 🙏 Welcome to DigiRation AI Helpline. I can assist you in English or Malayalam regarding your ration quotas, card categories, and shop timings. How can I help you today?'
    }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMsg]);
    const promptText = input.toLowerCase();
    setInput('');

    setTimeout(() => {
      let replyText = "For specific account queries, please present your Digital Ration Card QR code at your local FPS or call Toll-Free Helpline 1967.";

      if (promptText.includes('rice') || promptText.includes('quota') || promptText.includes('free')) {
        replyText = "🌾 **Rice Entitlement**: Pink (PHH) cardholders are entitled to 25 kg free subsidy rice per month. Yellow (AAY) cards receive 35 kg free rice per month.";
      } else if (promptText.includes('pink') || promptText.includes('phh') || promptText.includes('yellow') || promptText.includes('card')) {
        replyText = "🎴 **Card Categories**: \n- 🟡 **Yellow (AAY)**: Ultra-poor households (35kg free grain)\n- 🔴 **Pink (PHH)**: Priority Households (BPL)\n- 🔵 **Blue (NPS)**: Non-priority subsidy (APL)\n- ⚪ **White (NPNS)**: Non-subsidized";
      } else if (promptText.includes('malayalam') || promptText.includes('നമസ്കാരം') || promptText.includes('റേഷൻ')) {
        replyText = "നമസ്കാരം! ഡിജിറേഷൻ സഹായകേന്ദ്രത്തിലേക്ക് സ്വാഗതം. നിങ്ങളുടെ റേഷൻ കാർഡ് ക്വോട്ട, കാർഡ് വിഭാഗം (മഞ്ഞ, പിങ്ക്, നീല, വെള്ള) വിവരങ്ങൾ അറിയാൻ ഈ ആപ്പ് ഉപയോഗിക്കാം.";
      } else if (promptText.includes('timing') || promptText.includes('time') || promptText.includes('open') || promptText.includes('shop')) {
        replyText = "⏰ **Fair Price Shop Timings**: FPS outlets in Kerala operate from 8:00 AM - 1:00 PM in the morning and 3:00 PM - 7:00 PM in the evening.";
      }

      setMessages((prev) => [...prev, { sender: 'bot', text: replyText }]);
    }, 800);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center space-x-2 px-4 py-3 rounded-full bg-gradient-to-tr from-emerald-700 via-emerald-600 to-amber-500 text-white font-extrabold shadow-2xl hover:scale-105 transition-all text-sm group border border-white/30"
        >
          <Bot className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          <span>DigiRation AI Helpdesk</span>
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
        </button>
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 w-80 sm:w-96 flex flex-col h-[480px] animate-in zoom-in-95 duration-200 overflow-hidden">
          
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-emerald-800 to-emerald-700 text-white flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-xl bg-white/20 backdrop-blur-md">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="text-sm font-extrabold">DigiRation AI Assistant</h4>
                <p className="text-[10px] text-emerald-200 font-medium">Bilingual Support (English / മലയാളം)</p>
              </div>
            </div>

            <button onClick={() => setIsOpen(false)} className="p-1 rounded-lg text-emerald-200 hover:bg-white/10">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50 dark:bg-slate-900/50 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'bot' && (
                  <div className="w-6 h-6 rounded-full bg-emerald-700 text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                    AI
                  </div>
                )}

                <div
                  className={`p-3 rounded-2xl max-w-[80%] leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-emerald-700 text-white rounded-tr-none font-medium'
                      : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-200 dark:border-slate-700 shadow-sm'
                  }`}
                >
                  <p className="whitespace-pre-line">{m.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Action Chips */}
          <div className="px-3 py-2 bg-slate-100 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-700 flex gap-1.5 overflow-x-auto text-[10px]">
            <button
              onClick={() => setInput('What is Pink Card quota?')}
              className="px-2 py-1 rounded-lg bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-600 shrink-0 hover:bg-emerald-50"
            >
              Pink Card Quota
            </button>
            <button
              onClick={() => setInput('FPS shop timing')}
              className="px-2 py-1 rounded-lg bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-600 shrink-0 hover:bg-emerald-50"
            >
              Shop Timings
            </button>
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-3 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex gap-2">
            <input
              type="text"
              placeholder="Ask a question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-emerald-500 outline-none"
            />
            <button
              type="submit"
              className="p-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold shadow-md"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </div>
  );
};

export default AIChatbot;

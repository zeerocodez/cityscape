import React, { useState, useRef, useEffect } from "react";
import { Sparkles, X, Send, Bot, User, Building2, ArrowRight } from "lucide-react";
import { Property, Currency } from "../types";
import { MOCK_PROPERTIES } from "../data/mockData";
import { formatPrice } from "../utils/formatters";

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  currency: Currency;
  onSelectProperty: (property: Property) => void;
}

interface Message {
  id: string;
  sender: "ai" | "user";
  text: string;
  recommendedProperties?: Property[];
}

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({
  isOpen,
  onClose,
  currency,
  onSelectProperty,
}) => {
  if (!isOpen) return null;

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "msg-1",
      sender: "ai",
      text: "Welcome to Cityscape AI Concierge! I am your private AI property advisor for CITYSCAPE LUXURY PROPERTIES. How may I assist your property acquisition or investment strategy today?",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input.trim();
    setInput("");

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: userText,
    };

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const response = await fetch("/api/ai/concierge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: userText,
        }),
      });

      const data = await response.json();

      // Find matching properties in our database based on keywords in user prompt or response
      const matched = MOCK_PROPERTIES.filter((p) => {
        const query = userText.toLowerCase();
        return (
          query.includes(p.city.toLowerCase()) ||
          query.includes(p.type.toLowerCase()) ||
          query.includes(p.status.toLowerCase()) ||
          p.features.some((f) => query.includes(f.toLowerCase()))
        );
      }).slice(0, 2);

      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: data.reply || "I am analyzing our prime portfolio for you. Here are our top recommendations.",
        recommendedProperties: matched.length > 0 ? matched : [MOCK_PROPERTIES[0], MOCK_PROPERTIES[1]],
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: "ai",
          text: "Welcome to Cityscape. I am connecting to our live property index. Please feel free to call CEO Akracy Akra at +234 8102889090 for immediate VIP assistance.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const samplePrompts = [
    "Find me a waterfront mansion in Lagos",
    "Show luxury penthouses in Abuja with skyline view",
    "Commercial towers in Victoria Island with high yield",
    "Golf estate villas in Port Harcourt",
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full h-[650px] max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 relative overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-blue-950 text-white p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md">
              <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base">Cityscape AI Concierge</h3>
                <span className="text-[10px] bg-blue-600 text-white px-2 py-0.5 rounded font-extrabold uppercase">
                  Gemini 3.6
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Personalized Luxury Property & Investment Assistant
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat History */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-slate-50/50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {msg.sender === "ai" && (
                <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0 mt-1">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed ${
                  msg.sender === "user"
                    ? "bg-blue-600 text-white rounded-tr-none font-medium"
                    : "bg-white text-slate-800 border border-slate-200 rounded-tl-none shadow-xs"
                }`}
              >
                <p className="whitespace-pre-line">{msg.text}</p>

                {/* Property Card Recommendation Preview */}
                {msg.recommendedProperties && msg.recommendedProperties.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
                    <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-widest block">
                      Recommended Matches:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {msg.recommendedProperties.map((p) => (
                        <div
                          key={p.id}
                          onClick={() => {
                            onSelectProperty(p);
                            onClose();
                          }}
                          className="bg-slate-50 hover:bg-blue-50 border border-slate-200 rounded-xl p-2.5 flex items-center gap-2 cursor-pointer transition-colors"
                        >
                          <img
                            src={p.images[0]}
                            alt={p.title}
                            className="w-12 h-12 rounded-lg object-cover shrink-0"
                          />
                          <div className="overflow-hidden">
                            <h5 className="font-bold text-slate-900 truncate text-[11px]">
                              {p.title}
                            </h5>
                            <span className="text-[10px] text-blue-600 font-bold block">
                              {formatPrice(p.priceUSD, currency)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {msg.sender === "user" && (
                <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3 text-slate-500 text-xs py-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center animate-pulse">
                <Bot className="w-4 h-4" />
              </div>
              <span className="animate-pulse">Consulting Cityscape Intelligence database...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Queries */}
        <div className="px-4 py-2 bg-white border-t border-slate-100 flex items-center gap-2 overflow-x-auto text-xs">
          <span className="text-slate-400 text-[10px] font-bold uppercase shrink-0">Try:</span>
          {samplePrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => {
                setInput(prompt);
              }}
              className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-blue-50 hover:text-blue-600 text-slate-600 text-[11px] whitespace-nowrap transition-colors cursor-pointer shrink-0"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-4 bg-white border-t border-slate-100 flex gap-2">
          <input
            type="text"
            placeholder="Ask AI Concierge about luxury homes, locations, prices..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-slate-100 text-slate-900 text-xs px-4 py-3 rounded-xl focus:outline-hidden focus:border-blue-600 border border-transparent"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white rounded-xl text-xs font-bold flex items-center justify-center transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

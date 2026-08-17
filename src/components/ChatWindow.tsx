import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  RotateCcw,
  Sparkles,
  BookOpen,
  Mic,
  MicOff,
  ChevronDown,
  Info
} from 'lucide-react';
import { ChatMessage, QuickPrompt } from '../types/chat';
import { ChatMessageItem } from './ChatMessageItem';
import { generateLocalResponse, extractActions, matchFaq, isEmergencyQuery } from '../utils/faqEngine';

interface ChatWindowProps {
  onOpenFaqExplorer: () => void;
  onOpenEmergency: () => void;
  externalQuery?: string | null;
  onClearExternalQuery?: () => void;
}

const INITIAL_QUICK_PROMPTS: QuickPrompt[] = [
  {
    id: 'services',
    icon: '🩺',
    label: 'What services do you offer?',
    query: 'What services does Maroochydore Road Veterinary Surgery offer?',
    category: 'services'
  },
  {
    id: 'booking',
    icon: '📅',
    label: 'How do I book an appointment?',
    query: 'How do I book an appointment?',
    category: 'booking'
  },
  {
    id: 'hours',
    icon: '⏰',
    label: 'What are your opening hours?',
    query: 'What are your opening hours?',
    category: 'hours'
  },
  {
    id: 'prepare',
    icon: '🐕',
    label: 'What should I know before bringing my pet in?',
    query: 'What should I know before bringing my pet in?',
    category: 'visit'
  },
  {
    id: 'emergency',
    icon: '🚨',
    label: 'What do I do in an emergency?',
    query: 'What do I do in an emergency?',
    category: 'emergency'
  },
  {
    id: 'vaccines',
    icon: '💉',
    label: 'What vaccinations do you offer?',
    query: 'What vaccinations do you offer?',
    category: 'wellness'
  },
  {
    id: 'dental',
    icon: '🦷',
    label: 'Do you offer dental care?',
    query: 'Do you offer dental care?',
    category: 'services'
  },
  {
    id: 'records',
    icon: '🐾',
    label: 'Can I access pet records online?',
    query: 'Can I access my pet\'s records online?',
    category: 'booking'
  }
];

export const ChatWindow: React.FC<ChatWindowProps> = ({
  onOpenFaqExplorer,
  onOpenEmergency,
  externalQuery,
  onClearExternalQuery
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'bot',
      text: "Hello! Welcome to Maroochydore Road Veterinary Surgery. I can help with information about our vaccinations, surgeries, opening hours, dental care, and more. What would you like to know?",
      timestamp: new Date(),
      suggestedFollowUps: [
        "What services does Maroochydore Road Veterinary Surgery offer?",
        "How do I book an appointment?",
        "What are your opening hours?",
        "What should I know before bringing my pet in?"
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Handle external query injected from FAQ modal or header
  useEffect(() => {
    if (externalQuery) {
      handleSendMessage(externalQuery);
      if (onClearExternalQuery) onClearExternalQuery();
    }
  }, [externalQuery]);

  // Speech Recognition setup if supported
  const handleVoiceInput = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert('Voice recognition is not supported in this browser.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-AU';

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInputValue(transcript);
          handleSendMessage(transcript);
        }
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognition.start();
    } catch (err) {
      console.error(err);
      setIsListening(false);
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputValue).trim();
    if (!query || isLoading) return;

    // Append user message
    const userMsg: ChatMessage = {
      id: 'user-' + Date.now(),
      sender: 'user',
      text: query,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Call server /api/chat
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          messages: [...messages, userMsg].map((m) => ({
            sender: m.sender,
            text: m.text
          }))
        })
      });

      const data = await response.json();

      if (data && data.text && !data.useLocalFallback) {
        // Successful response from server-side Gemini
        const { item: matchedFaq } = matchFaq(query);
        const actions = extractActions(data.text, matchedFaq);
        const isEmergency = isEmergencyQuery(query);

        const botMsg: ChatMessage = {
          id: 'bot-' + Date.now(),
          sender: 'bot',
          text: data.text,
          timestamp: new Date(),
          matchedFaq: matchedFaq || undefined,
          actions,
          suggestedFollowUps: matchedFaq?.suggestedFollowUps || [
            "How do I book an appointment?",
            "What are your opening hours?",
            "What services do you offer?"
          ],
          isEmergencyAlert: isEmergency,
          isFallback: data.text.includes("I don't have that information on hand")
        };

        setMessages((prev) => [...prev, botMsg]);
      } else {
        // Use verified fallback engine
        const fallbackMsg = generateLocalResponse(query);
        setMessages((prev) => [...prev, fallbackMsg]);
      }
    } catch (error) {
      console.warn('Network issue calling /api/chat, applying local FAQ matching:', error);
      const fallbackMsg = generateLocalResponse(query);
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: 'welcome-' + Date.now(),
        sender: 'bot',
        text: "Chat cleared. Hello! Welcome to Maroochydore Road Veterinary Surgery. How can I help you and your pet today?",
        timestamp: new Date(),
        suggestedFollowUps: [
          "What services does Maroochydore Road Veterinary Surgery offer?",
          "How do I book an appointment?",
          "What are your opening hours?",
          "What should I know before bringing my pet in?"
        ]
      }
    ]);
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-2 flex flex-col">
      {/* Main Sleek Chatbot Card */}
      <div className="w-full bg-white rounded-2xl shadow-xl border border-[#DCD3C1] flex flex-col overflow-hidden h-[540px] sm:h-[580px] transition-all">
        {/* Sleek Header */}
        <div className="bg-[#2E6E7E] px-6 py-3.5 flex items-center justify-between shrink-0 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-white font-medium text-sm">
              Clinic Assistant (Online)
            </span>
          </div>

          {/* Action Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenFaqExplorer}
              className="flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
              title="Open full FAQ directory"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Browse FAQs</span>
            </button>

            <button
              onClick={handleResetChat}
              className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              title="Reset conversation"
              aria-label="Reset conversation"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Chat Feed Body */}
        <div className="flex-grow p-5 sm:p-6 overflow-y-auto bg-gray-50 flex flex-col gap-4 custom-scrollbar">
          {/* Quick Prompts Panel */}
          {messages.length <= 2 && (
            <div className="p-3.5 rounded-xl bg-[#F4EFE6]/70 border border-[#DCD3C1]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-[#2E6E7E] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#2E6E7E]" />
                  <span>Popular Questions</span>
                </span>
                <button
                  onClick={onOpenFaqExplorer}
                  className="text-xs text-[#2E6E7E] hover:underline font-semibold flex items-center gap-0.5"
                >
                  <span>View all 21</span>
                  <ChevronDown className="w-3 h-3 -rotate-90" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {INITIAL_QUICK_PROMPTS.slice(0, 6).map((prompt) => (
                  <button
                    key={prompt.id}
                    onClick={() => handleSendMessage(prompt.query)}
                    className="flex items-center gap-2 text-left p-2 rounded-lg bg-white hover:bg-[#F4EFE6] border border-[#DCD3C1] text-gray-700 text-xs font-medium shadow-2xs transition-all active:scale-98 cursor-pointer"
                  >
                    <span className="text-sm">{prompt.icon}</span>
                    <span className="truncate">{prompt.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Render All Chat Messages */}
          {messages.map((msg) => (
            <ChatMessageItem
              key={msg.id}
              message={msg}
              onSelectSuggestion={(suggestion) => handleSendMessage(suggestion)}
            />
          ))}

          {/* Typing Indicator */}
          {isLoading && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[#2E6E7E] flex items-center justify-center text-white text-xs shrink-0 font-bold">
                MV
              </div>
              <div className="bg-white p-3.5 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 flex items-center gap-2 text-xs text-gray-500">
                <div className="flex gap-1 items-center">
                  <span className="w-2 h-2 rounded-full bg-[#2E6E7E] animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="w-2 h-2 rounded-full bg-[#2E6E7E] animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="w-2 h-2 rounded-full bg-[#2E6E7E] animate-bounce"></span>
                </div>
                <span className="text-[#2E6E7E] font-medium ml-1">
                  Checking clinic knowledge base...
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Sleek Input Footer */}
        <div className="p-4 bg-white border-t border-gray-100 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex gap-2 items-center bg-[#F8F9FA] border border-gray-200 rounded-full px-4 py-1.5 focus-within:border-[#2E6E7E] focus-within:bg-white transition-all shadow-inner"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask a question about our clinic, services, or hours..."
              disabled={isLoading}
              className="flex-grow bg-transparent border-none outline-none text-sm py-1.5 text-gray-800 placeholder:text-gray-400"
            />

            {/* Mic Voice Input Button */}
            <button
              type="button"
              onClick={handleVoiceInput}
              className={`p-1.5 rounded-full transition-colors ${
                isListening
                  ? 'bg-red-500 text-white animate-pulse'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
              title={isListening ? 'Listening...' : 'Speak question'}
            >
              {isListening ? (
                <MicOff className="w-4 h-4" />
              ) : (
                <Mic className="w-4 h-4" />
              )}
            </button>

            {/* Send Button */}
            <button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              className={`bg-[#2E6E7E] text-white p-2 rounded-full hover:bg-[#245864] transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0`}
              title="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Bottom Hint */}
          <div className="flex items-center justify-between text-[11px] text-gray-400 px-3 pt-2">
            <span className="flex items-center gap-1 truncate">
              <Info className="w-3 h-3 text-[#2E6E7E] shrink-0" />
              <span>Answers strictly grounded in official clinic FAQs.</span>
            </span>
            <button
              type="button"
              onClick={onOpenEmergency}
              className="text-red-600 hover:underline font-medium shrink-0 ml-2"
            >
              Emergency info
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

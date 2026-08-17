import React, { useState } from 'react';
import { Copy, Check, Volume2, VolumeX, ExternalLink, Phone, Calendar, AlertTriangle, ShieldCheck, MapPin } from 'lucide-react';
import { ChatMessage, ActionButton } from '../types/chat';

interface ChatMessageItemProps {
  message: ChatMessage;
  onSelectSuggestion?: (suggestion: string) => void;
}

export const ChatMessageItem: React.FC<ChatMessageItemProps> = ({
  message,
  onSelectSuggestion
}) => {
  const isBot = message.sender === 'bot';
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSpeak = () => {
    if (!('speechSynthesis' in window)) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const cleanText = message.text.replace(/https?:\/\/[^\s]+/g, '').replace(/\(07\) 5443 2099/g, '07 5443 2099');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 0.95;
    utterance.pitch = 1.02;
    
    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find(v => (v.lang.includes('en-AU') || v.lang.includes('en-GB') || v.lang.includes('en-US')) && !v.name.includes('Bad'));
    if (englishVoice) {
      utterance.voice = englishVoice;
    }

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const renderActionIcon = (type: ActionButton['type']) => {
    switch (type) {
      case 'booking':
        return <Calendar className="w-3.5 h-3.5 text-white" />;
      case 'phone':
        return <Phone className="w-3.5 h-3.5 text-white" />;
      case 'emergency':
        return <AlertTriangle className="w-3.5 h-3.5 text-white" />;
      case 'portal':
        return <ShieldCheck className="w-3.5 h-3.5 text-white" />;
      case 'map':
        return <MapPin className="w-3.5 h-3.5 text-white" />;
      default:
        return <ExternalLink className="w-3.5 h-3.5 text-white" />;
    }
  };

  const getActionButtonStyle = (type: ActionButton['type']) => {
    switch (type) {
      case 'booking':
        return 'bg-[#2E6E7E] hover:bg-[#245864] text-white shadow-2xs';
      case 'emergency':
        return 'bg-red-600 hover:bg-red-700 text-white shadow-2xs animate-pulse-subtle';
      case 'phone':
        return 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-2xs';
      case 'portal':
        return 'bg-[#193f49] hover:bg-[#245864] text-white shadow-2xs';
      default:
        return 'bg-gray-700 hover:bg-gray-800 text-white shadow-2xs';
    }
  };

  // Convert raw text links and phone numbers in answer into clickable formatted spans
  const formatMessageText = (text: string) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const phoneRegex = /(\(07\)\s*5443\s*2099)/g;

    const parts = text.split('\n');
    return parts.map((line, i) => {
      const isBullet = line.trim().startsWith('-') || line.trim().startsWith('•');
      const cleanLine = isBullet ? line.trim().substring(1).trim() : line;

      const formattedLine = cleanLine.split(urlRegex).map((subpart, j) => {
        if (subpart.match(urlRegex)) {
          return (
            <a
              key={j}
              href={subpart}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#2E6E7E] hover:underline break-all"
            >
              <span>{subpart}</span>
              <ExternalLink className="w-3 h-3 inline shrink-0" />
            </a>
          );
        }
        return subpart.split(phoneRegex).map((phonePart, k) => {
          if (phonePart.match(phoneRegex)) {
            return (
              <a
                key={k}
                href="tel:0754432099"
                className="inline-flex items-center gap-1 font-semibold text-[#2E6E7E] hover:underline"
              >
                <Phone className="w-3 h-3 inline" />
                <span>{phonePart}</span>
              </a>
            );
          }
          return phonePart;
        });
      });

      if (isBullet) {
        return (
          <li key={i} className="ml-4 list-disc text-gray-700 my-0.5">
            {formattedLine}
          </li>
        );
      }

      return (
        <p key={i} className={i > 0 ? "mt-1.5" : ""}>
          {formattedLine}
        </p>
      );
    });
  };

  return (
    <div className={`flex flex-col gap-1.5 ${isBot ? 'items-start' : 'items-end self-end'} w-full`}>
      <div className={`flex items-start gap-3 max-w-[88%] sm:max-w-[80%] ${isBot ? 'flex-row' : 'flex-row-reverse'}`}>
        {/* Avatar */}
        <div
          className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow-2xs ${
            isBot
              ? 'bg-[#2E6E7E] text-white'
              : 'bg-[#DCD3C1] text-[#2E6E7E]'
          }`}
          title={isBot ? "Maroochydore Vet Assistant" : "You"}
        >
          {isBot ? 'MV' : 'YOU'}
        </div>

        {/* Bubble */}
        <div className="flex flex-col">
          <div
            className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm transition-all ${
              isBot
                ? message.isEmergencyAlert
                  ? 'bg-red-50/90 border border-red-200 text-gray-900 rounded-tl-none'
                  : message.isFallback
                  ? 'bg-amber-50/80 border border-amber-200 text-gray-900 rounded-tl-none'
                  : 'bg-white border border-gray-100 text-gray-800 rounded-tl-none'
                : 'bg-[#2E6E7E] text-white rounded-tr-none'
            }`}
          >
            {/* Emergency Warning Banner */}
            {isBot && message.isEmergencyAlert && (
              <div className="flex items-center gap-2 mb-2 p-2 rounded-lg bg-red-100 text-red-800 text-xs font-semibold">
                <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                <span>Urgent Emergency Notice</span>
              </div>
            )}

            {/* Message Body */}
            <div className="whitespace-normal break-words text-sm">
              {isBot ? formatMessageText(message.text) : message.text}
            </div>

            {/* Action Buttons */}
            {isBot && message.actions && message.actions.length > 0 && (
              <div className="mt-3.5 pt-3 border-t border-gray-100 flex flex-wrap gap-2">
                {message.actions.map((action, idx) => (
                  <a
                    key={idx}
                    href={action.url}
                    target={action.url.startsWith('http') ? '_blank' : undefined}
                    rel={action.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-transform active:scale-95 ${getActionButtonStyle(
                      action.type
                    )}`}
                  >
                    {renderActionIcon(action.type)}
                    <span>{action.label}</span>
                    {action.url.startsWith('http') && (
                      <ExternalLink className="w-3 h-3 opacity-80" />
                    )}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Bot Message Utilities (Copy & Listen) */}
          {isBot && (
            <div className="flex items-center gap-2 mt-1 px-1 text-gray-400">
              <button
                onClick={handleCopy}
                className="p-1 rounded-md hover:text-gray-600 hover:bg-gray-100 transition-colors text-xs flex items-center gap-1"
                title="Copy response"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-600" />
                    <span className="text-[10px] text-emerald-600 font-medium">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span className="text-[10px]">Copy</span>
                  </>
                )}
              </button>

              {'speechSynthesis' in window && (
                <button
                  onClick={handleSpeak}
                  className={`p-1 rounded-md hover:text-gray-600 hover:bg-gray-100 transition-colors text-xs flex items-center gap-1 ${
                    isSpeaking ? 'text-[#2E6E7E] font-medium' : ''
                  }`}
                  title={isSpeaking ? "Stop speaking" : "Listen to answer"}
                >
                  {isSpeaking ? (
                    <>
                      <VolumeX className="w-3 h-3 text-[#2E6E7E] animate-pulse" />
                      <span className="text-[10px] text-[#2E6E7E]">Stop</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3 h-3" />
                      <span className="text-[10px]">Listen</span>
                    </>
                  )}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Suggested Follow-up Chips */}
      {isBot && message.suggestedFollowUps && message.suggestedFollowUps.length > 0 && onSelectSuggestion && (
        <div className="ml-11 mt-1 mb-2 flex flex-wrap gap-1.5 max-w-[85%]">
          <span className="text-[11px] font-medium text-gray-500 self-center mr-1">
            Suggested:
          </span>
          {message.suggestedFollowUps.map((suggestion, idx) => (
            <button
              key={idx}
              onClick={() => onSelectSuggestion(suggestion)}
              className="text-xs bg-white hover:bg-[#F4EFE6] border border-[#DCD3C1] text-[#2E6E7E] font-medium px-3 py-1 rounded-full transition-all hover:scale-101 active:scale-98 text-left cursor-pointer shadow-2xs"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

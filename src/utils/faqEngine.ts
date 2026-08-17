import { FAQ_DATA, CLINIC_INFO, FALLBACK_MESSAGE, FaqItem } from '../data/faqData';
import { ActionButton, ChatMessage } from '../types/chat';

// Detect emergency intent
export function isEmergencyQuery(query: string): boolean {
  const lower = query.toLowerCase();
  const emergencyKeywords = [
    'emergency', 'urgent', 'dying', 'bleeding', 'hit by car', 'poison',
    'choking', 'unconscious', 'seizure', 'collapse', 'cannot breathe',
    'difficulty breathing', 'after hours', 'after-hours', 'open now', 'critical'
  ];
  return emergencyKeywords.some(keyword => lower.includes(keyword));
}

// Intelligent FAQ matcher
export function matchFaq(query: string): { item: FaqItem | null; confidence: number } {
  const lower = query.toLowerCase().trim();
  
  if (!lower) {
    return { item: null, confidence: 0 };
  }

  // Exact question match
  for (const faq of FAQ_DATA) {
    if (faq.question.toLowerCase() === lower || lower.includes(faq.question.toLowerCase())) {
      return { item: faq, confidence: 1.0 };
    }
  }

  // Check specific high-priority mappings
  if (lower.includes('emergency') || lower.includes('after hours') || lower.includes('urgent') || lower.includes('tanawha')) {
    const item = FAQ_DATA.find(f => f.id === 16);
    if (item) return { item, confidence: 0.95 };
  }
  if (lower.includes('book') || lower.includes('appointment') || lower.includes('schedule') || lower.includes('see a vet')) {
    const item = FAQ_DATA.find(f => f.id === 13);
    if (item) return { item, confidence: 0.95 };
  }
  if (lower.includes('hour') || lower.includes('open') || lower.includes('closing') || lower.includes('weekend') || lower.includes('saturday')) {
    const item = FAQ_DATA.find(f => f.id === 14);
    if (item) return { item, confidence: 0.95 };
  }
  if (lower.includes('where') || lower.includes('address') || lower.includes('located') || lower.includes('location') || lower.includes('directions')) {
    const item = FAQ_DATA.find(f => f.id === 15);
    if (item) return { item, confidence: 0.95 };
  }
  if (lower.includes('price') || lower.includes('cost') || lower.includes('how much') || lower.includes('quote') || lower.includes('fee')) {
    const item = FAQ_DATA.find(f => f.id === 19);
    if (item) return { item, confidence: 0.95 };
  }
  if (lower.includes('insurance') || lower.includes('pet insurance') || lower.includes('claim')) {
    const item = FAQ_DATA.find(f => f.id === 18);
    if (item) return { item, confidence: 0.95 };
  }
  if (lower.includes('record') || lower.includes('portal') || lower.includes('history') || lower.includes('pawsapp')) {
    const item = FAQ_DATA.find(f => f.id === 21);
    if (item) return { item, confidence: 0.95 };
  }
  if (lower.includes('bring') || lower.includes('leash') || lower.includes('carrier') || lower.includes('drop off') || lower.includes('drop-off') || lower.includes('prepare')) {
    const item = FAQ_DATA.find(f => f.id === 20);
    if (item) return { item, confidence: 0.95 };
  }
  if (lower.includes('vaccin') || lower.includes('immunis') || lower.includes('immuniz') || lower.includes('shots')) {
    const item = FAQ_DATA.find(f => f.id === 11);
    if (item) return { item, confidence: 0.95 };
  }
  if (lower.includes('dent') || lower.includes('teeth') || lower.includes('tooth') || lower.includes('cleaning')) {
    const item = FAQ_DATA.find(f => f.id === 3);
    if (item) return { item, confidence: 0.95 };
  }
  if (lower.includes('surg') || lower.includes('operation') || lower.includes('anesthesia') || lower.includes('desex')) {
    const item = FAQ_DATA.find(f => f.id === 2);
    if (item) return { item, confidence: 0.95 };
  }
  if (lower.includes('microchip') || lower.includes('chip') || lower.includes('id')) {
    const item = FAQ_DATA.find(f => f.id === 5);
    if (item) return { item, confidence: 0.95 };
  }
  if (lower.includes('flea') || lower.includes('tick')) {
    const item = FAQ_DATA.find(f => f.id === 7);
    if (item) return { item, confidence: 0.95 };
  }
  if (lower.includes('pharmacy') || lower.includes('medicat') || lower.includes('prescription')) {
    const item = FAQ_DATA.find(f => f.id === 6);
    if (item) return { item, confidence: 0.95 };
  }
  if (lower.includes('diet') || lower.includes('nutrit') || lower.includes('food') || lower.includes('feed')) {
    const item = FAQ_DATA.find(f => f.id === 8);
    if (item) return { item, confidence: 0.95 };
  }
  if (lower.includes('behav') || lower.includes('bark') || lower.includes('scratch') || lower.includes('chew') || lower.includes('aggress')) {
    const item = FAQ_DATA.find(f => f.id === 9);
    if (item) return { item, confidence: 0.95 };
  }
  if (lower.includes('groom') || lower.includes('bath') || lower.includes('wash')) {
    const item = FAQ_DATA.find(f => f.id === 10);
    if (item) return { item, confidence: 0.95 };
  }
  if (lower.includes('travel') || lower.includes('overseas') || lower.includes('export') || lower.includes('abroad')) {
    const item = FAQ_DATA.find(f => f.id === 12);
    if (item) return { item, confidence: 0.95 };
  }
  if (lower.includes('diagnost') || lower.includes('xray') || lower.includes('x-ray') || lower.includes('ultrasound') || lower.includes('lab') || lower.includes('blood')) {
    const item = FAQ_DATA.find(f => f.id === 4);
    if (item) return { item, confidence: 0.95 };
  }
  if (lower.includes('payment') || lower.includes('pay') || lower.includes('eftpos') || lower.includes('card') || lower.includes('cash')) {
    const item = FAQ_DATA.find(f => f.id === 17);
    if (item) return { item, confidence: 0.95 };
  }
  if (lower.includes('service') || lower.includes('offer') || lower.includes('treat') || lower.includes('what do you do')) {
    const item = FAQ_DATA.find(f => f.id === 1);
    if (item) return { item, confidence: 0.95 };
  }

  // Token-based keyword scoring
  const queryTokens = lower.split(/\W+/).filter(t => t.length > 2);
  let bestMatch: FaqItem | null = null;
  let highestScore = 0;

  for (const faq of FAQ_DATA) {
    let score = 0;
    const faqTokens = (faq.question + " " + faq.keywords.join(" ") + " " + faq.answer).toLowerCase();
    
    for (const token of queryTokens) {
      if (faq.keywords.some(k => k.includes(token))) {
        score += 3;
      }
      if (faq.question.toLowerCase().includes(token)) {
        score += 2;
      }
      if (faqTokens.includes(token)) {
        score += 1;
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = faq;
    }
  }

  if (bestMatch && highestScore >= 3) {
    return { item: bestMatch, confidence: Math.min(highestScore / 10, 0.9) };
  }

  return { item: null, confidence: 0 };
}

// Extract relevant action buttons based on text or matched FAQ
export function extractActions(text: string, matchedFaq?: FaqItem | null): ActionButton[] {
  const actions: ActionButton[] = [];
  const lower = text.toLowerCase();

  if (lower.includes('pawsapp.com.au/ba') || lower.includes('book online') || lower.includes('book an appointment')) {
    actions.push({
      label: "📅 Book Appointment Online",
      url: CLINIC_INFO.bookingUrl,
      type: "booking"
    });
  }

  if (lower.includes('(07) 5443 2099') || lower.includes('call us') || lower.includes('call the clinic') || lower.includes('tel:')) {
    actions.push({
      label: "📞 Call (07) 5443 2099",
      url: `tel:${CLINIC_INFO.phoneRaw}`,
      type: "phone"
    });
  }

  if (lower.includes('animal emergency service') || lower.includes('emergency') || lower.includes('tanawha')) {
    actions.push({
      label: "🚨 Animal Emergency Service (Tanawha)",
      url: CLINIC_INFO.emergencyUrl,
      type: "emergency"
    });
  }

  if (lower.includes('pawsapp.com.au/d') || lower.includes('pet portal') || lower.includes('records online')) {
    actions.push({
      label: "🐾 Access Pet Portal",
      url: CLINIC_INFO.portalUrl,
      type: "portal"
    });
  }

  if (lower.includes('184 maroochydore road') || lower.includes('location') || lower.includes('directions')) {
    actions.push({
      label: "📍 View on Google Maps",
      url: CLINIC_INFO.mapUrl,
      type: "map"
    });
  }

  if (lower.includes('info@maroochyrdvet.com.au') || lower.includes('email us')) {
    actions.push({
      label: "✉️ Email Clinic",
      url: `mailto:${CLINIC_INFO.email}`,
      type: "email"
    });
  }

  // Add from matched FAQ if not duplicate
  if (matchedFaq && matchedFaq.actionLink) {
    const exists = actions.some(a => a.url === matchedFaq.actionLink?.url);
    if (!exists) {
      actions.push({
        label: matchedFaq.actionLink.label,
        url: matchedFaq.actionLink.url,
        type: matchedFaq.actionLink.type
      });
    }
  }

  return actions;
}

// Generate local fallback response when server is unavailable or offline
export function generateLocalResponse(query: string): ChatMessage {
  const isEmergency = isEmergencyQuery(query);
  const { item: matchedFaq } = matchFaq(query);

  let responseText = "";
  let isFallback = false;

  if (isEmergency && (!matchedFaq || matchedFaq.id === 16)) {
    const emergencyFaq = FAQ_DATA.find(f => f.id === 16)!;
    responseText = emergencyFaq.answer;
  } else if (matchedFaq) {
    responseText = matchedFaq.answer;
  } else {
    responseText = FALLBACK_MESSAGE;
    isFallback = true;
  }

  const actions = extractActions(responseText, matchedFaq);
  const suggestedFollowUps = matchedFaq?.suggestedFollowUps || [
    "What services do you offer?",
    "How do I book an appointment?",
    "What are your opening hours?",
    "What should I know before bringing my pet in?"
  ];

  return {
    id: 'bot-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
    sender: 'bot',
    text: responseText,
    timestamp: new Date(),
    matchedFaq: matchedFaq || undefined,
    actions,
    suggestedFollowUps,
    isEmergencyAlert: isEmergency,
    isFallback
  };
}

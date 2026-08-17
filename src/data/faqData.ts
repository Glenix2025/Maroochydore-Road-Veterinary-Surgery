export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  category: 'services' | 'appointments' | 'location-hours' | 'emergency' | 'policies' | 'wellness';
  keywords: string[];
  suggestedFollowUps?: string[];
  actionLink?: {
    label: string;
    url: string;
    type: 'booking' | 'portal' | 'phone' | 'emergency' | 'email' | 'map';
  };
}

export const CLINIC_INFO = {
  name: "Maroochydore Road Veterinary Surgery",
  tagline: "More than a veterinary clinic",
  address: "184 Maroochydore Road, Maroochydore, QLD 4558",
  phone: "(07) 5443 2099",
  phoneRaw: "0754432099",
  email: "info@maroochyrdvet.com.au",
  bookingUrl: "https://pawsapp.com.au/ba?cid=5554",
  portalUrl: "https://pawsapp.com.au/d?cid=5554",
  emergencyUrl: "https://animalemergencyservice.com.au/aes_location/animal-emergency-service-tanawha/",
  mapUrl: "https://maps.google.com/?q=184+Maroochydore+Road,+Maroochydore+QLD+4558",
  hours: {
    weekdays: "Monday to Friday: 8:30am to 5:00pm",
    saturday: "Saturday: 8:30am to 12:30pm",
    sunday: "Closed Sunday"
  },
  logoColor: "https://maroochyrdvet.com.au/wp-content/uploads/2024/02/logo-xl.png",
  logoWhite: "https://maroochyrdvet.com.au/wp-content/uploads/2024/02/logo-white.png"
};

export const FAQ_DATA: FaqItem[] = [
  {
    id: 1,
    question: "What services does Maroochydore Road Veterinary Surgery offer?",
    answer: "We offer a wide range of veterinary services including diagnostic and therapeutic services, surgical services, anesthesia, internal medicine, radiology, electrocardiography, dentistry, in-house laboratory testing, microchip identification, a full pharmacy, individualized flea control programs, dietary counseling, behavioral counseling, grooming and bathing, emergency care, vaccination, and overseas export assistance.",
    category: "services",
    keywords: ["services", "treatment", "care", "offer", "diagnostic", "therapeutic", "surgery", "dentistry", "grooming", "general services"],
    suggestedFollowUps: [
      "Do you perform surgery?",
      "Do you offer dental care?",
      "How do I book an appointment?"
    ]
  },
  {
    id: 2,
    question: "Do you perform surgery?",
    answer: "Yes. Our fully equipped surgical suite provides for a wide variety of surgical procedures, supported by safe modern anesthesia with vital signs monitored throughout by a qualified staff member.",
    category: "services",
    keywords: ["surgery", "surgical", "operation", "anesthesia", "procedures", "spay", "neuter", "desexing", "suite"],
    suggestedFollowUps: [
      "What should I know before bringing my pet in?",
      "How do I book an appointment?",
      "Do you offer dental care?"
    ]
  },
  {
    id: 3,
    question: "Do you offer dental care?",
    answer: "Yes. Our dental services include teeth cleaning and polishing, dental X-rays, tooth extractions, and oral surgery.",
    category: "services",
    keywords: ["dental", "teeth", "cleaning", "polishing", "x-ray", "extraction", "tooth", "mouth", "oral"],
    suggestedFollowUps: [
      "What services does Maroochydore Road Veterinary Surgery offer?",
      "How do I book an appointment?"
    ]
  },
  {
    id: 4,
    question: "Do you have on-site diagnostic equipment?",
    answer: "Yes. We have on-site digital X-ray, ultrasound, ECG, and in-house laboratory facilities for serum chemistry, hematology, serology, cytology, urinalysis, and parasite testing. We also use external commercial veterinary laboratories for specialized diagnostics.",
    category: "services",
    keywords: ["diagnostic", "equipment", "xray", "x-ray", "ultrasound", "ecg", "laboratory", "blood test", "urinalysis", "cytology", "parasite"],
    suggestedFollowUps: [
      "What services does Maroochydore Road Veterinary Surgery offer?",
      "What are your opening hours?"
    ]
  },
  {
    id: 5,
    question: "Can you microchip my pet?",
    answer: "Yes, we offer microchip identification for permanent pet ID.",
    category: "wellness",
    keywords: ["microchip", "chip", "identification", "pet id", "permanent id", "lost pet"],
    suggestedFollowUps: [
      "What vaccinations do you offer?",
      "How do I book an appointment?"
    ]
  },
  {
    id: 6,
    question: "Do you stock pet medications and prescription diets?",
    answer: "Yes, our pharmacy carries a complete inventory of pharmaceuticals, vitamins, shampoos, flea and tick control products, heartworm preventatives, and a full line of prescription diets.",
    category: "wellness",
    keywords: ["medication", "pharmacy", "prescription", "diets", "food", "flea", "tick", "heartworm", "shampoo", "vitamins"],
    suggestedFollowUps: [
      "Can you help with flea control?",
      "Do you offer nutrition advice?"
    ]
  },
  {
    id: 7,
    question: "Can you help with flea control?",
    answer: "Yes, we develop individualized flea control programs tailored to your pet and your home environment, and we'll advise on controlling fleas in your house, yard, and on your pet.",
    category: "wellness",
    keywords: ["flea", "fleas", "flea control", "ticks", "yard", "house fleas", "parasite prevention"],
    suggestedFollowUps: [
      "Do you stock pet medications and prescription diets?",
      "What services does Maroochydore Road Veterinary Surgery offer?"
    ]
  },
  {
    id: 8,
    question: "Do you offer nutrition advice?",
    answer: "Yes, we provide dietary counseling on your pet's nutritional needs at every life stage, including growth, weight maintenance, and performance.",
    category: "wellness",
    keywords: ["nutrition", "diet", "dietary", "counseling", "food", "weight", "growth", "feeding"],
    suggestedFollowUps: [
      "Do you stock pet medications and prescription diets?",
      "How do I book an appointment?"
    ]
  },
  {
    id: 9,
    question: "Can you help with behavioral issues like barking or aggression?",
    answer: "Yes, we offer behavioral counseling for issues such as excessive barking, chewing, spraying, scratching, digging, house soiling, and aggression.",
    category: "wellness",
    keywords: ["behavior", "behaviour", "barking", "chewing", "spraying", "scratching", "digging", "house soiling", "aggression", "anxiety"],
    suggestedFollowUps: [
      "How do I book an appointment?",
      "What services does Maroochydore Road Veterinary Surgery offer?"
    ]
  },
  {
    id: 10,
    question: "Do you offer grooming?",
    answer: "Yes, routine grooming and therapeutic bathing services are available.",
    category: "wellness",
    keywords: ["grooming", "bath", "bathing", "wash", "routine grooming", "haircut", "coat"],
    suggestedFollowUps: [
      "How do I book an appointment?",
      "What are your opening hours?"
    ]
  },
  {
    id: 11,
    question: "What vaccinations do you offer?",
    answer: "We offer vaccination plans to safeguard your pet's health with essential immunisations. For specific vaccination schedules for your pet, please contact the clinic directly.",
    category: "wellness",
    keywords: ["vaccination", "vaccine", "vaccines", "immunisation", "immunisations", "shots", "puppy shots", "kitten shots"],
    actionLink: {
      label: "Call (07) 5443 2099",
      url: "tel:0754432099",
      type: "phone"
    },
    suggestedFollowUps: [
      "What should I know before bringing my pet in?",
      "How do I book an appointment?"
    ]
  },
  {
    id: 12,
    question: "Can you help with overseas pet travel?",
    answer: "Yes, we help streamline the process of traveling abroad with your pet, handling vaccinations and paperwork.",
    category: "services",
    keywords: ["travel", "overseas", "export", "abroad", "relocation", "paperwork", "international", "flights"],
    suggestedFollowUps: [
      "What vaccinations do you offer?",
      "How do I book an appointment?"
    ]
  },
  {
    id: 13,
    question: "How do I book an appointment?",
    answer: "You can book online at https://pawsapp.com.au/ba?cid=5554, call us on (07) 5443 2099, or use the contact form on our website.",
    category: "appointments",
    keywords: ["book", "appointment", "booking", "schedule", "reserve", "consultation", "visit"],
    actionLink: {
      label: "Book Appointment Online",
      url: "https://pawsapp.com.au/ba?cid=5554",
      type: "booking"
    },
    suggestedFollowUps: [
      "What are your opening hours?",
      "What should I know before bringing my pet in?",
      "Where are you located?"
    ]
  },
  {
    id: 14,
    question: "What are your opening hours?",
    answer: "Monday to Friday 8:30am to 5:00pm, Saturday 8:30am to 12:30pm, closed Sunday.",
    category: "location-hours",
    keywords: ["hours", "opening hours", "open", "close", "times", "saturday", "weekend", "weekday", "schedule"],
    suggestedFollowUps: [
      "Where are you located?",
      "How do I book an appointment?",
      "What do I do in an emergency?"
    ]
  },
  {
    id: 15,
    question: "Where are you located?",
    answer: "184 Maroochydore Road, Maroochydore, QLD 4558.",
    category: "location-hours",
    keywords: ["located", "location", "address", "where", "directions", "map", "maroochydore road", "find you"],
    actionLink: {
      label: "Open in Google Maps",
      url: "https://maps.google.com/?q=184+Maroochydore+Road,+Maroochydore+QLD+4558",
      type: "map"
    },
    suggestedFollowUps: [
      "What are your opening hours?",
      "What should I know before bringing my pet in?"
    ]
  },
  {
    id: 16,
    question: "What do I do in an emergency?",
    answer: "Call us immediately on (07) 5443 2099. For after hours emergencies, contact the Animal Emergency Service Tanawha: https://animalemergencyservice.com.au/aes_location/animal-emergency-service-tanawha/",
    category: "emergency",
    keywords: ["emergency", "urgent", "critical", "after hours", "after-hours", "tanawha", "injured", "poison", "bleeding", "dying"],
    actionLink: {
      label: "Animal Emergency Service Tanawha",
      url: "https://animalemergencyservice.com.au/aes_location/animal-emergency-service-tanawha/",
      type: "emergency"
    },
    suggestedFollowUps: [
      "What are your opening hours?",
      "Where are you located?"
    ]
  },
  {
    id: 17,
    question: "What payment methods do you accept?",
    answer: "We accept Visa, MasterCard, eftpos, and cash. Full payment is required at the time services are rendered.",
    category: "policies",
    keywords: ["payment", "pay", "visa", "mastercard", "eftpos", "cash", "credit card", "debit card", "fees"],
    suggestedFollowUps: [
      "Do you accept pet insurance?",
      "Do you offer pricing for services online?"
    ]
  },
  {
    id: 18,
    question: "Do you accept pet insurance?",
    answer: "Please contact our clinic directly at (07) 5443 2099 or info@maroochyrdvet.com.au so our team can confirm details regarding your specific pet insurance provider and policy.",
    category: "policies",
    keywords: ["insurance", "pet insurance", "claim", "coverage", "gaponly", "medibank", "bow wow", "petplan", "hcf"],
    actionLink: {
      label: "Call (07) 5443 2099",
      url: "tel:0754432099",
      type: "phone"
    },
    suggestedFollowUps: [
      "What payment methods do you accept?",
      "Do you offer pricing for services online?"
    ]
  },
  {
    id: 19,
    question: "Do you offer pricing for services online?",
    answer: "Pricing is not published online as each pet's healthcare needs are unique. Please contact the clinic directly at (07) 5443 2099 or info@maroochyrdvet.com.au for a quote or consultation estimate.",
    category: "policies",
    keywords: ["pricing", "price", "cost", "quote", "how much", "consultation fee", "rates", "estimate", "desexing cost"],
    actionLink: {
      label: "Call (07) 5443 2099 for Quote",
      url: "tel:0754432099",
      type: "phone"
    },
    suggestedFollowUps: [
      "What payment methods do you accept?",
      "How do I book an appointment?"
    ]
  },
  {
    id: 20,
    question: "What should I know before bringing my pet in?",
    answer: "All dogs must be on a leash and properly controlled in the waiting area and exam rooms. All cats must be presented in an appropriate cat carrier or on a leash. All vaccinations should be up to date for the safety of all animals in our care. Drop-off appointments are also available if that's more convenient — bring your pet in the morning and we'll call you once the doctor has examined them.",
    category: "policies",
    keywords: ["bringing pet", "before visit", "leash", "cat carrier", "carrier", "waiting area", "drop-off", "drop off", "preparation", "rules"],
    suggestedFollowUps: [
      "What are your opening hours?",
      "How do I book an appointment?",
      "What vaccinations do you offer?"
    ]
  },
  {
    id: 21,
    question: "Can I access my pet's records online?",
    answer: "Yes, via our Pet Portal: https://pawsapp.com.au/d?cid=5554",
    category: "appointments",
    keywords: ["records", "pet records", "online portal", "pet portal", "history", "medical records", "access records", "log in"],
    actionLink: {
      label: "Open Pet Portal",
      url: "https://pawsapp.com.au/d?cid=5554",
      type: "portal"
    },
    suggestedFollowUps: [
      "How do I book an appointment?",
      "What are your opening hours?"
    ]
  }
];

export const FALLBACK_MESSAGE = "I don't have that information on hand — please contact the clinic directly at (07) 5443 2099 or info@maroochyrdvet.com.au so our team can help.";
export const EMERGENCY_WARNING = "If your pet is experiencing a medical emergency, please call us immediately at (07) 5443 2099. For after hours emergencies, please contact the Animal Emergency Service Tanawha.";

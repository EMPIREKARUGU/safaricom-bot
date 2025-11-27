export interface FAQ {
  question: string;
  answer: string;
  category: string;
}

export const faqData: FAQ[] = [
  {
    question: "How do I check my M-PESA balance?",
    answer: "To check your M-PESA balance, dial *334# and select option 6 (My Account), then option 3 (Account Balance). You'll receive an SMS with your current balance.",
    category: "M-PESA"
  },
  {
    question: "How can I reset my M-PESA PIN?",
    answer: "To reset your M-PESA PIN, dial *334# and select option 5 (Lipa na M-PESA), then option 3 (Change PIN). Follow the prompts to set your new PIN. You'll need your National ID number.",
    category: "M-PESA"
  },
  {
    question: "How do I send money via M-PESA?",
    answer: "To send money: dial *334#, select option 1 (Send Money), enter the recipient's phone number, enter the amount, enter your M-PESA PIN, and confirm the transaction.",
    category: "M-PESA"
  },
  {
    question: "What are the data bundles available?",
    answer: "Safaricom offers various data bundles. To view and purchase: dial *544# or use the MySafaricom app. Bundles range from daily (20MB - 1GB) to monthly packages (up to 100GB+).",
    category: "Data & Internet"
  },
  {
    question: "How do I check my airtime balance?",
    answer: "To check your airtime balance, dial *144# and select the balance inquiry option. You'll receive an SMS with your current balance.",
    category: "Airtime"
  },
  {
    question: "How can I contact customer care?",
    answer: "Contact Safaricom customer care by:\n- Calling 100 (from Safaricom line) or +254722000000\n- Visiting any Safaricom shop\n- Using the MySafaricom app chat\n- Twitter: @SafaricomCarePLCKE\n- Facebook: Safaricom Limited",
    category: "Support"
  },
  {
    question: "How do I activate 4G on my phone?",
    answer: "To activate 4G: Ensure you have a 4G-enabled phone and SIM card, dial *544# and follow prompts, or go to Settings > Mobile Networks > Preferred Network Type > Select 4G/LTE.",
    category: "Data & Internet"
  },
  {
    question: "How can I buy airtime for someone else?",
    answer: "To buy airtime for another number: dial *141# or send airtime by SMS typing 'SEND <amount> <phone number>' and sending to 141.",
    category: "Airtime"
  },
  {
    question: "What should I do if my SIM is blocked?",
    answer: "If your SIM is blocked, visit the nearest Safaricom shop with your original ID card for assistance. PUK codes can also be obtained by calling customer care at 100.",
    category: "Support"
  },
  {
    question: "How do I register for M-PESA?",
    answer: "To register for M-PESA, visit any Safaricom shop or M-PESA agent with your original National ID or passport. Registration is free and takes just a few minutes.",
    category: "M-PESA"
  }
];

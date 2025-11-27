import { MessageCircle, Smartphone, CreditCard, HelpCircle } from "lucide-react";

const suggestions = [
  { icon: CreditCard, text: "Check M-PESA balance", color: "text-primary" },
  { icon: Smartphone, text: "Buy data bundles", color: "text-accent" },
  { icon: MessageCircle, text: "Reset M-PESA PIN", color: "text-primary" },
  { icon: HelpCircle, text: "Contact customer care", color: "text-accent" },
];

interface WelcomeScreenProps {
  onSuggestionClick: (text: string) => void;
}

export const WelcomeScreen = ({ onSuggestionClick }: WelcomeScreenProps) => {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Welcome to Safaricom
        </h1>
        <p className="text-muted-foreground text-lg">
          How can I assist you today?
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl w-full">
        {suggestions.map((suggestion, index) => {
          const Icon = suggestion.icon;
          return (
            <button
              key={index}
              onClick={() => onSuggestionClick(suggestion.text)}
              className="flex items-center gap-3 p-4 rounded-2xl border-2 border-border bg-card hover:border-primary transition-all hover:shadow-md group"
            >
              <Icon className={`h-6 w-6 ${suggestion.color} group-hover:scale-110 transition-transform`} />
              <span className="text-left font-medium">{suggestion.text}</span>
            </button>
          );
        })}
      </div>

      <p className="mt-8 text-sm text-muted-foreground text-center">
        Ask me anything about M-PESA, data bundles, airtime, or support
      </p>
    </div>
  );
};

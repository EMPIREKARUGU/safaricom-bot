import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Send } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export const ChatInput = ({ onSend, disabled }: ChatInputProps) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSend(input.trim());
      setInput("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 p-4 bg-card border-t border-border">
      <Input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask me anything about Safaricom services..."
        disabled={disabled}
        className="flex-1 rounded-full border-2 focus-visible:ring-primary"
      />
      <Button
        type="submit"
        disabled={disabled || !input.trim()}
        size="icon"
        className="rounded-full h-10 w-10"
      >
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
};

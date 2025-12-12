import React, { useState, useRef, useEffect } from "react";
import { ChatMessage } from "@/components/ChatMessage";
import { ChatInput } from "@/components/ChatInput";
import { WelcomeScreen } from "@/components/WelcomeScreen";
import { Button } from "@/components/ui/button";
import { faqData } from "@/lib/faqData";
import { findBestMatch } from "@/lib/faqMatcher";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const Index = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const sessionIdRef = useRef<string>(Math.random().toString(36).substring(2) + Date.now().toString(36));
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const saveToDatabase = async (
    userMessage: string,
    botResponse: string,
    responseType: "faq" | "ai"
  ) => {
    try {
      await supabase.from("chat_messages").insert({
        session_id: sessionIdRef.current,
        user_message: userMessage,
        bot_response: botResponse,
        response_type: responseType,
      });
    } catch (error) {
      console.error("Error saving to database:", error);
    }
  };

  const callAI = async (message: string, history: Message[]): Promise<string> => {
    // Build conversation history for context
    const conversationHistory = history.map((msg) => ({
      role: msg.role,
      content: msg.content,
    }));

    const response = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ 
          message,
          history: conversationHistory 
        }),
      }
    );

    if (!response.ok) {
      if (response.status === 429) {
        throw new Error("We're experiencing high demand. Please try again in a moment.");
      }
      if (response.status === 402) {
        throw new Error("AI service temporarily unavailable. Please try again later.");
      }
      throw new Error("Failed to get AI response");
    }

    const data = await response.json();
    return data.response;
  };

  const handleSendMessage = async (input: string) => {
    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // First, try to find a matching FAQ
      const match = findBestMatch(input, faqData);

      let assistantResponse: string;
      let responseType: "faq" | "ai";

      if (match && match.score > 0.6) {
        // Use FAQ answer if we have a good match
        assistantResponse = match.faq.answer;
        responseType = "faq";
      } else {
        // Fallback to AI if no good FAQ match - pass current messages as history
        assistantResponse = await callAI(input, messages);
        responseType = "ai";
      }

      const assistantMessage: Message = {
        role: "assistant",
        content: assistantResponse,
      };
      setMessages((prev) => [...prev, assistantMessage]);

      // Save to database
      await saveToDatabase(input, assistantResponse, responseType);
    } catch (error) {
      console.error("Error processing message:", error);
      toast({
        title: "Error",
        description:
          error instanceof Error
            ? error.message
            : "Sorry, I couldn't process that. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([]);
    sessionIdRef.current = crypto.randomUUID();
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground px-6 py-4 shadow-md flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Safaricom Customer Care</h1>
          <p className="text-sm opacity-90">Always here to help</p>
        </div>
        {messages.length > 0 && (
          <Button
            onClick={handleClearChat}
            variant="secondary"
            size="sm"
            className="bg-white/20 hover:bg-white/30 text-white border-white/30"
          >
            New Chat
          </Button>
        )}
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4">
        {messages.length === 0 ? (
          <WelcomeScreen onSuggestionClick={handleSendMessage} />
        ) : (
          <>
            {messages.map((msg, index) => (
              <ChatMessage key={index} role={msg.role} content={msg.content} />
            ))}
            {isLoading && (
              <div className="flex justify-start mb-4">
                <div className="bg-card border border-border rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-primary" />
                  <span className="text-sm text-muted-foreground">Typing...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Input Area */}
      <ChatInput onSend={handleSendMessage} disabled={isLoading} />
    </div>
  );
};

export default Index;
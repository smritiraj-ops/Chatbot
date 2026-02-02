import { useRef, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { ChatHeader } from "@/components/chat/ChatHeader";
import { ChatMessage } from "@/components/chat/ChatMessage";
import { ChatInput } from "@/components/chat/ChatInput";
import { TypingIndicator } from "@/components/chat/TypingIndicator";
import { WelcomeScreen } from "@/components/chat/WelcomeScreen";
import { SuggestedQuestions } from "@/components/chat/SuggestedQuestions";
import { useChat } from "@/hooks/useChat";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Suggested follow-up questions based on conversation context
const getFollowUpQuestions = (lastMessage: string): string[] => {
  const lowerMessage = lastMessage.toLowerCase();
  
  if (lowerMessage.includes("code") || lowerMessage.includes("programming")) {
    return ["Can you show an example?", "What are best practices?", "How do I debug this?"];
  }
  if (lowerMessage.includes("explain") || lowerMessage.includes("understand")) {
    return ["Can you elaborate more?", "Give me an analogy", "What's a real-world example?"];
  }
  if (lowerMessage.includes("help") || lowerMessage.includes("problem")) {
    return ["What's the next step?", "Any alternatives?", "How do I prevent this?"];
  }
  
  return ["Tell me more", "Can you give an example?", "What else should I know?"];
};

const Index = () => {
  const { messages, isLoading, sendMessage, clearChat } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const hasMessages = messages.length > 0;

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSuggestionClick = (suggestion: string) => {
    sendMessage(suggestion);
  };

  const lastAssistantMessage = messages.filter(m => m.role === "assistant").pop();
  const showSuggestions = lastAssistantMessage && !isLoading && messages.length > 0;

  return (
    <div className="flex flex-col h-screen bg-background">
      <ChatHeader onClearChat={clearChat} hasMessages={hasMessages} />

      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto scrollbar-thin relative"
      >
        {!hasMessages ? (
          <WelcomeScreen onSuggestionClick={handleSuggestionClick} />
        ) : (
          <div className="max-w-4xl mx-auto pb-4">
            {messages.map((message, index) => (
              <ChatMessage
                key={message.id}
                role={message.role}
                content={message.content}
                isStreaming={
                  isLoading &&
                  index === messages.length - 1 &&
                  message.role === "assistant"
                }
              />
            ))}

            <AnimatePresence>
              {isLoading && messages[messages.length - 1]?.role === "user" && (
                <TypingIndicator />
              )}
            </AnimatePresence>

            {showSuggestions && (
              <div className="max-w-4xl mx-auto">
                <SuggestedQuestions
                  questions={getFollowUpQuestions(lastAssistantMessage.content)}
                  onSelect={handleSuggestionClick}
                />
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}

        {/* Scroll to bottom button */}
        {hasMessages && (
          <Button
            onClick={scrollToBottom}
            size="icon"
            variant="secondary"
            className={cn(
              "fixed bottom-24 right-6 h-10 w-10 rounded-full shadow-medium",
              "opacity-70 hover:opacity-100 transition-opacity"
            )}
          >
            <ChevronDown className="w-5 h-5" />
          </Button>
        )}
      </div>

      <div className="max-w-4xl mx-auto w-full">
        <ChatInput onSend={sendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default Index;

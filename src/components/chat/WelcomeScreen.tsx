import { motion } from "framer-motion";
import { Bot, Sparkles, MessageCircle, Lightbulb, Heart } from "lucide-react";

interface WelcomeScreenProps {
  onSuggestionClick: (suggestion: string) => void;
}

const suggestions = [
  {
    icon: Lightbulb,
    text: "Help me solve a coding problem",
    prompt: "I need help with a coding problem. Can you guide me through solving it step by step?",
  },
  {
    icon: MessageCircle,
    text: "Explain a complex topic simply",
    prompt: "Can you explain quantum computing in simple terms that anyone could understand?",
  },
  {
    icon: Heart,
    text: "I need some motivation",
    prompt: "I'm feeling a bit overwhelmed with everything. Can you share some encouraging words?",
  },
  {
    icon: Sparkles,
    text: "Brainstorm creative ideas",
    prompt: "Help me brainstorm some creative ideas for a weekend project",
  },
];

export function WelcomeScreen({ onSuggestionClick }: WelcomeScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center min-h-[60vh] px-4 py-8"
    >
      {/* Avatar */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
        className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center mb-6 shadow-glow"
      >
        <Bot className="w-10 h-10 text-primary-foreground" />
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-3xl md:text-4xl font-semibold text-foreground mb-3 text-center"
      >
        Hey there! I'm <span className="text-primary">Buddy</span>
      </motion.h1>

      {/* Description */}
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-muted-foreground text-center max-w-md mb-8 text-lg"
      >
        Your friendly AI companion. I'm here to help with anything—from solving tricky problems to just having a great conversation. What's on your mind?
      </motion.p>

      {/* Suggestion Cards */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-2xl"
      >
        {suggestions.map((suggestion, index) => (
          <motion.button
            key={index}
            onClick={() => onSuggestionClick(suggestion.prompt)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border/50 text-left hover:border-primary/30 hover:shadow-soft transition-all duration-200 group"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
              <suggestion.icon className="w-5 h-5 text-primary" />
            </div>
            <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
              {suggestion.text}
            </span>
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  );
}

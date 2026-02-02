import { motion } from "framer-motion";
import { Bot, Trash2, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

interface ChatHeaderProps {
  onClearChat: () => void;
  hasMessages: boolean;
}

export function ChatHeader({ onClearChat, hasMessages }: ChatHeaderProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between px-4 py-3 border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-soft">
          <Bot className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="font-semibold text-foreground">Buddy</h1>
          <p className="text-xs text-muted-foreground">Your AI Companion</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          className="h-9 w-9 rounded-lg hover:bg-secondary"
        >
          {theme === "dark" ? (
            <Sun className="w-4 h-4 text-muted-foreground" />
          ) : (
            <Moon className="w-4 h-4 text-muted-foreground" />
          )}
        </Button>

        {hasMessages && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onClearChat}
            className={cn(
              "h-9 w-9 rounded-lg hover:bg-destructive/10",
              "text-muted-foreground hover:text-destructive"
            )}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        )}
      </div>
    </motion.header>
  );
}

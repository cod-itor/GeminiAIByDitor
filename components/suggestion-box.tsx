"use client"

import { Sparkles } from "lucide-react"

interface SuggestionBoxProps {
  onSuggestionSelect: (suggestion: string) => void
}

export default function SuggestionBox({ onSuggestionSelect }: SuggestionBoxProps) {
  const suggestions = [
    "Explain quantum computing",
    "How to learn web development",
    "Best practices for coding",
    "Tell me a creative story",
  ]

  return (
    <div className="w-full animate-in fade-in duration-500 delay-200">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles size={16} className="text-primary" />
        <p className="text-sm font-medium text-muted-foreground">Suggestions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => onSuggestionSelect(suggestion)}
            className="text-left p-4 rounded-xl bg-card border border-border/50 hover:border-primary/50 hover:bg-muted transition-all duration-300 group hover:shadow-md hover:scale-105 active:scale-95"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <p className="text-sm text-foreground group-hover:text-primary transition-colors font-medium">
              {suggestion}
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}

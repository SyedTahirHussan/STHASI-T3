"use client"

import { Button } from "@/components/ui/button"
import { Sparkles, MapPin, Code2, BookOpen } from "lucide-react"

const suggestedPrompts = [
  "Explain quantum computing in simple terms",
  "What are the key differences between AI and machine learning?",
  "How can I improve my productivity with AI tools?",
  "Write a Python function to sort an array",
  "What are the latest trends in web development?",
  "Help me debug this React component",
]

const actionButtons = [
  { 
    icon: Sparkles, 
    label: "Create", 
    color: "text-blue-400",
    prompt: "Help me create something new. What would you like to build today?"
  },
  { 
    icon: MapPin, 
    label: "Explore", 
    color: "text-purple-400",
    prompt: "I'd like to explore and learn about something new. What topic interests you?"
  },
  { 
    icon: Code2, 
    label: "Code", 
    color: "text-green-400",
    prompt: "Help me write code. What programming challenge can I assist with?"
  },
  { 
    icon: BookOpen, 
    label: "Learn", 
    color: "text-orange-400",
    prompt: "I want to learn something new. What would you like to understand better?"
  },
]

interface ChatAreaProps {
  onSuggestionClick?: (suggestion: string) => void
}

export default function ChatArea({ onSuggestionClick }: ChatAreaProps) {
  return (
    <div className="flex-1 overflow-y-auto flex items-center justify-center p-4">
      <div className="max-w-3xl w-full space-y-8">
        {/* Greeting */}
        <div className="text-center space-y-6">
          <h1 className="text-3xl font-semibold text-foreground">
            How can I help you, Syed?
          </h1>

          {/* Action Buttons */}
          <div className="flex gap-3 justify-center flex-wrap">
            {actionButtons.map((action) => {
              const Icon = action.icon
              return (
                <Button
                  key={action.label}
                  variant="outline"
                  onClick={() => onSuggestionClick?.(action.prompt)}
                  className="border-border text-muted-foreground hover:text-foreground hover:bg-accent gap-2 bg-transparent"
                >
                  <Icon className={`w-4 h-4 ${action.color}`} />
                  {action.label}
                </Button>
              )
            })}
          </div>
        </div>

        {/* Suggested Prompts */}
        <div className="space-y-3">
          {suggestedPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => onSuggestionClick?.(prompt)}
              className="w-full text-left p-3 rounded-lg border border-border bg-card hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

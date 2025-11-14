"use client"

import { useState } from "react"
import { Brain, ChevronDown, ChevronUp, Clock } from "lucide-react"
import type { Reasoning } from "@/types/chat"

interface ReasoningDisplayProps {
  reasoning: Reasoning
}

export default function ReasoningDisplay({ reasoning }: ReasoningDisplayProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  if (!reasoning) return null

  return (
    <div className="mb-2">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors w-full"
      >
        <Brain className="w-3.5 h-3.5 text-purple-400" />
        <span className="font-medium">Reasoning</span>
        <span className="flex items-center gap-1 text-muted-foreground ml-auto">
          <Clock className="w-3 h-3" />
          {(reasoning.duration / 1000).toFixed(2)}s
        </span>
        {isExpanded ? (
          <ChevronUp className="w-3.5 h-3.5" />
        ) : (
          <ChevronDown className="w-3.5 h-3.5" />
        )}
      </button>

      {isExpanded && (
        <div className="mt-2 p-3 rounded bg-secondary/50 border border-border">
          <div className="space-y-2">
            {reasoning.content.split('\n\n').map((paragraph, index) => (
              <div key={index} className="flex gap-2">
                <div className="w-1 bg-purple-500/30 rounded-full flex-shrink-0"></div>
                <p className="text-xs text-muted-foreground leading-relaxed">{paragraph}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

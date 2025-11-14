"use client"

import { useState } from "react"
import { ExternalLink, ChevronDown, ChevronUp, Globe } from "lucide-react"
import type { Source } from "@/types/chat"

interface SourcesDisplayProps {
  sources: Source[]
}

export default function SourcesDisplay({ sources }: SourcesDisplayProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  if (!sources || sources.length === 0) return null

  return (
    <div className="mb-2">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors w-full"
      >
        <Globe className="w-3.5 h-3.5" />
        <span className="font-medium">
          {sources.length} {sources.length === 1 ? "Source" : "Sources"}
        </span>
        {isExpanded ? (
          <ChevronUp className="w-3.5 h-3.5 ml-auto" />
        ) : (
          <ChevronDown className="w-3.5 h-3.5 ml-auto" />
        )}
      </button>

      {isExpanded && (
        <div className="mt-2 space-y-2">
          {sources.map((source, index) => (
            <a
              key={index}
              href={source.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 p-2 rounded bg-secondary/50 hover:bg-accent transition-colors group"
            >
              <ExternalLink className="w-3.5 h-3.5 text-muted-foreground mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-foreground group-hover:text-foreground font-medium truncate">
                  {source.title}
                </p>
                <p className="text-xs text-muted-foreground truncate mt-0.5">{source.href}</p>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

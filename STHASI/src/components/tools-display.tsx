"use client"

import { useState } from "react"
import { Wrench, ChevronDown, ChevronUp, CheckCircle, XCircle, Loader2, Code } from "lucide-react"
import type { Tool } from "@/types/chat"

interface ToolsDisplayProps {
  tools: Tool[]
}

const statusIcons = {
  "input-available": Code,
  loading: Loader2,
  completed: CheckCircle,
  error: XCircle,
}

const statusColors = {
  "input-available": "text-blue-400",
  loading: "text-yellow-400 animate-spin",
  completed: "text-green-400",
  error: "text-red-400",
}

const statusLabels = {
  "input-available": "Ready",
  loading: "Running",
  completed: "Completed",
  error: "Failed",
}

export default function ToolsDisplay({ tools }: ToolsDisplayProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  if (!tools || tools.length === 0) return null

  return (
    <div className="mb-2">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors w-full"
      >
        <Wrench className="w-3.5 h-3.5" />
        <span className="font-medium">
          {tools.length} {tools.length === 1 ? "Tool" : "Tools"}
        </span>
        {isExpanded ? (
          <ChevronUp className="w-3.5 h-3.5 ml-auto" />
        ) : (
          <ChevronDown className="w-3.5 h-3.5 ml-auto" />
        )}
      </button>

      {isExpanded && (
        <div className="mt-2 space-y-2">
          {tools.map((tool, index) => {
            const StatusIcon = statusIcons[tool.status]

            return (
              <div
                key={index}
                className="rounded bg-secondary/50 border border-border overflow-hidden"
              >
                <div className="w-full flex items-center gap-2 p-2">
                  <StatusIcon className={`w-3.5 h-3.5 ${statusColors[tool.status]} flex-shrink-0`} />
                  <div className="flex-1 text-left min-w-0">
                    <p className="text-xs text-foreground font-medium truncate">{tool.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{tool.description}</p>
                  </div>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      tool.status === "completed"
                        ? "bg-green-500/20 text-green-400"
                        : tool.status === "error"
                        ? "bg-red-500/20 text-red-400"
                        : tool.status === "loading"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-blue-500/20 text-blue-400"
                    }`}
                  >
                    {statusLabels[tool.status]}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

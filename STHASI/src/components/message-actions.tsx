"use client"

import { useState } from "react"
import { Copy, GitBranch, RefreshCw, Check, Edit2 } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"

interface MessageActionsProps {
  messageKey: string
  versionId: string
  content: string
  from: "user" | "assistant"
  onCopy?: (content: string) => void
  onBranch?: (messageKey: string, model?: string) => void
  onRegenerate?: (messageKey: string, model?: string) => void
  onEdit?: (messageKey: string, versionId: string) => void
  availableModels?: { id: string; name: string }[]
}

export default function MessageActions({
  messageKey,
  versionId,
  content,
  from,
  onCopy,
  onBranch,
  onRegenerate,
  onEdit,
  availableModels = [],
}: MessageActionsProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    if (onCopy) {
      onCopy(content)
    } else {
      navigator.clipboard.writeText(content)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
      {/* Copy Button */}
      <button
        onClick={handleCopy}
        className="p-1.5 hover:bg-accent rounded transition-colors"
        title="Copy message"
        aria-label="Copy message"
      >
        {copied ? (
          <Check className="w-3.5 h-3.5 text-green-500" />
        ) : (
          <Copy className="w-3.5 h-3.5 text-muted-foreground" />
        )}
      </button>

      {/* Edit Button */}
      <button
        onClick={() => onEdit?.(messageKey, versionId)}
        className="p-1.5 hover:bg-accent rounded transition-colors"
        title="Edit message"
        aria-label="Edit message"
      >
        <Edit2 className="w-3.5 h-3.5 text-muted-foreground" />
      </button>

      {/* Branch Button with Model Selection */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            className="p-1.5 hover:bg-accent rounded transition-colors"
            title="Branch conversation"
            aria-label="Branch conversation"
          >
            <GitBranch className="w-3.5 h-3.5 text-muted-foreground" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-56">
          <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
            Branch with model
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {availableModels.length > 0 ? (
            availableModels.map((model) => (
              <DropdownMenuItem
                key={model.id}
                onClick={() => onBranch?.(messageKey, model.id)}
                className="cursor-pointer"
              >
                <GitBranch className="w-3.5 h-3.5 mr-2" />
                {model.name}
              </DropdownMenuItem>
            ))
          ) : (
            <DropdownMenuItem
              onClick={() => onBranch?.(messageKey)}
              className="cursor-pointer"
            >
              <GitBranch className="w-3.5 h-3.5 mr-2" />
              Branch here
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Regenerate Button (only for assistant messages) */}
      {from === "assistant" && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className="p-1.5 hover:bg-accent rounded transition-colors"
              title="Regenerate response"
              aria-label="Regenerate response"
            >
              <RefreshCw className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
              Regenerate with model
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {availableModels.length > 0 ? (
              availableModels.map((model) => (
                <DropdownMenuItem
                  key={model.id}
                  onClick={() => onRegenerate?.(messageKey, model.id)}
                  className="cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 mr-2" />
                  {model.name}
                </DropdownMenuItem>
              ))
            ) : (
              <DropdownMenuItem
                onClick={() => onRegenerate?.(messageKey)}
                className="cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5 mr-2" />
                Regenerate
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  )
}

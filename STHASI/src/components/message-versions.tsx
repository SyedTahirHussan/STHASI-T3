"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Edit2 } from "lucide-react"
import type { MessageVersion } from "@/types/chat"

interface MessageVersionsProps {
  versions: MessageVersion[]
  currentVersionIndex: number
  onVersionChange: (index: number) => void
  onEdit?: (versionId: string) => void
}

export default function MessageVersions({
  versions,
  currentVersionIndex,
  onVersionChange,
  onEdit,
}: MessageVersionsProps) {
  if (versions.length <= 1) return null

  return (
    <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
      <button
        onClick={() => onVersionChange(Math.max(0, currentVersionIndex - 1))}
        disabled={currentVersionIndex === 0}
        className="p-1 hover:bg-accent rounded disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        title="Previous version"
        aria-label="Previous version"
      >
        <ChevronLeft className="w-3.5 h-3.5" />
      </button>

      <span className="px-2 py-0.5 bg-secondary rounded-full">
        {currentVersionIndex + 1} / {versions.length}
      </span>

      <button
        onClick={() => onVersionChange(Math.min(versions.length - 1, currentVersionIndex + 1))}
        disabled={currentVersionIndex === versions.length - 1}
        className="p-1 hover:bg-accent rounded disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        title="Next version"
        aria-label="Next version"
      >
        <ChevronRight className="w-3.5 h-3.5" />
      </button>

      {onEdit && (
        <button
          onClick={() => onEdit(versions[currentVersionIndex].id)}
          className="p-1 hover:bg-accent rounded transition-colors ml-2"
          title="Edit message"
          aria-label="Edit message"
        >
          <Edit2 className="w-3.5 h-3.5" />
        </button>
      )}

      <span className="text-muted-foreground/60 ml-1">
        {currentVersionIndex === 0 ? "Original" : `Edit ${currentVersionIndex}`}
      </span>
    </div>
  )
}

"use client"

import React from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Kbd } from "@/components/ui/kbd"
import { Search, Command } from "lucide-react"
import { cn } from "@/lib/utils"
import type { KeyboardShortcut } from "@/hooks/use-keyboard-shortcuts"
import { formatShortcut, groupShortcutsByCategory } from "@/hooks/use-keyboard-shortcuts"

interface KeyboardShortcutsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  shortcuts: KeyboardShortcut[]
  title?: string
  description?: string
  className?: string
}

export function KeyboardShortcutsDialog({
  open,
  onOpenChange,
  shortcuts,
  title = "Keyboard Shortcuts",
  description = "Speed up your workflow with these keyboard shortcuts",
  className,
}: KeyboardShortcutsDialogProps) {
  const [searchQuery, setSearchQuery] = React.useState("")

  // Filter shortcuts by search query
  const filteredShortcuts = shortcuts.filter(
    (shortcut) =>
      shortcut.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shortcut.key.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shortcut.category?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Group by category
  const groupedShortcuts = groupShortcutsByCategory(filteredShortcuts)
  const categories = Object.keys(groupedShortcuts).sort()

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={cn("max-w-3xl max-h-[80vh]", className)}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Command className="h-5 w-5" />
            {title}
          </DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search shortcuts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Shortcuts list */}
        <ScrollArea className="h-[500px] pr-4">
          {categories.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <p className="text-sm">No shortcuts found</p>
              <p className="text-xs mt-1">Try a different search term</p>
            </div>
          ) : (
            <div className="space-y-6">
              {categories.map((category) => (
                <div key={category}>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Badge variant="outline">{category}</Badge>
                  </h3>
                  <div className="space-y-2">
                    {groupedShortcuts[category].map((shortcut, index) => (
                      <ShortcutRow key={index} shortcut={shortcut} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>

        {/* Footer hint */}
        <div className="pt-4 border-t text-xs text-muted-foreground text-center">
          Press <Kbd>?</Kbd> or <Kbd>Shift</Kbd> + <Kbd>?</Kbd> anytime to show this dialog
        </div>
      </DialogContent>
    </Dialog>
  )
}

function ShortcutRow({ shortcut }: { shortcut: KeyboardShortcut }) {
  const formattedShortcut = formatShortcut(shortcut)
  const parts = formattedShortcut.split(/(\+|⌘|⇧|⌥|Ctrl|Shift|Alt)/).filter(Boolean)

  return (
    <div className="flex items-center justify-between p-2 rounded-lg hover:bg-accent/50 transition-colors">
      <span className="text-sm">{shortcut.description}</span>
      <div className="flex items-center gap-1">
        {parts.map((part, index) => {
          if (part === "+" || part === "") {
            return (
              <span key={index} className="text-muted-foreground mx-0.5">
                {part === "+" ? "+" : ""}
              </span>
            )
          }
          return <Kbd key={index}>{part}</Kbd>
        })}
      </div>
    </div>
  )
}

/**
 * Compact shortcuts reference card
 */
export function ShortcutsCard({
  shortcuts,
  maxItems = 5,
  className,
}: {
  shortcuts: KeyboardShortcut[]
  maxItems?: number
  className?: string
}) {
  const topShortcuts = shortcuts.slice(0, maxItems)

  return (
    <div className={cn("p-4 bg-muted/50 rounded-lg border", className)}>
      <div className="flex items-center gap-2 mb-3">
        <Command className="h-4 w-4" />
        <h4 className="text-sm font-semibold">Quick Shortcuts</h4>
      </div>
      <div className="space-y-2">
        {topShortcuts.map((shortcut, index) => (
          <div key={index} className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">{shortcut.description}</span>
            <span className="font-mono text-foreground">
              {formatShortcut(shortcut)}
            </span>
          </div>
        ))}
      </div>
      <button className="text-xs text-primary hover:underline mt-3 w-full text-left">
        View all shortcuts →
      </button>
    </div>
  )
}

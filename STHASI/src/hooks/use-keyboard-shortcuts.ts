import { useEffect, useCallback, useRef } from "react"

export interface KeyboardShortcut {
  key: string
  ctrl?: boolean
  shift?: boolean
  alt?: boolean
  meta?: boolean
  description: string
  action: () => void
  category?: string
}

export interface UseKeyboardShortcutsOptions {
  shortcuts: KeyboardShortcut[]
  enabled?: boolean
  preventDefault?: boolean
}

/**
 * Hook for managing keyboard shortcuts
 * 
 * @example
 * ```tsx
 * useKeyboardShortcuts({
 *   shortcuts: [
 *     {
 *       key: "n",
 *       ctrl: true,
 *       description: "Create new task",
 *       action: () => setShowCreateDialog(true),
 *       category: "Tasks"
 *     },
 *     {
 *       key: "k",
 *       ctrl: true,
 *       description: "Open command palette",
 *       action: () => setShowCommandPalette(true),
 *       category: "Navigation"
 *     }
 *   ]
 * })
 * ```
 */
export function useKeyboardShortcuts({
  shortcuts,
  enabled = true,
  preventDefault = true,
}: UseKeyboardShortcutsOptions) {
  const shortcutsRef = useRef(shortcuts)

  // Update ref when shortcuts change
  useEffect(() => {
    shortcutsRef.current = shortcuts
  }, [shortcuts])

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (!enabled) return

      // Don't trigger shortcuts when typing in input fields
      const target = event.target as HTMLElement
      const isInputField =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable

      // Allow Ctrl+K and Escape even in input fields
      if (
        isInputField &&
        !(
          (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k"
        ) &&
        event.key !== "Escape"
      ) {
        return
      }

      // Check each shortcut
      for (const shortcut of shortcutsRef.current) {
        const keyMatches = event.key.toLowerCase() === shortcut.key.toLowerCase()
        const ctrlMatches = shortcut.ctrl ? event.ctrlKey || event.metaKey : !event.ctrlKey && !event.metaKey
        const shiftMatches = shortcut.shift ? event.shiftKey : !event.shiftKey
        const altMatches = shortcut.alt ? event.altKey : !event.altKey

        if (keyMatches && ctrlMatches && shiftMatches && altMatches) {
          if (preventDefault) {
            event.preventDefault()
          }
          shortcut.action()
          break
        }
      }
    },
    [enabled, preventDefault]
  )

  useEffect(() => {
    if (!enabled) return

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [enabled, handleKeyDown])
}

/**
 * Default keyboard shortcuts for projects
 */
export const defaultProjectShortcuts = (actions: {
  onNewProject?: () => void
  onNewTask?: () => void
  onSearch?: () => void
  onCommandPalette?: () => void
  onHelp?: () => void
  onToggleSidebar?: () => void
  onSave?: () => void
  onEscape?: () => void
  onNextTask?: () => void
  onPreviousTask?: () => void
  onToggleComplete?: () => void
  onDelete?: () => void
  onDuplicate?: () => void
  onAssign?: () => void
  onSetDueDate?: () => void
}): KeyboardShortcut[] => [
  // Navigation
  {
    key: "k",
    ctrl: true,
    description: "Open command palette",
    action: actions.onCommandPalette || (() => {}),
    category: "Navigation",
  },
  {
    key: "/",
    ctrl: true,
    description: "Search projects and tasks",
    action: actions.onSearch || (() => {}),
    category: "Navigation",
  },
  {
    key: "b",
    ctrl: true,
    description: "Toggle sidebar",
    action: actions.onToggleSidebar || (() => {}),
    category: "Navigation",
  },
  {
    key: "?",
    shift: true,
    description: "Show keyboard shortcuts",
    action: actions.onHelp || (() => {}),
    category: "Navigation",
  },
  
  // Creation
  {
    key: "n",
    ctrl: true,
    shift: true,
    description: "Create new project",
    action: actions.onNewProject || (() => {}),
    category: "Create",
  },
  {
    key: "n",
    ctrl: true,
    description: "Create new task",
    action: actions.onNewTask || (() => {}),
    category: "Create",
  },
  
  // Task Actions
  {
    key: "s",
    ctrl: true,
    description: "Save changes",
    action: actions.onSave || (() => {}),
    category: "Actions",
  },
  {
    key: "Escape",
    description: "Close dialog/cancel",
    action: actions.onEscape || (() => {}),
    category: "Actions",
  },
  {
    key: "d",
    ctrl: true,
    description: "Duplicate task",
    action: actions.onDuplicate || (() => {}),
    category: "Actions",
  },
  {
    key: "Delete",
    description: "Delete selected item",
    action: actions.onDelete || (() => {}),
    category: "Actions",
  },
  {
    key: "Backspace",
    ctrl: true,
    description: "Delete selected item",
    action: actions.onDelete || (() => {}),
    category: "Actions",
  },
  
  // Task Management
  {
    key: "e",
    ctrl: true,
    description: "Mark task as complete",
    action: actions.onToggleComplete || (() => {}),
    category: "Tasks",
  },
  {
    key: "a",
    ctrl: true,
    description: "Assign task",
    action: actions.onAssign || (() => {}),
    category: "Tasks",
  },
  {
    key: "t",
    ctrl: true,
    description: "Set due date",
    action: actions.onSetDueDate || (() => {}),
    category: "Tasks",
  },
  
  // Navigation between tasks
  {
    key: "j",
    description: "Next task",
    action: actions.onNextTask || (() => {}),
    category: "Navigation",
  },
  {
    key: "k",
    description: "Previous task",
    action: actions.onPreviousTask || (() => {}),
    category: "Navigation",
  },
  {
    key: "ArrowDown",
    description: "Next task",
    action: actions.onNextTask || (() => {}),
    category: "Navigation",
  },
  {
    key: "ArrowUp",
    description: "Previous task",
    action: actions.onPreviousTask || (() => {}),
    category: "Navigation",
  },
]

/**
 * Format shortcut for display
 */
export function formatShortcut(shortcut: KeyboardShortcut): string {
  const parts: string[] = []

  if (shortcut.ctrl) parts.push(isMac() ? "⌘" : "Ctrl")
  if (shortcut.shift) parts.push(isMac() ? "⇧" : "Shift")
  if (shortcut.alt) parts.push(isMac() ? "⌥" : "Alt")
  if (shortcut.meta) parts.push("⌘")

  // Format key
  let key = shortcut.key
  if (key === " ") key = "Space"
  else if (key.length === 1) key = key.toUpperCase()

  parts.push(key)

  return parts.join(isMac() ? "" : "+")
}

/**
 * Check if running on Mac
 */
function isMac(): boolean {
  if (typeof window === "undefined") return false
  return /Mac|iPhone|iPad|iPod/.test(window.navigator.platform)
}

/**
 * Group shortcuts by category
 */
export function groupShortcutsByCategory(
  shortcuts: KeyboardShortcut[]
): Record<string, KeyboardShortcut[]> {
  const grouped: Record<string, KeyboardShortcut[]> = {}

  shortcuts.forEach((shortcut) => {
    const category = shortcut.category || "General"
    if (!grouped[category]) {
      grouped[category] = []
    }
    grouped[category].push(shortcut)
  })

  return grouped
}

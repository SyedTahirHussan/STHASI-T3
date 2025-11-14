"use client"

import React, { useState, useRef, useEffect } from "react"
import { AtSign, Hash, Bold, Italic, Link as LinkIcon } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { TeamMember, Task } from "@/types/projects"

interface MentionInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  teamMembers?: TeamMember[]
  tasks?: Task[]
  onSubmit?: () => void
  rows?: number
  className?: string
}

export function MentionInput({
  value,
  onChange,
  placeholder = "Write a comment...",
  teamMembers = [],
  tasks = [],
  onSubmit,
  rows = 3,
  className = "",
}: MentionInputProps) {
  const [showMentions, setShowMentions] = useState(false)
  const [showTasks, setShowTasks] = useState(false)
  const [mentionSearch, setMentionSearch] = useState("")
  const [taskSearch, setTaskSearch] = useState("")
  const [cursorPosition, setCursorPosition] = useState(0)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const filteredMembers = teamMembers.filter((member) =>
    member.name.toLowerCase().includes(mentionSearch.toLowerCase())
  )

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(taskSearch.toLowerCase())
  )

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value
    const cursorPos = e.target.selectionStart
    onChange(newValue)
    setCursorPosition(cursorPos)

    // Check for @ or # trigger
    const textBeforeCursor = newValue.slice(0, cursorPos)
    const lastAtIndex = textBeforeCursor.lastIndexOf("@")
    const lastHashIndex = textBeforeCursor.lastIndexOf("#")

    // Check if @ is the last trigger character
    if (lastAtIndex > lastHashIndex && lastAtIndex !== -1) {
      const searchTerm = textBeforeCursor.slice(lastAtIndex + 1)
      if (!searchTerm.includes(" ")) {
        setMentionSearch(searchTerm)
        setShowMentions(true)
        setShowTasks(false)
      } else {
        setShowMentions(false)
      }
    } 
    // Check if # is the last trigger character
    else if (lastHashIndex > lastAtIndex && lastHashIndex !== -1) {
      const searchTerm = textBeforeCursor.slice(lastHashIndex + 1)
      if (!searchTerm.includes(" ")) {
        setTaskSearch(searchTerm)
        setShowTasks(true)
        setShowMentions(false)
      } else {
        setShowTasks(false)
      }
    } else {
      setShowMentions(false)
      setShowTasks(false)
    }
  }

  const insertMention = (member: TeamMember) => {
    const textBeforeCursor = value.slice(0, cursorPosition)
    const textAfterCursor = value.slice(cursorPosition)
    const lastAtIndex = textBeforeCursor.lastIndexOf("@")
    
    const newText =
      textBeforeCursor.slice(0, lastAtIndex) +
      `@${member.name} ` +
      textAfterCursor

    onChange(newText)
    setShowMentions(false)
    setMentionSearch("")
    
    // Focus back on textarea
    setTimeout(() => {
      textareaRef.current?.focus()
    }, 100)
  }

  const insertTaskReference = (task: Task) => {
    const textBeforeCursor = value.slice(0, cursorPosition)
    const textAfterCursor = value.slice(cursorPosition)
    const lastHashIndex = textBeforeCursor.lastIndexOf("#")
    
    const newText =
      textBeforeCursor.slice(0, lastHashIndex) +
      `#${task.id} ` +
      textAfterCursor

    onChange(newText)
    setShowTasks(false)
    setTaskSearch("")
    
    // Focus back on textarea
    setTimeout(() => {
      textareaRef.current?.focus()
    }, 100)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault()
      onSubmit?.()
    }
  }

  const applyFormatting = (format: "bold" | "italic" | "link") => {
    const textarea = textareaRef.current
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = value.slice(start, end)

    let formattedText = ""
    switch (format) {
      case "bold":
        formattedText = `**${selectedText || "bold text"}**`
        break
      case "italic":
        formattedText = `*${selectedText || "italic text"}*`
        break
      case "link":
        formattedText = `[${selectedText || "link text"}](url)`
        break
    }

    const newText =
      value.slice(0, start) + formattedText + value.slice(end)
    onChange(newText)

    // Set cursor position
    setTimeout(() => {
      textarea.focus()
      const newCursorPos = start + formattedText.length
      textarea.setSelectionRange(newCursorPos, newCursorPos)
    }, 0)
  }

  return (
    <div className={`space-y-2 ${className}`}>
      {/* Formatting Toolbar */}
      <div className="flex gap-1 border-b pb-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => applyFormatting("bold")}
          title="Bold (Ctrl+B)"
        >
          <Bold className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => applyFormatting("italic")}
          title="Italic (Ctrl+I)"
        >
          <Italic className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => applyFormatting("link")}
          title="Insert Link"
        >
          <LinkIcon className="w-4 h-4" />
        </Button>
        <div className="flex-1" />
        <div className="text-xs text-muted-foreground flex items-center gap-2">
          <span className="flex items-center gap-1">
            <AtSign className="w-3 h-3" /> Mention
          </span>
          <span className="flex items-center gap-1">
            <Hash className="w-3 h-3" /> Task
          </span>
        </div>
      </div>

      {/* Textarea with Autocomplete */}
      <div className="relative">
        <Textarea
          ref={textareaRef}
          value={value}
          onChange={handleTextChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          rows={rows}
          className="resize-none"
        />

        {/* Mention Autocomplete */}
        {showMentions && filteredMembers.length > 0 && (
          <div className="absolute bottom-full left-0 mb-1 w-full max-w-xs bg-popover border rounded-md shadow-lg z-50 max-h-48 overflow-y-auto">
            <div className="p-2 text-xs text-muted-foreground border-b">
              Mention a team member
            </div>
            {filteredMembers.map((member) => (
              <button
                key={member.id}
                onClick={() => insertMention(member)}
                className="w-full flex items-center gap-2 px-3 py-2 hover:bg-accent text-left"
              >
                <Avatar className="w-6 h-6">
                  <AvatarImage src={member.avatar} alt={member.name} />
                  <AvatarFallback className="text-xs">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">
                    {member.name}
                  </div>
                  <div className="text-xs text-muted-foreground truncate">
                    {member.role}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Task Reference Autocomplete */}
        {showTasks && filteredTasks.length > 0 && (
          <div className="absolute bottom-full left-0 mb-1 w-full max-w-md bg-popover border rounded-md shadow-lg z-50 max-h-48 overflow-y-auto">
            <div className="p-2 text-xs text-muted-foreground border-b">
              Reference a task
            </div>
            {filteredTasks.map((task) => (
              <button
                key={task.id}
                onClick={() => insertTaskReference(task)}
                className="w-full flex items-center gap-2 px-3 py-2 hover:bg-accent text-left"
              >
                <Hash className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">
                    {task.title}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {task.id}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Helper Text */}
      <div className="text-xs text-muted-foreground">
        Use @ to mention team members, # to reference tasks. Press Cmd+Enter to submit.
      </div>
    </div>
  )
}

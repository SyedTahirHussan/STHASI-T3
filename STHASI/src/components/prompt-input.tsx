"use client"

import { useState, useRef, KeyboardEvent, ChangeEvent } from "react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Paperclip, Mic, ImageIcon, Share2, X, File, FileText, FileImage, Sparkles } from "lucide-react"
import { PaperPlaneIcon, MagnifyingGlassIcon, GearIcon } from "@radix-ui/react-icons"
import ModelSelector from "@/components/model-selector"

interface Attachment {
  id: string
  name: string
  type: string
  size: number
  url: string
}

interface PromptInputProps {
  value: string
  onChange: (value: string) => void
  onSend: () => void
  disabled?: boolean
  webSearchEnabled: boolean
  onWebSearchToggle: () => void
  isRecording: boolean
  onVoiceToggle: () => void
  selectedModel?: string
  onModelChange?: (model: string) => void
}

export default function PromptInput({
  value,
  onChange,
  onSend,
  disabled = false,
  webSearchEnabled,
  onWebSearchToggle,
  isRecording,
  onVoiceToggle,
  selectedModel = "Gemini 2.5",
  onModelChange,
}: PromptInputProps) {
  const [attachments, setAttachments] = useState<Attachment[]>([])
  const [isEnhancing, setIsEnhancing] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      if (value.trim() && !disabled) {
        onSend()
      }
    }
  }

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    Array.from(files).forEach((file) => {
      const reader = new FileReader()
      reader.onload = (event) => {
        const newAttachment: Attachment = {
          id: Math.random().toString(36).substring(7),
          name: file.name,
          type: file.type,
          size: file.size,
          url: event.target?.result as string,
        }
        setAttachments((prev) => [...prev, newAttachment])
      }
      reader.readAsDataURL(file)
    })

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const removeAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((att) => att.id !== id))
  }

  const handleEnhancePrompt = async () => {
    if (!value.trim() || isEnhancing) return
    
    setIsEnhancing(true)
    
    // Simulate AI enhancement (in real app, this would call an API)
    setTimeout(() => {
      const enhanced = enhancePromptText(value)
      onChange(enhanced)
      setIsEnhancing(false)
    }, 800)
  }

  const enhancePromptText = (text: string): string => {
    // Simple enhancement logic - add more context and clarity
    const lowercaseText = text.toLowerCase()
    
    // If it's very short, make it more detailed
    if (text.length < 20) {
      if (lowercaseText.includes('create') || lowercaseText.includes('make')) {
        return `${text}. Please provide a detailed and comprehensive response with examples and best practices.`
      }
      if (lowercaseText.includes('explain') || lowercaseText.includes('what')) {
        return `${text}. Please include examples, use cases, and practical applications in your explanation.`
      }
      return `${text}. Please provide a detailed response.`
    }
    
    // If it lacks specificity, add guidance
    if (!text.includes('?') && !text.endsWith('.') && !text.endsWith('!')) {
      return `${text}. Please be specific and detailed in your response.`
    }
    
    return text
  }

  const getFileIcon = (type: string) => {
    if (type.startsWith("image/")) return <FileImage className="w-4 h-4" />
    if (type.startsWith("text/")) return <FileText className="w-4 h-4" />
    return <File className="w-4 h-4" />
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B"
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
    return (bytes / (1024 * 1024)).toFixed(1) + " MB"
  }

  return (
    <div className="p-4 bg-background">
      <div className="max-w-3xl mx-auto space-y-3">
        {/* Attachments Preview */}
        {attachments.length > 0 && (
          <div className="flex flex-wrap gap-2 px-4">
            {attachments.map((attachment) => (
              <div
                key={attachment.id}
                className="flex items-center gap-2 px-3 py-2 bg-secondary rounded-lg border border-border group hover:border-primary/50 transition-colors"
              >
                {getFileIcon(attachment.type)}
                <div className="flex flex-col min-w-0">
                  <span className="text-xs text-foreground truncate max-w-[150px]">{attachment.name}</span>
                  <span className="text-xs text-muted-foreground">{formatFileSize(attachment.size)}</span>
                </div>
                <button
                  onClick={() => removeAttachment(attachment.id)}
                  className="p-1 hover:bg-accent rounded text-muted-foreground hover:text-foreground transition-colors opacity-0 group-hover:opacity-100"
                  title="Remove attachment"
                  aria-label={`Remove ${attachment.name}`}
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Main Input Container */}
        <div className="bg-card rounded-lg p-3 space-y-3 border border-border hover:border-primary/50 transition-colors">
          {/* Textarea Input */}
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => {
              onChange(e.target.value)
              // Auto-resize textarea
              const target = e.target as HTMLTextAreaElement
              target.style.height = "auto"
              target.style.height = Math.min(target.scrollHeight, 200) + "px"
            }}
            onKeyPress={handleKeyPress}
            disabled={disabled}
            placeholder="What can I help you with?"
            rows={1}
            className="w-full bg-transparent text-foreground placeholder-muted-foreground outline-none text-sm disabled:opacity-50 resize-none min-h-[24px] max-h-[200px] overflow-hidden"
          />

          {/* Controls Row */}
          <div className="flex items-center justify-between">
            {/* Left Controls */}
            <div className="flex items-center gap-1">
              {/* Model Selector */}
              <ModelSelector selectedModel={selectedModel} onModelChange={onModelChange || (() => {})} />

              {/* File Upload */}
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*,.pdf,.txt,.doc,.docx"
                onChange={handleFileSelect}
                className="hidden"
                aria-label="Upload files"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="p-2 hover:bg-accent rounded text-muted-foreground hover:text-foreground transition-colors"
                title="Attach file"
              >
                <Paperclip className="w-4 h-4" />
              </button>

              {/* Image Generation */}
              <button
                className="p-2 hover:bg-accent rounded text-muted-foreground hover:text-foreground transition-colors"
                title="Generate image"
              >
                <ImageIcon className="w-4 h-4" />
              </button>

              {/* Web Search Toggle */}
              <button
                onClick={onWebSearchToggle}
                className={`p-2 rounded transition-colors ${
                  webSearchEnabled
                    ? "bg-blue-500/20 text-blue-400 hover:bg-blue-500/30"
                    : "hover:bg-accent text-muted-foreground hover:text-foreground"
                }`}
                title="Web search"
              >
                <MagnifyingGlassIcon className="w-4 h-4" />
              </button>

              {/* Voice Input */}
              <button
                onClick={onVoiceToggle}
                className={`p-2 rounded transition-colors ${
                  isRecording
                    ? "bg-red-500/20 text-red-400 hover:bg-red-500/30 animate-pulse"
                    : "hover:bg-accent text-muted-foreground hover:text-foreground"
                }`}
                title="Voice input"
              >
                <Mic className="w-4 h-4" />
              </button>

              {/* More Options */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className="p-2 hover:bg-accent rounded text-muted-foreground hover:text-foreground transition-colors"
                    title="More options"
                  >
                    <GearIcon className="w-4 h-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuItem>
                    <Share2 className="w-4 h-4 mr-2" />
                    Share conversation
                  </DropdownMenuItem>
                  <DropdownMenuItem>Export chat</DropdownMenuItem>
                  <DropdownMenuItem>Advanced settings</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-1">
              {/* Enhance Prompt Button - shows when there's text */}
              {value.trim() && (
                <button
                  onClick={handleEnhancePrompt}
                  disabled={isEnhancing}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 hover:border-purple-500/50 text-purple-400 hover:text-purple-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-xs font-medium"
                  title="Enhance your prompt with AI"
                >
                  <Sparkles className={`w-3.5 h-3.5 ${isEnhancing ? 'animate-spin' : ''}`} />
                  {isEnhancing ? 'Enhancing...' : 'Enhance'}
                </button>
              )}

              {/* Send Button */}
              <button
                onClick={onSend}
                disabled={!value.trim() || disabled}
                className="p-2 hover:bg-primary/10 rounded text-muted-foreground hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                title="Send message"
              >
                <PaperPlaneIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

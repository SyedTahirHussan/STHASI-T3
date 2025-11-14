"use client"

import { useEffect, useRef, useState } from "react"
import type { ChatMessage } from "@/types/chat"
import ReactMarkdown from "react-markdown"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ArrowDown } from "lucide-react"
import MessageVersions from "@/components/message-versions"
import MessageActions from "@/components/message-actions"
import SourcesDisplay from "@/components/sources-display"
import ReasoningDisplay from "@/components/reasoning-display"
import ToolsDisplay from "@/components/tools-display"
import { GenerativeUIRenderer } from "@/components/generative-ui-renderer"
import { UI_COMPONENTS_REGISTRY } from "@/lib/ui-components-registry"

interface ChatConversationProps {
  messages: ChatMessage[]
  isStreaming?: boolean
  onCopy?: (content: string) => void
  onBranch?: (messageKey: string, model?: string) => void
  onRegenerate?: (messageKey: string, model?: string) => void
  onEdit?: (messageKey: string, versionId: string) => void
  availableModels?: { id: string; name: string }[]
}

export default function ChatConversation({ 
  messages, 
  isStreaming,
  onCopy,
  onBranch,
  onRegenerate,
  onEdit,
  availableModels = [],
}: ChatConversationProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [showScrollButton, setShowScrollButton] = useState(false)
  const [isUserScrolling, setIsUserScrolling] = useState(false)
  const [messageVersionIndices, setMessageVersionIndices] = useState<Record<string, number>>({})

  const handleVersionChange = (messageKey: string, newIndex: number) => {
    setMessageVersionIndices((prev) => ({
      ...prev,
      [messageKey]: newIndex,
    }))
  }

  const getVersionIndex = (messageKey: string) => {
    return messageVersionIndices[messageKey] || 0
  }

  const scrollToBottom = (behavior: ScrollBehavior = "smooth") => {
    messagesEndRef.current?.scrollIntoView({ behavior })
  }

  // Check if user has scrolled up
  const handleScroll = () => {
    if (!containerRef.current) return
    
    const { scrollTop, scrollHeight, clientHeight } = containerRef.current
    const isAtBottom = scrollHeight - scrollTop - clientHeight < 100
    
    setShowScrollButton(!isAtBottom)
    setIsUserScrolling(!isAtBottom)
  }

  // Auto-scroll when new messages arrive (only if user hasn't scrolled up)
  useEffect(() => {
    if (!isUserScrolling) {
      scrollToBottom()
    }
  }, [messages, isUserScrolling])

  // Always scroll when streaming starts
  useEffect(() => {
    if (isStreaming) {
      setIsUserScrolling(false)
      scrollToBottom()
    }
  }, [isStreaming])

  if (messages.length === 0) {
    return null
  }

  return (
    <div ref={containerRef} onScroll={handleScroll} className="flex-1 overflow-y-auto p-4 relative">
      <div className="max-w-3xl mx-auto space-y-6">{messages.map((message) => (
          <div
            key={message.key}
            className={`flex gap-4 group ${
              message.from === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {message.from === "assistant" && (
              <Avatar className="h-8 w-8 mt-1 shrink-0">
                <AvatarImage src="/sthasi-avatar.png" />
                <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                  ST
                </AvatarFallback>
              </Avatar>
            )}
            
            <div
              className={`flex flex-col max-w-[80%] ${
                message.from === "user" ? "items-end" : "items-start"
              }`}
            >
              {/* Show only the selected version */}
              {(() => {
                const versionIndex = getVersionIndex(message.key)
                const version = message.versions[versionIndex]
                
                // Debug logging
                if (message.from === "assistant" && version.uiComponents) {
                  console.log('[render] Assistant message with UI components:', {
                    messageKey: message.key,
                    hasUI: version.hasUI,
                    componentsCount: version.uiComponents.length,
                    componentTypes: version.uiComponents.map(c => c.type)
                  })
                }
                
                return (
                  <>
                    {/* Reasoning Display - First (above message bubble) */}
                    {message.from === "assistant" && message.reasoning && (
                      <div className="mb-2">
                        <ReasoningDisplay reasoning={message.reasoning} />
                      </div>
                    )}
                    
                    {/* Tools Display - Second (above message bubble) */}
                    {message.from === "assistant" && message.tools && (
                      <div className="mb-2">
                        <ToolsDisplay tools={message.tools} />
                      </div>
                    )}
                    
                    {/* Sources Display - Third (above message bubble) */}
                    {message.from === "assistant" && message.sources && (
                      <div className="mb-2">
                        <SourcesDisplay sources={message.sources} />
                      </div>
                    )}
                    
                    {/* Message Content - Fourth */}
                    <div
                      key={version.id}
                      className={`rounded-2xl px-4 py-3 ${
                        message.from === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-card text-card-foreground border border-border"
                      }`}
                    >
                      {message.from === "assistant" ? (
                        <>
                          {/* Render UI Components if present */}
                          {version.hasUI && version.uiComponents && version.uiComponents.length > 0 && (
                            <div className="mb-4 space-y-4">
                              {version.uiComponents.map((component) => {
                                console.log('[render] Rendering component:', component.type, 'with data:', component.data)
                                const ComponentRenderer = UI_COMPONENTS_REGISTRY[component.type]
                                if (!ComponentRenderer) {
                                  console.warn(`No renderer found for component type: ${component.type}`)
                                  return null
                                }
                                return (
                                  <div key={component.id || `${component.type}-${Math.random()}`} className="my-4">
                                    <ComponentRenderer component={component} />
                                  </div>
                                )
                              })}
                            </div>
                          )}
                          
                          {/* Render text content */}
                          {version.content && (
                            <div className="prose prose-invert prose-sm max-w-none">
                              <ReactMarkdown
                                components={{
                                  h1: ({ children }) => <h1 className="text-xl font-semibold mb-2 text-foreground">{children}</h1>,
                                  h2: ({ children }) => <h2 className="text-lg font-semibold mb-2 text-foreground">{children}</h2>,
                                  h3: ({ children }) => <h3 className="text-base font-semibold mb-1 text-foreground">{children}</h3>,
                                  p: ({ children }) => <p className="mb-2 text-foreground/90 last:mb-0">{children}</p>,
                                  ul: ({ children }) => <ul className="list-disc list-inside mb-2 space-y-1 text-foreground/90">{children}</ul>,
                                  ol: ({ children }) => <ol className="list-decimal list-inside mb-2 space-y-1 text-foreground/90">{children}</ol>,
                                  li: ({ children, ...props }) => {
                                    return <li {...props} className="text-foreground/90">{children}</li>
                                  },
                                  code: ({ children, className }) => {
                                    const isInline = !className
                                    return isInline ? (
                                      <code className="bg-secondary px-1.5 py-0.5 rounded text-primary text-sm font-mono">
                                        {children}
                                      </code>
                                    ) : (
                                      <code className="block bg-secondary p-3 rounded-lg text-sm font-mono overflow-x-auto text-foreground">
                                        {children}
                                      </code>
                                    )
                                  },
                                  strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
                                  em: ({ children }) => <em className="italic text-foreground/80">{children}</em>,
                                }}
                              >
                                {version.content}
                              </ReactMarkdown>
                            </div>
                          )}
                        </>
                      ) : (
                        <p className="text-sm whitespace-pre-wrap">{version.content}</p>
                      )}
                    </div>

                    {/* Message Actions - Below message bubble, before versions */}
                    <div className="mt-1">
                      <MessageActions
                        messageKey={message.key}
                        versionId={version.id}
                        content={version.content}
                        from={message.from}
                        onCopy={onCopy}
                        onBranch={onBranch}
                        onRegenerate={onRegenerate}
                        onEdit={onEdit}
                        availableModels={availableModels}
                      />
                    </div>

                    {/* Version Navigation - Last (below actions) */}
                    <MessageVersions
                      versions={message.versions}
                      currentVersionIndex={versionIndex}
                      onVersionChange={(newIndex) => handleVersionChange(message.key, newIndex)}
                    />
                  </>
                )
              })()}
            </div>

            {message.from === "user" && (
              <Avatar className="h-8 w-8 mt-1 shrink-0">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Syed" />
                <AvatarFallback className="bg-gradient-to-br from-blue-400 to-blue-600 text-white text-xs">
                  SH
                </AvatarFallback>
              </Avatar>
            )}
          </div>
        ))}
        
        {/* Only show loading indicator if streaming but no message exists yet */}
        {isStreaming && messages.length > 0 && messages[messages.length - 1].from === "user" && (
          <div className="flex gap-4 justify-start">
            <Avatar className="h-8 w-8 mt-1 shrink-0">
              <AvatarImage src="/sthasi-avatar.png" />
              <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                ST
              </AvatarFallback>
            </Avatar>
            <div className="flex items-center gap-1 px-4 py-3 rounded-2xl bg-card border border-border">
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0ms]"></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:150ms]"></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:300ms]"></div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Scroll to Bottom Button */}
      {showScrollButton && (
        <button
          onClick={() => {
            setIsUserScrolling(false)
            scrollToBottom()
          }}
          className="fixed bottom-24 right-8 p-3 bg-secondary hover:bg-accent text-foreground rounded-full shadow-lg border border-border transition-all hover:scale-110 z-10"
          title="Scroll to bottom"
          aria-label="Scroll to bottom"
        >
          <ArrowDown className="w-5 h-5" />
        </button>
      )}
    </div>
  )
}

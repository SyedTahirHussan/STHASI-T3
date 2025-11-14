"use client"

import { useState, useEffect, useCallback } from "react"
import { useChat } from "ai/react"
import { Menu } from "lucide-react"
import Sidebar from "@/components/sidebar"
import ChatArea from "@/components/chat-area"
import ChatConversation from "@/components/chat-conversation"
import PromptInput from "@/components/prompt-input"
import EditMessageDialog from "@/components/edit-message-dialog"
import { DriveMainArea } from "@/components/drive-main-area"
import { DriveProvider } from "@/contexts/drive-context"
import { ProjectsPanel } from "@/components/projects-panel"
import { ProjectsProvider } from "@/contexts/projects-context"
import { MoonIcon, SunIcon } from "@radix-ui/react-icons"
import { nanoid } from "nanoid"
import type { ChatMessage, ChatStatus, ConversationBranch } from "@/types/chat"
import { initialMessages, mockSources, mockReasoning, mockTools, mockGenerativeResponses } from "@/lib/mock-data"
import { extractUIComponents, hasUIComponents, extractTextContent } from "@/components/generative-ui-renderer"

// Available AI models for branching and regeneration
const availableModels = [
  { id: "gemini-2.0-flash-exp", name: "Gemini 2.0 Flash" },
  { id: "gpt-4o", name: "GPT-4o" },
  { id: "claude-3.5-sonnet", name: "Claude 3.5 Sonnet" },
  { id: "llama-3.2", name: "Llama 3.2" },
]

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [viewMode, setViewMode] = useState<"chat" | "drive" | "projects">("chat")
  const [message, setMessage] = useState("")
  const [theme, setTheme] = useState<"light" | "dark">("dark")
  const [mounted, setMounted] = useState(false)
  const [webSearchEnabled, setWebSearchEnabled] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const [status, setStatus] = useState<ChatStatus>("ready")
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(null)
  const [selectedModel, setSelectedModel] = useState("gemini-2.0-flash-exp")
  const [branches, setBranches] = useState<ConversationBranch[]>([])
  const [currentBranchId, setCurrentBranchId] = useState<string | null>(null)
  const [messageVersionIndices, setMessageVersionIndices] = useState<Record<string, number>>({})
  const [showDebug, setShowDebug] = useState(false)
  
  // Edit message state
  const [editingMessage, setEditingMessage] = useState<{
    messageKey: string
    versionId: string
    content: string
    from: "user" | "assistant"
  } | null>(null)

  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    const initialTheme = savedTheme || (prefersDark ? "dark" : "light")
    setTheme(initialTheme)
    document.documentElement.classList.toggle("dark", initialTheme === "dark")
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark"
    setTheme(newTheme)
    localStorage.setItem("theme", newTheme)
    document.documentElement.classList.toggle("dark", newTheme === "dark")
  }

  const handleVoiceInput = () => {
    setIsRecording(!isRecording)
  }

  // Mock streaming function for demo/fallback
  const streamMockResponse = useCallback(async (messageId: string, userContent: string) => {
    setStatus("streaming")
    setStreamingMessageId(messageId)

    console.log("[mock] starting mock stream for", messageId, "prompt:", userContent)
    // Select a random mock response with UI components
    const mockResponse = mockGenerativeResponses[Math.floor(Math.random() * mockGenerativeResponses.length)]
    
    // Simulate streaming by adding content character by character
    let currentContent = ""
    const chunkSize = 15 // Characters per chunk
    const delay = 50 // ms between chunks

    for (let i = 0; i < mockResponse.length; i += chunkSize) {
      currentContent = mockResponse.substring(0, i + chunkSize)
      
      // Update message with streamed content
      setMessages((prev) =>
        prev.map((msg) => {
          if (msg.versions.some((v) => v.id === messageId)) {
            // Check if content has UI components
            const uiComponents = hasUIComponents(currentContent) ? extractUIComponents(currentContent) : undefined
            const textContent = hasUIComponents(currentContent) ? extractTextContent(currentContent) : currentContent

            return {
              ...msg,
              versions: msg.versions.map((v) =>
                v.id === messageId
                  ? {
                      ...v,
                      content: textContent,
                      uiComponents,
                      hasUI: !!uiComponents && uiComponents.length > 0,
                    }
                  : v
              ),
            }
          }
          return msg
        })
      )

      // Wait before next chunk
      await new Promise(resolve => setTimeout(resolve, delay))
    }

    setStatus("ready")
    setStreamingMessageId(null)
    console.log("[mock] finished mock stream for", messageId)
  }, [])

  // Real API streaming function
  const streamAIResponse = useCallback(async (messageId: string, userContent: string) => {
    setStatus("streaming")
    setStreamingMessageId(messageId)

    try {
      // Convert chat messages to API format
      const apiMessages = messages.map(msg => ({
        role: msg.from === "user" ? "user" : "assistant",
        content: msg.versions[0]?.content || ""
      }))

      // Add the new user message
      apiMessages.push({
        role: "user",
        content: userContent
      })

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: apiMessages,
          model: selectedModel,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to get AI response")
      }

      // Check if response is plain text (error message) or streaming
      const contentType = response.headers.get("content-type")
      
      if (contentType?.includes("text/plain")) {
        // Handle plain text response
        const textResponse = await response.text()
        
        console.log("API returned plain text, length:", textResponse.length)
        
        // Check if it's an error message
        if (textResponse === "QUOTA_EXCEEDED" || (textResponse.length < 200 && (textResponse.includes("quota") || textResponse.includes("exceeded") || textResponse.includes("API Error")))) {
          console.log("API quota/error detected, using mock response")
          await streamMockResponse(messageId, userContent)
          return
        }
        
        // It's a valid response with UI components, parse it
        console.log("Plain text response contains UI markers:", textResponse.includes('<<<UI:'))
        const uiComponents = hasUIComponents(textResponse) ? extractUIComponents(textResponse) : undefined
        const textContent = hasUIComponents(textResponse) ? extractTextContent(textResponse) : textResponse

        if (uiComponents && uiComponents.length > 0) {
          console.log(`[plain-text] Found ${uiComponents.length} UI components:`, uiComponents.map(c => c.type))
        }
        
        setMessages((prev) =>
          prev.map((msg) => {
            if (msg.versions.some((v) => v.id === messageId)) {
              return {
                ...msg,
                versions: msg.versions.map((v) =>
                  v.id === messageId
                    ? { 
                        ...v, 
                        content: textContent,
                        uiComponents,
                        hasUI: !!uiComponents && uiComponents.length > 0,
                      }
                    : v
                ),
              }
            }
            return msg
          })
        )
        
        setStatus("ready")
        setStreamingMessageId(null)
        return
      }

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      let fullContent = ""

      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          const chunk = decoder.decode(value, { stream: true })
          fullContent += chunk
          
          console.log('[streaming] Chunk received, length:', chunk.length)
          console.log('[streaming] Full content length:', fullContent.length)
          console.log('[streaming] Has UI markers:', fullContent.includes('<<<UI:'))

          // Update message with streamed content
          setMessages((prev) =>
            prev.map((msg) => {
              if (msg.versions.some((v) => v.id === messageId)) {
                // Check if content has UI components
                const uiComponents = hasUIComponents(fullContent) ? extractUIComponents(fullContent) : undefined
                const textContent = hasUIComponents(fullContent) ? extractTextContent(fullContent) : fullContent

                if (uiComponents && uiComponents.length > 0) {
                  console.log(`[streaming] Found ${uiComponents.length} UI components:`, uiComponents.map(c => c.type))
                }

                return {
                  ...msg,
                  versions: msg.versions.map((v) =>
                    v.id === messageId
                      ? {
                          ...v,
                          content: textContent,
                          uiComponents,
                          hasUI: !!uiComponents && uiComponents.length > 0,
                        }
                      : v
                  ),
                }
              }
              return msg
            })
          )
        }
      }

      setStatus("ready")
      setStreamingMessageId(null)
    } catch (error: any) {
      console.error("Error streaming AI response:", error)
      
      // If it's a quota/API error, fall back to mock response
      if (error?.message?.includes("quota") || error?.message?.includes("exceeded") || error?.statusCode === 429) {
        console.log("API error, using mock response as fallback")
        await streamMockResponse(messageId, userContent)
        return
      }
      
      setStatus("error")
      setStreamingMessageId(null)

      // Update message with error
      setMessages((prev) =>
        prev.map((msg) => {
          if (msg.versions.some((v) => v.id === messageId)) {
            return {
              ...msg,
              versions: msg.versions.map((v) =>
                v.id === messageId
                  ? { ...v, content: "Sorry, I encountered an error. Please try again." }
                  : v
              ),
            }
          }
          return msg
        })
      )
    }
  }, [messages, selectedModel, streamMockResponse])

  const addUserMessage = useCallback(
    (content: string) => {
      const userMessage: ChatMessage = {
        key: `user-${Date.now()}`,
        from: "user",
        versions: [
          {
            id: `user-${Date.now()}`,
            content,
          },
        ],
      }

      setMessages((prev) => [...prev, userMessage])

      // Create empty assistant message for streaming
      const assistantMessageId = `assistant-${Date.now()}`
      
      // Randomly include enhanced features for demonstration (mock data)
      const includeExtras = Math.random() > 0.5
      
      const assistantMessage: ChatMessage = {
        key: `assistant-${Date.now()}`,
        from: "assistant",
        versions: [
          {
            id: assistantMessageId,
            content: "",
            modelUsed: selectedModel,
          },
        ],
        // Add mock sources, reasoning, and tools randomly for demo
        ...(includeExtras && {
          sources: mockSources,
          reasoning: mockReasoning,
          tools: mockTools,
        }),
      }

      setMessages((prev) => [...prev, assistantMessage])
      console.log("created assistant message", assistantMessageId)
      
      // Stream real AI response
      streamAIResponse(assistantMessageId, content)
    },
    [streamAIResponse, selectedModel]
  )

  const handleSend = () => {
    if (message.trim() && status !== "streaming") {
      setStatus("submitted")
      addUserMessage(message)
      setMessage("")
    }
  }

  const handleSuggestionClick = (suggestion: string) => {
    if (status !== "streaming") {
      setStatus("submitted")
      addUserMessage(suggestion)
    }
  }

  // Handle copying message content
  const handleCopy = useCallback((content: string) => {
    navigator.clipboard.writeText(content)
    // Could add a toast notification here
    console.log("Copied to clipboard")
  }, [])

  // Handle branching from a message
  const handleBranch = useCallback((messageKey: string, model?: string) => {
    // Find the index of the message where we're branching from
    const messageIndex = messages.findIndex((msg) => msg.key === messageKey)
    if (messageIndex === -1) return

    // Create a new branch with messages up to and including the branch point
    const branchMessages = messages.slice(0, messageIndex + 1)
    
    const newBranch: ConversationBranch = {
      id: nanoid(),
      name: `Branch from message ${messageIndex + 1}${model ? ` (${availableModels.find(m => m.id === model)?.name})` : ""}`,
      createdAt: Date.now(),
      branchedFromMessageKey: messageKey,
      messages: branchMessages,
    }

    setBranches((prev) => [...prev, newBranch])
    
    // Switch to the new branch
    setCurrentBranchId(newBranch.id)
    setMessages(branchMessages)
    
    // If a specific model was selected, update the current model
    if (model) {
      setSelectedModel(model)
    }

    console.log(`Created branch: ${newBranch.name}`)
    // Could add a toast notification here
  }, [messages])

  // Handle regenerating an assistant response
  const handleRegenerate = useCallback((messageKey: string, model?: string) => {
    // Find the message to regenerate
    const messageIndex = messages.findIndex((msg) => msg.key === messageKey)
    if (messageIndex === -1) return

    const targetMessage = messages[messageIndex]
    if (targetMessage.from !== "assistant") return

    // Update model if specified
    if (model) {
      setSelectedModel(model)
    }

    // Generate new version ID
    const newVersionId = `assistant-${Date.now()}-regenerate`
    
    // Get a random response (in real app, this would call the AI)
    const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)]
    
    // Add new version to the message
    setMessages((prev) =>
      prev.map((msg) => {
        if (msg.key === messageKey) {
          return {
            ...msg,
            versions: [
              ...msg.versions,
              {
                id: newVersionId,
                content: "",
                createdAt: Date.now(),
                modelUsed: model || selectedModel,
              },
            ],
          }
        }
        return msg
      })
    )

    // Update the current version index to show the new version
    setMessageVersionIndices((prev) => ({
      ...prev,
      [messageKey]: targetMessage.versions.length, // New version is at the end
    }))

    // Find the previous user message to re-send for regeneration
    let userPrompt = ""
    for (let i = messageIndex - 1; i >= 0; i--) {
      if (messages[i].from === "user") {
        userPrompt = messages[i].versions[0]?.content || ""
        break
      }
    }

    // Stream the new response
    if (userPrompt) {
      streamAIResponse(newVersionId, userPrompt)
    }
  }, [messages, selectedModel, streamAIResponse])

  // Handle editing a message
  const handleEdit = useCallback((messageKey: string, versionId: string) => {
    const message = messages.find((msg) => msg.key === messageKey)
    if (!message) return

    const version = message.versions.find((v) => v.id === versionId)
    if (!version) return

    setEditingMessage({
      messageKey,
      versionId,
      content: version.content,
      from: message.from,
    })
  }, [messages])

  const handleSaveEdit = useCallback((newContent: string) => {
    if (!editingMessage) return

    const { messageKey } = editingMessage

    // Create a new version with the edited content
    const newVersionId = `${editingMessage.from}-${Date.now()}-edit`
    
    setMessages((prev) =>
      prev.map((msg) => {
        if (msg.key === messageKey) {
          return {
            ...msg,
            versions: [
              ...msg.versions,
              {
                id: newVersionId,
                content: newContent,
                createdAt: Date.now(),
              },
            ],
          }
        }
        return msg
      })
    )

    // Update the current version index to show the new version
    setMessageVersionIndices((prev) => ({
      ...prev,
      [messageKey]: messages.find((m) => m.key === messageKey)?.versions.length || 0,
    }))

    setEditingMessage(null)
  }, [editingMessage, messages])

  if (!mounted) return null

  return (
    <ProjectsProvider>
      <DriveProvider>
        <div className="flex h-screen bg-background transition-colors">
          {sidebarOpen && (
            <Sidebar 
              onToggleSidebar={() => setSidebarOpen(false)}
              onOpenDrive={() => setViewMode("drive")}
              onOpenProjects={() => setViewMode("projects")}
              onNewChat={() => setViewMode("chat")}
              viewMode={viewMode}
              theme={theme}
              onToggleTheme={toggleTheme}
            />
          )}

        {!sidebarOpen && (
          <button
            onClick={() => setSidebarOpen(true)}
            className="fixed left-4 top-4 z-50 p-2 hover:bg-accent rounded"
            title="Open sidebar"
          >
            <Menu className="w-5 h-5 text-muted-foreground" />
          </button>
        )}

        <div className="flex-1 flex flex-col">
          {/* Main Content Area - Switches between Chat, Drive, and Projects */}
          {viewMode === "chat" ? (
            <>
              {/* Main Chat Area */}
              {messages.length > 0 ? (
                <ChatConversation 
                  messages={messages} 
                  isStreaming={status === "streaming"}
                  onCopy={handleCopy}
                  onBranch={handleBranch}
                  onRegenerate={handleRegenerate}
                  onEdit={handleEdit}
                  availableModels={availableModels}
                />
              ) : (
                <ChatArea onSuggestionClick={handleSuggestionClick} />
              )}

              {/* Enhanced Prompt Input */}
              <PromptInput
                value={message}
                onChange={setMessage}
                onSend={handleSend}
                disabled={status === "streaming"}
                webSearchEnabled={webSearchEnabled}
                onWebSearchToggle={() => setWebSearchEnabled(!webSearchEnabled)}
                isRecording={isRecording}
                onVoiceToggle={handleVoiceInput}
                selectedModel={selectedModel}
                onModelChange={setSelectedModel}
              />
            </>
          ) : viewMode === "drive" ? (
            /* Drive Content Area */
            <DriveMainArea />
          ) : (
            /* Projects Content Area */
            <ProjectsPanel />
          )}

          {/* Edit Message Dialog */}
          {editingMessage && (
            <EditMessageDialog
              isOpen={!!editingMessage}
              initialContent={editingMessage.content}
              from={editingMessage.from}
              onClose={() => setEditingMessage(null)}
              onSave={handleSaveEdit}
            />
          )}
        </div>

        {/* Debug panel - toggleable for local debugging */}
        <div className="fixed left-4 bottom-24 z-50">
          <button
            onClick={() => setShowDebug((s) => !s)}
            className="px-3 py-2 rounded bg-muted text-sm border border-border"
          >
            {showDebug ? "Hide Debug" : "Show Debug"}
          </button>
          {showDebug && (
            <div className="mt-2 max-h-64 w-96 overflow-auto bg-card border border-border p-2 rounded text-xs">
              <pre className="whitespace-pre-wrap">{JSON.stringify(messages.slice(-3), null, 2)}</pre>
            </div>
          )}
        </div>
      </div>
    </DriveProvider>
    </ProjectsProvider>
  )
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Sparkles, Search, Check } from "lucide-react"

interface Model {
  id: string
  name: string
  provider: string
  description: string
  icon: string
}

const models: Model[] = [
  {
    id: "gemini-2.5-flash",
    name: "Gemini 2.5 Flash",
    provider: "Google",
    description: "Fast and efficient for everyday tasks",
    icon: "⚡",
  },
  {
    id: "gemini-2.5-pro",
    name: "Gemini 2.5 Pro",
    provider: "Google",
    description: "Advanced reasoning and complex tasks",
    icon: "💎",
  },
  {
    id: "gpt-4o",
    name: "GPT-4o",
    provider: "OpenAI",
    description: "Multimodal AI with vision capabilities",
    icon: "🤖",
  },
  {
    id: "gpt-4-turbo",
    name: "GPT-4 Turbo",
    provider: "OpenAI",
    description: "Latest GPT-4 with improved performance",
    icon: "🚀",
  },
  {
    id: "claude-3.5-sonnet",
    name: "Claude 3.5 Sonnet",
    provider: "Anthropic",
    description: "Balanced performance and intelligence",
    icon: "🎵",
  },
  {
    id: "claude-3-opus",
    name: "Claude 3 Opus",
    provider: "Anthropic",
    description: "Most capable Claude model",
    icon: "🎭",
  },
  {
    id: "llama-3.1-405b",
    name: "Llama 3.1 405B",
    provider: "Meta",
    description: "Open source powerhouse",
    icon: "🦙",
  },
  {
    id: "mistral-large",
    name: "Mistral Large",
    provider: "Mistral AI",
    description: "Enterprise-grade reasoning",
    icon: "🌊",
  },
]

interface ModelSelectorProps {
  selectedModel: string
  onModelChange: (modelId: string) => void
}

export default function ModelSelector({ selectedModel, onModelChange }: ModelSelectorProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [isOpen, setIsOpen] = useState(false)

  const selectedModelData = models.find((m) => m.id === selectedModel) || models[0]

  const filteredModels = models.filter(
    (model) =>
      model.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      model.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
      model.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleModelSelect = (modelId: string) => {
    onModelChange(modelId)
    setIsOpen(false)
    setSearchQuery("")
  }

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="text-muted-foreground hover:text-foreground hover:bg-accent text-xs h-8"
        >
          <span className="mr-1">{selectedModelData.icon}</span>
          <Sparkles className="w-3.5 h-3.5 mr-1" />
          <span>{selectedModelData.name}</span>
          <span className="ml-1">▼</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-[320px] p-2">
        {/* Search Input */}
        <div className="relative mb-2">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search models..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9 bg-secondary border-border text-foreground placeholder:text-muted-foreground focus:border-primary/50"
          />
        </div>

        {/* Models List */}
        <div className="max-h-[400px] overflow-y-auto space-y-1">
          {filteredModels.length > 0 ? (
            filteredModels.map((model) => (
              <button
                key={model.id}
                onClick={() => handleModelSelect(model.id)}
                className={`w-full flex items-start gap-3 p-2 rounded hover:bg-accent transition-colors text-left ${
                  selectedModel === model.id ? "bg-accent" : ""
                }`}
              >
                <span className="text-xl mt-0.5">{model.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-sm text-foreground">{model.name}</span>
                    {selectedModel === model.id && <Check className="w-4 h-4 text-primary flex-shrink-0" />}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{model.provider}</p>
                  <p className="text-xs text-muted-foreground mt-1">{model.description}</p>
                </div>
              </button>
            ))
          ) : (
            <div className="text-center py-8 text-muted-foreground text-sm">No models found</div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-2 pt-2 border-t border-border">
          <p className="text-xs text-muted-foreground text-center">
            {filteredModels.length} model{filteredModels.length !== 1 ? "s" : ""} available
          </p>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

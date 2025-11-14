"use client"

/**
 * Generative UI Renderer
 * Dynamically renders AI-generated UI components with progressive streaming support
 */

import { useState, useEffect } from "react"
import { nanoid } from "nanoid"
import { UI_COMPONENTS_REGISTRY } from "@/lib/ui-components-registry"
import type { GenerativeUIComponent } from "@/types/generative-ui"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"
import { AlertCircle } from "lucide-react"

interface GenerativeUIRendererProps {
  content: string
  onComponentsDetected?: (components: GenerativeUIComponent[]) => void
  progressive?: boolean // Progressive streaming support
  className?: string
}

/**
 * Parse UI component markers from text content
 * Format: <<<UI:type:jsonData>>>
 */
function parseUIComponents(content: string): { components: GenerativeUIComponent[]; cleanText: string } {
  const components: GenerativeUIComponent[] = []
  let cleanText = content
  
  console.log('[parser] Starting parse. Content length:', content.length)
  console.log('[parser] Content preview:', content.substring(0, 200))
  
  // Find all UI markers manually to handle nested braces properly
  const markerStart = "<<<UI:"
  let searchIndex = 0
  
  while (true) {
    const startIndex = content.indexOf(markerStart, searchIndex)
    if (startIndex === -1) break
    
    console.log('[parser] Found marker at index:', startIndex)
    
    // Find component type (between "<<<UI:" and first ":")
    const typeStart = startIndex + markerStart.length
    const typeEnd = content.indexOf(":", typeStart)
    if (typeEnd === -1) break
    
    const componentType = content.substring(typeStart, typeEnd)
    console.log('[parser] Component type:', componentType)
    
    // Find JSON start (should be "{")
    const jsonStart = typeEnd + 1
    if (content[jsonStart] !== "{") {
      console.warn('[parser] Expected "{" at JSON start, got:', content[jsonStart])
      searchIndex = typeEnd + 1
      continue
    }
    
    // Find matching closing brace by counting braces
    let braceCount = 0
    let jsonEnd = jsonStart
    let inString = false
    let escapeNext = false
    
    for (let i = jsonStart; i < content.length; i++) {
      const char = content[i]
      
      if (escapeNext) {
        escapeNext = false
        continue
      }
      
      if (char === "\\") {
        escapeNext = true
        continue
      }
      
      if (char === '"') {
        inString = !inString
        continue
      }
      
      if (!inString) {
        if (char === "{") {
          braceCount++
        } else if (char === "}") {
          braceCount--
          if (braceCount === 0) {
            jsonEnd = i + 1
            break
          }
        }
      }
    }
    
    console.log('[parser] JSON ends at index:', jsonEnd, 'Brace count:', braceCount)
    
    // Check if we found the closing marker ">>>"
    if (content.substring(jsonEnd, jsonEnd + 3) === ">>>") {
      const jsonData = content.substring(jsonStart, jsonEnd)
      const fullMarker = content.substring(startIndex, jsonEnd + 3)
      
      console.log('[parser] Full marker length:', fullMarker.length)
      console.log('[parser] JSON data length:', jsonData.length)
      
      try {
        console.log(`[parser] Attempting to parse ${componentType}:`, jsonData.substring(0, 100) + "...")
        
        const data = JSON.parse(jsonData)

        components.push({
          id: nanoid(),
          type: componentType as any,
          data,
          metadata: {
            createdAt: Date.now(),
            streamingComplete: true,
            order: components.length,
          },
        })
        
        console.log(`[parser] ✓ Successfully parsed ${componentType}`)

        // Remove UI marker from text
        cleanText = cleanText.replace(fullMarker, "")
      } catch (error) {
        console.error("[parser] ✗ Failed to parse UI component:", error)
        console.error("[parser] JSON:", jsonData.substring(0, 200))
      }
      
      searchIndex = jsonEnd + 3
    } else {
      console.warn('[parser] Expected ">>>" after JSON, got:', content.substring(jsonEnd, jsonEnd + 10))
      searchIndex = jsonEnd
    }
  }
  
  console.log(`[parser] Total components found: ${components.length}`)
  if (components.length > 0) {
    console.log('[parser] Component types:', components.map(c => c.type))
  }

  return { components, cleanText: cleanText.trim() }
}

/**
 * Component Error Boundary
 */
function ComponentErrorBoundary({ children, componentType }: { children: React.ReactNode; componentType: string }) {
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const errorHandler = (error: ErrorEvent) => {
      console.error(`Error rendering ${componentType}:`, error)
      setHasError(true)
    }

    window.addEventListener("error", errorHandler)
    return () => window.removeEventListener("error", errorHandler)
  }, [componentType])

  if (hasError) {
    return (
      <Alert variant="destructive" className="my-4">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          Failed to render {componentType} component. The data might be invalid or incomplete.
        </AlertDescription>
      </Alert>
    )
  }

  return <>{children}</>
}

/**
 * Progressive Component Loader
 * Shows skeleton while component data is streaming
 */
function ProgressiveComponentLoader({ type }: { type: string }) {
  return (
    <div className="my-4 space-y-2">
      <Skeleton className="h-8 w-48" />
      {type === "chart" && (
        <>
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-4 w-full" />
        </>
      )}
      {type === "table" && (
        <>
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </>
      )}
      {type === "form" && (
        <>
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-10 w-32" />
        </>
      )}
      {!["chart", "table", "form"].includes(type) && (
        <>
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </>
      )}
    </div>
  )
}

/**
 * Main Generative UI Renderer Component
 */
export function GenerativeUIRenderer({ content, onComponentsDetected, progressive = true, className = "" }: GenerativeUIRendererProps) {
  const [components, setComponents] = useState<GenerativeUIComponent[]>([])
  const [isStreaming, setIsStreaming] = useState(progressive)

  useEffect(() => {
    const { components: parsedComponents, cleanText } = parseUIComponents(content)

    if (parsedComponents.length > 0) {
      setComponents(parsedComponents)
      setIsStreaming(false)
      onComponentsDetected?.(parsedComponents)
    }
  }, [content, onComponentsDetected])

  if (components.length === 0) {
    return null
  }

  return (
    <div className={`generative-ui-container space-y-4 ${className}`}>
      {components.map((component, index) => {
        const ComponentRenderer = UI_COMPONENTS_REGISTRY[component.type]

        if (!ComponentRenderer) {
          return (
            <Alert key={component.id} variant="destructive" className="my-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>Unknown component type: {component.type}</AlertDescription>
            </Alert>
          )
        }

        // Progressive rendering: show loader then component
        if (isStreaming && progressive) {
          return (
            <div key={component.id}>
              <ProgressiveComponentLoader type={component.type} />
              {component.metadata?.streamingComplete && (
                <ComponentErrorBoundary componentType={component.type}>
                  <ComponentRenderer component={component} />
                </ComponentErrorBoundary>
              )}
            </div>
          )
        }

        // Standard rendering
        return (
          <ComponentErrorBoundary key={component.id} componentType={component.type}>
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <ComponentRenderer component={component} />
            </div>
          </ComponentErrorBoundary>
        )
      })}
    </div>
  )
}

/**
 * Hook for parsing UI components from streaming text
 */
export function useUIComponentParser(streamingText: string) {
  const [components, setComponents] = useState<GenerativeUIComponent[]>([])
  const [cleanText, setCleanText] = useState("")

  useEffect(() => {
    const parsed = parseUIComponents(streamingText)
    setComponents(parsed.components)
    setCleanText(parsed.cleanText)
  }, [streamingText])

  return { components, cleanText }
}

/**
 * Utility to check if content contains UI components
 */
export function hasUIComponents(content: string): boolean {
  return content.includes("<<<UI:")
}

/**
 * Extract only text content (remove UI markers)
 */
export function extractTextContent(content: string): string {
  const { cleanText } = parseUIComponents(content)
  return cleanText
}

/**
 * Extract only UI components
 */
export function extractUIComponents(content: string): GenerativeUIComponent[] {
  const { components } = parseUIComponents(content)
  return components
}

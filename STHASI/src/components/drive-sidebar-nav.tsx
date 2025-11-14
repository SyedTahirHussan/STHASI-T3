"use client"

import React from "react"
import {
  Folder,
  Star,
  Clock,
  Users,
  Trash2,
  HardDrive,
  ChevronRight,
  ChevronDown,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface DriveSidebarNavProps {
  onNavigate?: (view: string) => void
  activeView?: string
}

const navigationItems = [
  { id: "my-drive", icon: HardDrive, label: "My Drive", color: "text-blue-400" },
  { id: "recent", icon: Clock, label: "Recent", color: "text-purple-400" },
  { id: "starred", icon: Star, label: "Starred", color: "text-yellow-400" },
  { id: "shared", icon: Users, label: "Shared with me", color: "text-green-400" },
  { id: "trash", icon: Trash2, label: "Trash", color: "text-red-400" },
]

const folderItems = [
  { id: "projects", name: "Projects", icon: Folder, hasChildren: true },
  { id: "documents", name: "Documents", icon: Folder, hasChildren: false },
  { id: "images", name: "Images", icon: Folder, hasChildren: true },
  { id: "work", name: "Work", icon: Folder, hasChildren: false },
]

export default function DriveSidebarNav({ onNavigate, activeView = "my-drive" }: DriveSidebarNavProps) {
  const [expandedFolders, setExpandedFolders] = React.useState<Set<string>>(new Set(["projects"]))

  const toggleFolder = (folderId: string) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev)
      if (next.has(folderId)) {
        next.delete(folderId)
      } else {
        next.add(folderId)
      }
      return next
    })
  }

  const handleNavigate = (viewId: string) => {
    onNavigate?.(viewId)
  }

  return (
    <div className="flex flex-col gap-1">
      {/* Main Navigation Items */}
      <div className="space-y-1">
        {navigationItems.map((item) => {
          const Icon = item.icon
          const isActive = activeView === item.id
          
          return (
            <button
              key={item.id}
              onClick={() => handleNavigate(item.id)}
              className={cn(
                "w-full flex items-center gap-2.5 px-2 py-1.5 rounded-lg transition-all group text-left",
                isActive
                  ? "bg-accent text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
              )}
            >
              <Icon 
                className={cn(
                  "w-4 h-4 transition-transform group-hover:scale-110",
                  isActive ? item.color : "text-muted-foreground"
                )} 
              />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          )
        })}
      </div>

      {/* Separator */}
      <div className="h-px bg-border my-2" />

      {/* Folder Tree Section */}
      <div className="space-y-1">
        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-2">
          Folders
        </div>
        
        {folderItems.map((folder) => {
          const Icon = folder.icon
          const isExpanded = expandedFolders.has(folder.id)
          
          return (
            <div key={folder.id}>
              <button
                onClick={() => {
                  if (folder.hasChildren) {
                    toggleFolder(folder.id)
                  }
                  handleNavigate(`folder-${folder.id}`)
                }}
                className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all group text-left"
              >
                {folder.hasChildren && (
                  isExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5 flex-shrink-0" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
                  )
                )}
                {!folder.hasChildren && <div className="w-3.5" />}
                <Icon className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform flex-shrink-0" />
                <span className="text-xs font-medium truncate">{folder.name}</span>
              </button>
              
              {/* Sub-folders (only shown when expanded) */}
              {folder.hasChildren && isExpanded && (
                <div className="ml-6 mt-1 space-y-1">
                  <button className="w-full flex items-center gap-2 px-2 py-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all group text-left">
                    <Folder className="w-3.5 h-3.5 text-blue-300 group-hover:scale-110 transition-transform" />
                    <span className="text-xs">Subfolder 1</span>
                  </button>
                  <button className="w-full flex items-center gap-2 px-2 py-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all group text-left">
                    <Folder className="w-3.5 h-3.5 text-blue-300 group-hover:scale-110 transition-transform" />
                    <span className="text-xs">Subfolder 2</span>
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Storage Info */}
      <div className="mt-4 px-2">
        <div className="text-xs text-muted-foreground mb-1">Storage</div>
        <div className="h-1.5 bg-secondary rounded-full overflow-hidden mb-1">
          <div className="h-full bg-primary w-[45%] rounded-full" />
        </div>
        <div className="text-xs text-muted-foreground">
          4.5 GB of 10 GB used
        </div>
      </div>
    </div>
  )
}

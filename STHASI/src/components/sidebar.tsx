"use client"

import React, { useState } from "react"

import {
  HardDrive,
  Folder,
  Zap,
  FileText,
  CheckSquare,
  Briefcase,
  Calendar,
  User,
  Mail,
  CalendarClock,
  ChevronDown,
  ChevronUp
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PlusIcon, ChevronLeftIcon } from "@radix-ui/react-icons"
import { MoonIcon, SunIcon } from "@radix-ui/react-icons"
import { NavUser } from "@/components/nav-user"
import DriveSidebarNav from "@/components/drive-sidebar-nav"

interface SidebarProps {
  onToggleSidebar?: () => void
  onOpenDrive?: () => void
  onOpenProjects?: () => void
  onNewChat?: () => void
  viewMode?: "chat" | "drive" | "projects"
  theme?: "light" | "dark"
  onToggleTheme?: () => void
}

const navItems = [
  { icon: HardDrive, label: "Drive", color: "text-blue-400" },
  { icon: Folder, label: "Projects", color: "text-purple-400" },
  { icon: Zap, label: "AI Tools", color: "text-yellow-400" },
  { icon: Mail, label: "Email", color: "text-red-400" },
  { icon: Calendar, label: "Meetings", color: "text-green-400" },
  { icon: CalendarClock, label: "Schedule", color: "text-teal-400" },
  { icon: FileText, label: "Notes", color: "text-pink-400" },
  { icon: CheckSquare, label: "TODOs", color: "text-cyan-400" },
  { icon: Briefcase, label: "Work", color: "text-orange-400" },
  { icon: User, label: "Personal", color: "text-rose-400" },
]

export default function Sidebar({ onToggleSidebar, onOpenDrive, onOpenProjects, onNewChat, viewMode = "chat", theme = "dark", onToggleTheme }: SidebarProps) {
  const [isNavExpanded, setIsNavExpanded] = useState(true)
  const [activeDriveView, setActiveDriveView] = useState("my-drive")
  const chats = ["Promise.all vs Promise.allSettled", "React useEffect Cleanup Expla...", "Black Holes: Reality Check"]

  const handleNavItemClick = (label: string) => {
    if (label === "Drive" && onOpenDrive) {
      // Toggle: if already in Drive mode, go back to chat, otherwise open Drive
      if (viewMode === "drive") {
        onNewChat?.()
      } else {
        onOpenDrive()
      }
    } else if (label === "Projects" && onOpenProjects) {
      // Toggle: if already in Projects mode, go back to chat, otherwise open Projects
      if (viewMode === "projects") {
        onNewChat?.()
      } else {
        onOpenProjects()
      }
    }
  }

  return (
    <div className="w-56 bg-card border-r border-border flex flex-col h-screen font-sans">
      {/* Header with Close Button */}
      <div className="px-3 py-2.5 border-b border-border flex items-center justify-between">
        <div className="text-base font-semibold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent tracking-wide">
          STHASI
        </div>
        <div className="flex items-center gap-1">
          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            className="p-1 hover:bg-accent rounded transition-colors"
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? (
              <SunIcon className="w-3.5 h-3.5 text-muted-foreground" />
            ) : (
              <MoonIcon className="w-3.5 h-3.5 text-muted-foreground" />
            )}
          </button>
          {/* Close Sidebar */}
          <button
            onClick={onToggleSidebar}
            className="p-1 hover:bg-accent rounded transition-colors"
            title="Close sidebar"
          >
            <ChevronLeftIcon className="w-3.5 h-3.5 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* New Chat Button */}
      <div className="px-3 py-2.5 border-b border-border">
        <Button 
          onClick={onNewChat}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium shadow-lg rounded-lg justify-center gap-2 transition-all h-9"
        >
          <PlusIcon className="w-4 h-4" />
          New Chat
        </Button>
      </div>

      {/* Navigation Items Grid */}
      <div className="px-3 py-2.5 border-b border-border">
        <button
          onClick={() => setIsNavExpanded(!isNavExpanded)}
          className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors w-full mb-2 font-medium"
        >
          <span>Quick Access</span>
          {isNavExpanded ? (
            <ChevronUp className="w-3.5 h-3.5 ml-auto" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 ml-auto" />
          )}
        </button>

        {isNavExpanded && (
          <div className="grid grid-cols-2 gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavItemClick(item.label)}
                className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg transition-all group ${
                  (item.label === "Drive" && viewMode === "drive") ||
                  (item.label === "Projects" && viewMode === "projects")
                    ? "bg-primary/10 ring-1 ring-primary shadow-[0_0_10px_rgba(59,130,246,0.3)]"
                    : "bg-secondary hover:bg-accent"
                }`}
              >
                {React.createElement(item.icon, {
                  className: `w-3.5 h-3.5 ${
                    (item.label === "Drive" && viewMode === "drive") ||
                    (item.label === "Projects" && viewMode === "projects")
                      ? item.color + " scale-110"
                      : item.color
                  } group-hover:scale-110 transition-transform`,
                })}
                <span className={`text-xs transition-colors font-medium ${
                  (item.label === "Drive" && viewMode === "drive") ||
                  (item.label === "Projects" && viewMode === "projects")
                    ? "text-primary font-semibold"
                    : "text-secondary-foreground group-hover:text-foreground"
                }`}>
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Search */}
      {viewMode === "chat" && (
        <div className="px-3 py-2.5 border-b border-border">
          <div className="relative">
            <Input
              placeholder="Search threads..."
              className="h-8 pl-8 bg-secondary border-border text-foreground placeholder-muted-foreground text-xs rounded-lg transition-colors font-medium"
            />
          </div>
        </div>
      )}

      {/* Dynamic Content Area - Chat History or Drive Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-2.5">
        {viewMode === "chat" ? (
          /* Chat History */
          <div>
            <div className="text-xs font-semibold text-primary mb-2 uppercase tracking-wider">
              Yesterday
            </div>
            <div className="space-y-1">
              {chats.map((chat, idx) => (
                <button
                  key={idx}
                  className="w-full text-left text-xs text-muted-foreground hover:text-foreground hover:bg-accent px-2 py-1.5 rounded-lg truncate transition-all hover:translate-x-1 font-medium"
                >
                  {chat}
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Drive Navigation */
          <DriveSidebarNav 
            activeView={activeDriveView}
            onNavigate={setActiveDriveView}
          />
        )}
      </div>

      {/* User Profile */}
      <div className="border-t border-border px-3 py-2.5">
        <NavUser
          user={{
            name: "Syed Tahir Hussan",
            email: "Free",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Syed"
          }}
        />
      </div>
    </div>
  )
}

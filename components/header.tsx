"use client"

import { Menu, X } from "lucide-react"
import ThemeToggle from "./theme-toggle"

interface HeaderProps {
  onToggleSidebar: () => void
  sidebarOpen: boolean
}

export default function Header({ onToggleSidebar, sidebarOpen }: HeaderProps) {
  return (
    <header className="w-full border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-lg hover:bg-muted transition-colors"
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div className="text-center flex-1">
          <h1 className="text-3xl md:text-4xl font-semibold text-foreground">AI Bos DITOR</h1>
          <p className="text-sm text-muted-foreground mt-1">Ask anything, get instant insights</p>
        </div>
        <div className="flex-shrink-0 ml-4">
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

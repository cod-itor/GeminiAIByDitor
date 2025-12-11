"use client"

import { Menu, X } from "lucide-react"
import { useState } from "react"

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    { label: "New Chat", icon: "+" },
    { label: "History", icon: "🕐" },
    { label: "Favorites", icon: "⭐" },
    { label: "Settings", icon: "⚙️" },
    { label: "Help", icon: "?" },
  ]

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 md:hidden p-2 rounded-lg bg-card border border-border/50 hover:bg-muted transition-colors"
        aria-label="Toggle sidebar"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && <div className="fixed inset-0 bg-black/50 md:hidden z-30" onClick={() => setIsOpen(false)} />}

      {/* Sidebar */}
      <aside
        className={`${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 fixed md:static left-0 top-0 h-screen w-64 bg-card border-r border-border/50 shadow-lg md:shadow-none transition-transform duration-300 z-40 flex flex-col p-6 gap-6 overflow-y-auto`}
      >
        {/* Logo/Branding */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-sm">
            AI
          </div>
          <span className="font-semibold text-foreground">Assistant</span>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 space-y-2">
          {menuItems.map((item, index) => (
            <button
              key={item.label}
              onClick={() => {
                if (window.innerWidth < 768) {
                  setIsOpen(false)
                }
              }}
              className="w-full text-left px-4 py-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-300 flex items-center gap-3 animate-in fade-in slide-in-from-left-2"
              style={{ animationDelay: `${index * 50}ms`, animationFillMode: "both" }}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Footer Info */}
        <div className="border-t border-border/50 pt-4 space-y-2">
          <p className="text-xs text-muted-foreground">v1.0.0</p>
          <button className="w-full px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-all duration-300 hover:scale-105 active:scale-95">
            Upgrade
          </button>
        </div>
      </aside>
    </>
  )
}

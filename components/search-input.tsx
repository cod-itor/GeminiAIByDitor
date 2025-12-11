"use client"

import type React from "react"
import { useState } from "react"
import { ArrowRight, Mic } from "lucide-react"

interface SearchInputProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  isLoading: boolean
}

export default function SearchInput({ value, onChange, onSubmit, isLoading }: SearchInputProps) {
  const [isFocused, setIsFocused] = useState(false)

  // 1. 🟢 CONNECTION: Handles 'Enter' key to trigger the API call (onSubmit)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !isLoading) {
      onSubmit()
    }
  }

  // 2. 🟢 CONNECTION: Updates the parent component's 'query' state
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value)
  }

  const handleFocus = () => {
    setIsFocused(true)
  }

  const handleBlur = () => {
    setIsFocused(false)
  }

  return (
    <div className="w-full space-y-4">
      <div className="relative group">
        <div
          className={`absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 rounded-3xl opacity-0 transition-opacity duration-500 blur-xl ${isFocused ? "opacity-100" : "group-hover:opacity-50"}`}
        ></div>

        <div className="relative flex items-center gap-2 bg-card/80 backdrop-blur-md border border-primary/20 rounded-3xl px-6 py-4 shadow-lg hover:shadow-xl transition-all duration-300">
          {!value && (
            <span
              className={`absolute left-6 text-muted-foreground transition-all duration-300 pointer-events-none ${isFocused ? "text-xs text-primary font-medium" : "text-lg"}`}
            >
              Ask anything...
            </span>
          )}

          <input
            type="text"
            // 3. 🟢 CONNECTION: Displays the parent's 'query' state
            value={value}
            // 4. 🟢 CONNECTION: Calls handleChange to update parent's 'query' state
            onChange={handleChange}
            // 5. 🟢 CONNECTION: Calls handleKeyDown to trigger onSubmit on Enter
            onKeyDown={handleKeyDown}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder=""
            // 6. 🟢 CONNECTION: Disables input during API call
            disabled={isLoading}
            className="flex-1 bg-transparent text-foreground outline-none text-lg transition-all duration-300"
          />

          <div className="flex items-center gap-2">
            <button
              className="p-2 rounded-xl hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-all duration-300 hover:scale-110 active:scale-95"
              aria-label="Voice input"
              title="Voice input coming soon"
            >
              <Mic size={20} />
            </button>

            <button
              // 7. 🟢 CONNECTION: Triggers the API call (onSubmit) on click
              onClick={onSubmit}
              // 8. 🟢 CONNECTION: Disables button during API call or if input is empty
              disabled={isLoading || !value.trim()}
              className={`flex-shrink-0 p-3 rounded-2xl bg-primary text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-110 active:scale-95 shadow-md hover:shadow-lg ${
                isLoading ? "animate-gradient-pulse" : ""
              }`}
              aria-label="Submit question"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
        
        {/* 9. 🟢 CONNECTION: Loading bar controlled by 'isLoading' state */}
        {isLoading && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/10 to-primary/20 rounded-b-3xl overflow-hidden">
            <div className="h-full bg-gradient-to-r from-primary via-primary/80 to-primary animate-progress"></div>
          </div>
        )}
      </div>

      <p className="text-xs text-muted-foreground text-center">Press Enter or click the button to ask</p>
    </div>
  )
}
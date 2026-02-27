'use client'

import { useState, useEffect, useRef } from "react"
import { Search, X } from "lucide-react"

interface MovieSearchProps {
  onSearch?: (query: string) => void
  placeholder?: string
}

export default function MovieSearch({
  onSearch,
  placeholder = "Search movies...",
}: MovieSearchProps) {
  const [query, setQuery] = useState("")
  const [focused, setFocused] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  // Debounce — 300ms
  useEffect(() => {
    const t = setTimeout(() => {
      onSearch?.(query)
    }, 300)
    return () => clearTimeout(t)
  }, [query, onSearch])

  const clear = () => {
    setQuery("")
    inputRef.current?.focus()
  }

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "clamp(160px, 28vw, 320px)",
        minWidth: 0,
      }}
    >
      {/* Search icon */}
      <Search
        size={15}
        style={{
          position: "absolute",
          left: "clamp(10px, 2%, 14px)",
          top: "50%",
          transform: "translateY(-50%)",
          color: focused ? "#EE1B1E" : "hsl(var(--muted-foreground))",
          transition: "color 0.25s ease",
          pointerEvents: "none",
          flexShrink: 0,
        }}
      />

      {/* Input */}
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={e => setQuery(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck={false}
        style={{
          width: "100%",
          height: "clamp(34px, 4.5vh, 42px)",
          paddingLeft: "clamp(30px, 6%, 36px)",
          paddingRight: query ? "clamp(28px, 5%, 34px)" : "clamp(10px, 3%, 14px)",
          fontSize: "clamp(12px, 1.1vw, 14px)",
          fontWeight: 400,
          color: "hsl(var(--foreground))",
          backgroundColor: "hsl(var(--secondary))",
          border: `1.5px solid ${focused ? "#EE1B1E" : "hsl(var(--border))"}`,
          borderRadius: 12,
          outline: "none",
          boxShadow: focused
            ? "0 0 0 3px rgba(238,27,30,0.18), 0 2px 12px rgba(238,27,30,0.08)"
            : "0 1px 4px rgba(0,0,0,0.06)",
          transition: "border-color 0.25s ease, box-shadow 0.25s ease, background-color 0.3s ease",
          appearance: "none",
          WebkitAppearance: "none",
        }}
        placeholder-style={{ color: "hsl(var(--muted-foreground))" }}
      />

      {/* Clear button — only when query not empty */}
      {query && (
        <button
          onMouseDown={e => {
            e.preventDefault() // prevent input blur before clear
            clear()
          }}
          aria-label="Clear search"
          style={{
            position: "absolute",
            right: "clamp(8px, 2%, 12px)",
            top: "50%",
            transform: "translateY(-50%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 20,
            height: 20,
            borderRadius: "50%",
            border: "none",
            cursor: "pointer",
            backgroundColor: "rgba(238,27,30,0.12)",
            color: "#EE1B1E",
            transition: "background-color 0.2s, transform 0.2s",
            padding: 0,
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(238,27,30,0.25)"
            ;(e.currentTarget as HTMLElement).style.transform = "translateY(-50%) scale(1.1)"
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(238,27,30,0.12)"
            ;(e.currentTarget as HTMLElement).style.transform = "translateY(-50%) scale(1)"
          }}
        >
          <X size={11} strokeWidth={2.5} />
        </button>
      )}
    </div>
  )
}
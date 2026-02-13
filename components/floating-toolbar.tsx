"use client"

import { useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Search, SlidersHorizontal, LayoutGrid, Command } from "lucide-react"

interface FloatingToolbarProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  onSearchToggle: () => void
  isSearchOpen: boolean
  recordCount: number
}

export function FloatingToolbar({
  searchQuery,
  onSearchChange,
  onSearchToggle,
  isSearchOpen,
  recordCount,
}: FloatingToolbarProps) {
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isSearchOpen && searchRef.current) {
      searchRef.current.focus()
    }
  }, [isSearchOpen])

  // Keyboard shortcut: Cmd/Ctrl + K
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        onSearchToggle()
      }
      if (e.key === "Escape" && isSearchOpen) {
        onSearchToggle()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [onSearchToggle, isSearchOpen])

  const actions = [
    { icon: Plus, label: "Add record", onClick: () => {} },
    { icon: Search, label: "Search", onClick: onSearchToggle },
    { icon: SlidersHorizontal, label: "Filter", onClick: () => {} },
    { icon: LayoutGrid, label: "View", onClick: () => {} },
  ]

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, type: "spring", stiffness: 400, damping: 30 }}
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2.5"
    >
      {/* Expanded search bar */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0, scale: 0.95 }}
            animate={{ height: "auto", opacity: 1, scale: 1 }}
            exit={{ height: 0, opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="overflow-hidden"
          >
            <div className="liquid-glass-elevated rounded-[20px] px-4 flex items-center gap-3 h-12 w-80">
              <Search className="h-4 w-4 text-white/30 shrink-0" />
              <input
                ref={searchRef}
                type="text"
                placeholder="Search records..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="bg-transparent border-none outline-none text-sm text-white/80 placeholder:text-white/25 w-full input-focus-glow"
                aria-label="Search records"
              />
              <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-white/5 border border-white/8">
                <Command className="h-3 w-3 text-white/20" />
                <span className="text-[10px] text-white/20 font-medium">K</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dock - Concentricity: outer=full (capsule), pad=8px => icon button=full */}
      <div className="liquid-glass-dock rounded-full px-2.5 py-2.5 flex items-center gap-1">
        {actions.map((action) => (
          <motion.button
            key={action.label}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={action.onClick}
            className="h-10 w-10 min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center text-white/40 hover:text-white/80 hover:bg-white/10 transition-colors"
            aria-label={action.label}
          >
            <action.icon className="h-[18px] w-[18px]" />
          </motion.button>
        ))}

        {/* Separator */}
        <div className="w-px h-5 bg-white/8 mx-1" aria-hidden="true" />

        {/* Live status pill */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5">
          <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 neon-emerald animate-pulse" />
          <span className="text-[11px] text-white/35 font-medium tabular-nums">{recordCount} records</span>
        </div>
      </div>
    </motion.div>
  )
}

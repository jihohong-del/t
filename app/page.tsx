"use client"

import { useState, useMemo, useCallback } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { records, stats } from "@/lib/data"
import type { Record, Status } from "@/lib/data"
import { DashboardHeader } from "@/components/dashboard-header"
import { StatCard } from "@/components/stat-card"
import { RecordCard } from "@/components/record-card"
import { InspectorPanel } from "@/components/inspector-panel"
import { FloatingToolbar } from "@/components/floating-toolbar"
import { BentoSection } from "@/components/bento-section"

const statusFilters: { key: Status | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "pending", label: "Pending" },
  { key: "review", label: "In Review" },
  { key: "archived", label: "Archived" },
]

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.04 },
  },
}

export default function Page() {
  const [selectedRecord, setSelectedRecord] = useState<Record | null>(null)
  const [activeFilter, setActiveFilter] = useState<Status | "all">("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  const filteredRecords = useMemo(() => {
    let result = records
    if (activeFilter !== "all") {
      result = result.filter((r) => r.status === activeFilter)
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.id.toLowerCase().includes(q) ||
          r.assignee.toLowerCase().includes(q) ||
          r.tags.some((t) => t.toLowerCase().includes(q))
      )
    }
    return result
  }, [activeFilter, searchQuery])

  const handleSearchToggle = useCallback(() => {
    setIsSearchOpen((prev) => !prev)
  }, [])

  return (
    <div className="mesh-gradient min-h-screen relative overflow-x-hidden">
      {/* Ambient light orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-[-20%] left-[-10%] w-[55vw] h-[55vw] rounded-full bg-indigo-600/[0.07] blur-[100px]" />
        <div className="absolute bottom-[-15%] right-[-8%] w-[45vw] h-[45vw] rounded-full bg-sky-600/[0.05] blur-[100px]" />
        <div className="absolute top-[35%] right-[15%] w-[25vw] h-[25vw] rounded-full bg-violet-600/[0.04] blur-[80px]" />
      </div>

      {/* Floating island layout - nothing touches screen edges */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-32 flex flex-col gap-4">
        {/* Header */}
        <DashboardHeader />

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} {...stat} index={i} />
          ))}
        </div>

        {/* Bento Section */}
        <BentoSection />

        {/* Filter tabs - capsule shaped */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, type: "spring", stiffness: 400, damping: 30 }}
          className="flex items-center gap-1.5 flex-wrap"
        >
          {statusFilters.map((filter) => {
            const count =
              filter.key === "all"
                ? records.length
                : records.filter((r) => r.status === filter.key).length
            const isActive = activeFilter === filter.key
            return (
              <motion.button
                key={filter.key}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveFilter(filter.key)}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors min-h-[36px] ${
                  isActive
                    ? "text-white/90"
                    : "text-white/30 hover:text-white/50"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="filter-active"
                    className="absolute inset-0 liquid-glass-subtle rounded-full"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
                <span className="relative z-10">
                  {filter.label}
                  <span className={`ml-1.5 text-xs ${isActive ? "text-white/40" : "text-white/20"}`}>
                    {count}
                  </span>
                </span>
              </motion.button>
            )
          })}
        </motion.div>

        {/* Records Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredRecords.map((record, i) => (
              <RecordCard
                key={record.id}
                record={record}
                index={i}
                onClick={() => setSelectedRecord(record)}
              />
            ))}
          </AnimatePresence>

          {filteredRecords.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="col-span-full liquid-glass rounded-[20px] p-16 text-center"
            >
              <p className="text-white/30 text-sm">No records match your criteria.</p>
              <p className="text-white/15 text-xs mt-1">Try adjusting your search or filters.</p>
            </motion.div>
          )}
        </motion.div>
      </main>

      {/* Inspector Panel */}
      <InspectorPanel record={selectedRecord} onClose={() => setSelectedRecord(null)} />

      {/* Floating Glass Dock */}
      <FloatingToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchToggle={handleSearchToggle}
        isSearchOpen={isSearchOpen}
        recordCount={filteredRecords.length}
      />
    </div>
  )
}

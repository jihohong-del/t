"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, Bell, Settings, ChevronDown } from "lucide-react"
import { teamMembers } from "@/lib/data"

const navItems = ["Overview", "Projects", "Timeline", "Team"]

export function DashboardHeader() {
  const [activeNav, setActiveNav] = useState(0)

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className="liquid-glass rounded-[32px] p-4 flex items-center justify-between"
    >
      {/* Logo & Title */}
      <div className="flex items-center gap-3.5">
        <motion.div
          whileHover={{ rotate: 180, scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
          className="h-10 w-10 rounded-[12px] bg-white/8 flex items-center justify-center border border-white/10"
        >
          <Sparkles className="h-5 w-5 text-white/60" />
        </motion.div>
        <div className="hidden sm:block">
          <h1 className="text-sm font-semibold text-white/90 tracking-tight">Spatial Dashboard</h1>
          <p className="text-[11px] text-white/30">Project Command Center</p>
        </div>
      </div>

      {/* Nav Pills - Concentricity: parent=32, pad=16 => pill container ~16px */}
      <nav
        className="hidden md:flex items-center gap-0.5 bg-white/5 rounded-full p-1 border border-white/5"
        aria-label="Main navigation"
      >
        {navItems.map((item, i) => (
          <motion.button
            key={item}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setActiveNav(i)}
            className="relative px-4 py-2 rounded-full text-sm transition-colors min-h-[36px]"
          >
            {activeNav === i && (
              <motion.div
                layoutId="nav-active"
                className="absolute inset-0 glass-pill-active rounded-full"
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}
            <span
              className={`relative z-10 ${
                activeNav === i ? "text-white font-medium" : "text-white/35 hover:text-white/60"
              }`}
            >
              {item}
            </span>
          </motion.button>
        ))}
      </nav>

      {/* Right actions */}
      <div className="flex items-center gap-1.5">
        {/* Team avatars - overlapping */}
        <div className="hidden lg:flex items-center -space-x-2 mr-2">
          {teamMembers.slice(0, 3).map((member) => (
            <div
              key={member.initials}
              className={`h-8 w-8 rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-background ${
                member.active
                  ? "bg-gradient-to-br from-sky-400/60 to-indigo-500/60 text-white/80"
                  : "bg-white/8 text-white/30"
              }`}
              title={member.name}
            >
              {member.initials}
            </div>
          ))}
          <div className="h-8 w-8 rounded-full bg-white/8 flex items-center justify-center text-[10px] text-white/30 border-2 border-background font-medium">
            +1
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          className="h-10 w-10 min-h-[44px] min-w-[44px] rounded-full bg-white/5 flex items-center justify-center text-white/35 hover:text-white/70 hover:bg-white/8 transition-colors relative"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
          {/* Notification dot */}
          <div className="absolute top-2.5 right-2.5 h-1.5 w-1.5 rounded-full bg-rose-400 neon-rose" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          className="h-10 w-10 min-h-[44px] min-w-[44px] rounded-full bg-white/5 flex items-center justify-center text-white/35 hover:text-white/70 hover:bg-white/8 transition-colors"
          aria-label="Settings"
        >
          <Settings className="h-4 w-4" />
        </motion.button>

        {/* User avatar */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="ml-1 flex items-center gap-2 h-10 pl-1 pr-3 rounded-full bg-white/5 hover:bg-white/8 transition-colors"
        >
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center text-white text-xs font-bold">
            AC
          </div>
          <ChevronDown className="h-3 w-3 text-white/30" />
        </motion.button>
      </div>
    </motion.header>
  )
}

"use client"

import { motion } from "framer-motion"
import { Activity, Users, Clock, GitBranch } from "lucide-react"
import { records, teamMembers } from "@/lib/data"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 400, damping: 28 },
  },
}

export function BentoSection() {
  const activeCount = records.filter((r) => r.status === "active").length
  const reviewCount = records.filter((r) => r.status === "review").length
  const totalProgress = Math.round(
    records.reduce((acc, r) => acc + r.progress, 0) / records.length
  )

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 lg:grid-cols-4 gap-3"
    >
      {/* Activity Sparkline - spans 2 cols on large */}
      <motion.div
        variants={item}
        whileHover={{ scale: 1.02, transition: { type: "spring", stiffness: 500, damping: 20 } }}
        className="liquid-glass-interactive rounded-[20px] p-5 col-span-2 cursor-default"
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="h-7 w-7 rounded-[7px] bg-white/5 border border-white/8 flex items-center justify-center">
            <Activity className="h-3.5 w-3.5 text-white/40" />
          </div>
          <span className="text-xs text-white/35 font-medium uppercase tracking-widest">Weekly Activity</span>
        </div>
        {/* Mini bar chart */}
        <div className="flex items-end gap-1.5 h-16">
          {[40, 65, 30, 80, 55, 90, 70].map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: 0.3 + i * 0.05, duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
              className={`flex-1 rounded-[4px] ${
                i === 5 ? "bg-sky-400/50" : "bg-white/8"
              }`}
            />
          ))}
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="text-[10px] text-white/20">Mon</span>
          <span className="text-[10px] text-white/20">Sun</span>
        </div>
      </motion.div>

      {/* Team Online */}
      <motion.div
        variants={item}
        whileHover={{ scale: 1.02, transition: { type: "spring", stiffness: 500, damping: 20 } }}
        className="liquid-glass-interactive rounded-[20px] p-5 cursor-default"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="h-7 w-7 rounded-[7px] bg-white/5 border border-white/8 flex items-center justify-center">
            <Users className="h-3.5 w-3.5 text-white/40" />
          </div>
          <span className="text-[10px] text-white/30 font-medium uppercase tracking-widest">Team</span>
        </div>
        <div className="flex -space-x-2 mb-3">
          {teamMembers.map((m) => (
            <div
              key={m.initials}
              className={`h-8 w-8 rounded-full flex items-center justify-center text-[9px] font-bold border-2 border-background ${
                m.active
                  ? "bg-gradient-to-br from-emerald-400/40 to-sky-400/40 text-white/70"
                  : "bg-white/8 text-white/25"
              }`}
            >
              {m.initials}
            </div>
          ))}
        </div>
        <p className="text-lg font-semibold text-white/80">
          {teamMembers.filter((m) => m.active).length}
          <span className="text-white/25 text-sm font-normal"> / {teamMembers.length} online</span>
        </p>
      </motion.div>

      {/* Sprint Progress */}
      <motion.div
        variants={item}
        whileHover={{ scale: 1.02, transition: { type: "spring", stiffness: 500, damping: 20 } }}
        className="liquid-glass-interactive rounded-[20px] p-5 cursor-default"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="h-7 w-7 rounded-[7px] bg-white/5 border border-white/8 flex items-center justify-center">
            <GitBranch className="h-3.5 w-3.5 text-white/40" />
          </div>
          <span className="text-[10px] text-white/30 font-medium uppercase tracking-widest">Sprint</span>
        </div>
        {/* Circular progress */}
        <div className="flex items-center gap-3">
          <div className="relative h-12 w-12">
            <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
              <circle
                cx="18" cy="18" r="15.5"
                fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3"
              />
              <motion.circle
                cx="18" cy="18" r="15.5"
                fill="none" stroke="rgba(96,165,250,0.6)" strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={`${totalProgress} ${100 - totalProgress}`}
                initial={{ strokeDasharray: "0 100" }}
                animate={{ strokeDasharray: `${totalProgress} ${100 - totalProgress}` }}
                transition={{ delay: 0.4, duration: 1, ease: [0.32, 0.72, 0, 1] }}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white/70">
              {totalProgress}%
            </span>
          </div>
          <div>
            <p className="text-xs text-white/50 font-medium">{activeCount} active</p>
            <p className="text-[10px] text-white/25">{reviewCount} in review</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

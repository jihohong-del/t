"use client"

import { motion } from "framer-motion"
import {
  Calendar,
  AlertTriangle,
  ArrowUp,
  ArrowRight,
  ArrowDown,
  MessageSquare,
  Paperclip,
} from "lucide-react"
import type { Record } from "@/lib/data"

const statusConfig = {
  active: {
    label: "Active",
    dot: "bg-emerald-400 neon-emerald",
    text: "text-emerald-400",
    pill: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
  },
  pending: {
    label: "Pending",
    dot: "bg-amber-400 neon-amber",
    text: "text-amber-400",
    pill: "bg-amber-500/10 text-amber-300 border-amber-500/20",
  },
  archived: {
    label: "Archived",
    dot: "bg-white/30",
    text: "text-white/40",
    pill: "bg-white/5 text-white/40 border-white/10",
  },
  review: {
    label: "In Review",
    dot: "bg-sky-400 neon-sky",
    text: "text-sky-400",
    pill: "bg-sky-500/10 text-sky-300 border-sky-500/20",
  },
}

const priorityConfig = {
  critical: { icon: AlertTriangle, className: "text-rose-400" },
  high: { icon: ArrowUp, className: "text-amber-400" },
  medium: { icon: ArrowRight, className: "text-sky-400" },
  low: { icon: ArrowDown, className: "text-white/30" },
}

interface RecordCardProps {
  record: Record
  index: number
  onClick: () => void
}

export function RecordCard({ record, index, onClick }: RecordCardProps) {
  const status = statusConfig[record.status]
  const priority = priorityConfig[record.priority]
  const PriorityIcon = priority.icon

  return (
    <motion.div
      layoutId={`card-${record.id}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
      transition={{
        delay: 0.1 + index * 0.05,
        type: "spring",
        stiffness: 400,
        damping: 28,
      }}
      whileHover={{
        scale: 1.02,
        transition: { type: "spring", stiffness: 500, damping: 20 },
      }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="liquid-glass-interactive rounded-[20px] p-5 cursor-pointer group"
    >
      {/* Header Row */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          {/* Status dot */}
          <div className={`h-2 w-2 rounded-full ${status.dot}`} />
          <span className="text-[11px] font-mono text-white/25 tracking-wider">{record.id}</span>
        </div>
        <PriorityIcon className={`h-3.5 w-3.5 ${priority.className}`} />
      </div>

      {/* Title */}
      <h3 className="text-sm font-semibold text-white/90 leading-snug text-balance mb-2 group-hover:text-white transition-colors">
        {record.title}
      </h3>

      {/* Description */}
      <p className="text-xs text-white/35 leading-relaxed mb-4 line-clamp-2">
        {record.description}
      </p>

      {/* Progress - Concentricity: parent=20px, padding~12px, child=8px */}
      <div className="liquid-glass-subtle rounded-[8px] p-3 mb-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] text-white/30 uppercase tracking-widest font-medium">Progress</span>
          <span className="text-xs font-semibold text-white/60">{record.progress}%</span>
        </div>
        <div className="h-1 rounded-full bg-white/8 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${record.progress}%` }}
            transition={{ delay: 0.3 + index * 0.05, duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
            className={`h-full rounded-full ${
              record.progress >= 80
                ? "bg-emerald-400/80"
                : record.progress >= 50
                  ? "bg-sky-400/80"
                  : "bg-amber-400/80"
            }`}
          />
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {record.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 rounded-full bg-white/5 text-[10px] text-white/35 border border-white/5 font-medium"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-white/5">
        {/* Assignee */}
        <div className="flex items-center gap-2">
          <div className="h-5 w-5 rounded-full bg-gradient-to-br from-white/15 to-white/5 flex items-center justify-center text-[8px] font-bold text-white/50">
            {record.avatar}
          </div>
          <span className="text-[11px] text-white/35">{record.assignee.split(" ")[0]}</span>
        </div>

        {/* Meta */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <MessageSquare className="h-3 w-3 text-white/20" />
            <span className="text-[10px] text-white/25">{record.comments}</span>
          </div>
          <div className="flex items-center gap-1">
            <Paperclip className="h-3 w-3 text-white/20" />
            <span className="text-[10px] text-white/25">{record.attachments}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3 text-white/20" />
            <span className="text-[10px] text-white/25">
              {new Date(record.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

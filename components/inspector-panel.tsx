"use client"

import { motion, AnimatePresence } from "framer-motion"
import {
  X,
  Calendar,
  User,
  AlertTriangle,
  ArrowUp,
  ArrowRight,
  ArrowDown,
  Clock,
  Tag,
  BarChart3,
  MessageSquare,
  Paperclip,
  Timer,
  Pencil,
  Archive,
  Share2,
} from "lucide-react"
import type { Record } from "@/lib/data"

const statusConfig = {
  active: {
    label: "Active",
    dot: "bg-emerald-400 neon-emerald",
    pill: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
  },
  pending: {
    label: "Pending",
    dot: "bg-amber-400 neon-amber",
    pill: "bg-amber-500/10 text-amber-300 border-amber-500/20",
  },
  archived: {
    label: "Archived",
    dot: "bg-white/30",
    pill: "bg-white/5 text-white/40 border-white/10",
  },
  review: {
    label: "In Review",
    dot: "bg-sky-400 neon-sky",
    pill: "bg-sky-500/10 text-sky-300 border-sky-500/20",
  },
}

const priorityLabels = {
  critical: { label: "Critical", icon: AlertTriangle, className: "text-rose-400" },
  high: { label: "High", icon: ArrowUp, className: "text-amber-400" },
  medium: { label: "Medium", icon: ArrowRight, className: "text-sky-400" },
  low: { label: "Low", icon: ArrowDown, className: "text-white/30" },
}

interface InspectorPanelProps {
  record: Record | null
  onClose: () => void
}

export function InspectorPanel({ record, onClose }: InspectorPanelProps) {
  return (
    <AnimatePresence>
      {record && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          />

          {/* Panel - Concentricity: outer=32px */}
          <motion.div
            layoutId={`card-${record.id}`}
            initial={{ x: 120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 120, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="fixed right-4 top-4 bottom-4 w-full max-w-[440px] z-50 liquid-glass-elevated rounded-[32px] p-5 overflow-y-auto flex flex-col"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <div className={`h-2.5 w-2.5 rounded-full ${statusConfig[record.status].dot}`} />
                <span className="text-xs font-mono text-white/30 tracking-wider">{record.id}</span>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="h-9 w-9 min-h-[44px] min-w-[44px] rounded-full bg-white/8 flex items-center justify-center text-white/40 hover:text-white/80 hover:bg-white/12 transition-colors"
                aria-label="Close inspector"
              >
                <X className="h-4 w-4" />
              </motion.button>
            </div>

            {/* Status + Priority pills */}
            <div className="flex items-center gap-2 mb-4">
              <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium border ${statusConfig[record.status].pill}`}>
                {statusConfig[record.status].label}
              </span>
              {(() => {
                const p = priorityLabels[record.priority]
                const PIcon = p.icon
                return (
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white/5 border border-white/8 ${p.className}`}>
                    <PIcon className="h-3 w-3" />
                    {p.label}
                  </span>
                )
              })()}
            </div>

            {/* Title */}
            <h2 className="text-xl font-bold text-white/95 mb-2 leading-tight text-balance">
              {record.title}
            </h2>

            {/* Description */}
            <p className="text-sm text-white/40 leading-relaxed mb-5">
              {record.description}
            </p>

            {/* Progress card - Concentricity: parent=32, pad=20 => child=20px, inner pad=12 => inner child=8px */}
            <div className="liquid-glass-subtle rounded-[20px] p-4 mb-3">
              <div className="flex items-center gap-2 mb-3">
                <BarChart3 className="h-4 w-4 text-white/30" />
                <span className="text-[10px] text-white/30 uppercase tracking-widest font-medium">Progress</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-2 rounded-full bg-white/8 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${record.progress}%` }}
                    transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
                    className={`h-full rounded-full ${
                      record.progress >= 80 ? "bg-emerald-400/80" : record.progress >= 50 ? "bg-sky-400/80" : "bg-amber-400/80"
                    }`}
                  />
                </div>
                <span className="text-lg font-bold text-white/80 tabular-nums">{record.progress}%</span>
              </div>
              {/* Time tracking */}
              <div className="flex items-center gap-3 mt-3 pt-3 border-t border-white/5">
                <div className="flex items-center gap-1.5">
                  <Timer className="h-3 w-3 text-white/20" />
                  <span className="text-[11px] text-white/30">
                    {record.loggedHours}h / {record.estimatedHours}h
                  </span>
                </div>
                <div className="flex-1 h-1 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-white/15"
                    style={{ width: `${Math.min(100, (record.loggedHours / record.estimatedHours) * 100)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Details card */}
            <div className="liquid-glass-subtle rounded-[20px] p-4 mb-3">
              <div className="flex flex-col gap-3.5">
                <DetailRow icon={User} label="Assignee" value={record.assignee} />
                <div className="border-t border-white/5" />
                <DetailRow
                  icon={Calendar}
                  label="Created"
                  value={new Date(record.date).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                />
                <div className="border-t border-white/5" />
                <DetailRow icon={Clock} label="Last Updated" value="2 hours ago" />
                <div className="border-t border-white/5" />
                <DetailRow icon={MessageSquare} label="Comments" value={String(record.comments)} />
                <div className="border-t border-white/5" />
                <DetailRow icon={Paperclip} label="Attachments" value={String(record.attachments)} />
              </div>
            </div>

            {/* Tags card */}
            <div className="liquid-glass-subtle rounded-[20px] p-4 mb-3">
              <div className="flex items-center gap-2 mb-3">
                <Tag className="h-3.5 w-3.5 text-white/25" />
                <span className="text-[10px] text-white/30 uppercase tracking-widest font-medium">Tags</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {record.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-white/5 text-xs text-white/50 border border-white/8 font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Spacer */}
            <div className="flex-1 min-h-4" />

            {/* Action buttons - capsule shaped (rounded-full) */}
            <div className="flex gap-2.5 mt-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 h-11 min-h-[44px] rounded-full bg-white/8 text-sm font-medium text-white/60 hover:bg-white/12 hover:text-white/80 transition-colors flex items-center justify-center gap-2"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 h-11 min-h-[44px] rounded-full bg-white/8 text-sm font-medium text-white/60 hover:bg-white/12 hover:text-white/80 transition-colors flex items-center justify-center gap-2"
              >
                <Archive className="h-3.5 w-3.5" />
                Archive
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="h-11 w-11 min-h-[44px] min-w-[44px] rounded-full bg-white/8 text-white/60 hover:bg-white/12 hover:text-white/80 transition-colors flex items-center justify-center"
                aria-label="Share"
              >
                <Share2 className="h-3.5 w-3.5" />
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function DetailRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Icon className="h-3.5 w-3.5 text-white/25" />
        <span className="text-xs text-white/35">{label}</span>
      </div>
      <span className="text-sm text-white/70 font-medium">{value}</span>
    </div>
  )
}
